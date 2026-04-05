import { GoogleGenAI, Type } from "@google/genai";
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Search, CheckCircle2, AlertCircle, Sparkles, Loader2, BarChart3, Target, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

interface ScanResult {
  atsScore: number;
  matchPercentage: number;
  missingKeywords: string[];
  presentKeywords: string[];
  suggestions: string;
  sectionAnalysis: {
    skills: string;
    experience: string;
    projects: string;
  };
}

export default function AIResumeScanner() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState("");

  const handleScan = async () => {
    if (!resumeText || !jobDescription) {
      setError("Please provide both resume text and job description.");
      return;
    }

    setIsScanning(true);
    setError("");
    setResult(null);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `
          Analyze the following resume against the job description.
          Resume: ${resumeText}
          Job Description: ${jobDescription}
          
          Provide a detailed analysis in JSON format with the following structure:
          {
            "atsScore": number (0-100),
            "matchPercentage": number (0-100),
            "missingKeywords": string[],
            "presentKeywords": string[],
            "suggestions": string,
            "sectionAnalysis": {
              "skills": string,
              "experience": string,
              "projects": string
            }
          }
        `,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              atsScore: { type: Type.NUMBER },
              matchPercentage: { type: Type.NUMBER },
              missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              presentKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              suggestions: { type: Type.STRING },
              sectionAnalysis: {
                type: Type.OBJECT,
                properties: {
                  skills: { type: Type.STRING },
                  experience: { type: Type.STRING },
                  projects: { type: Type.STRING }
                }
              }
            },
            required: ["atsScore", "matchPercentage", "missingKeywords", "presentKeywords", "suggestions", "sectionAnalysis"]
          }
        }
      });

      const scanData = JSON.parse(response.text || "{}") as ScanResult;
      setResult(scanData);

      // Store in Firebase for analytics
      await addDoc(collection(db, "resumeScanResults"), {
        ...scanData,
        createdAt: new Date().toISOString()
      });

    } catch (err) {
      console.error(err);
      setError("Failed to analyze resume. Please try again.");
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xl">
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          <span className="font-bold text-slate-900">AI Resume Scanner (ATS Optimizer)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-2 py-1 bg-purple-600/10 text-purple-600 text-[10px] font-bold uppercase rounded border border-purple-600/20">
            Powered by Gemini AI
          </div>
        </div>
      </div>

      <div className="p-6">
        {!result ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="block text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                <FileText className="w-4 h-4" /> Paste Resume Text
              </label>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume content here..."
                className="w-full h-64 bg-slate-50 border border-slate-200 text-slate-700 rounded-lg p-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                <Search className="w-4 h-4" /> Paste Job Description
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the target job description here..."
                className="w-full h-64 bg-slate-50 border border-slate-200 text-slate-700 rounded-lg p-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none"
              />
            </div>
            
            <div className="lg:col-span-2 flex flex-col items-center gap-4 pt-4">
              {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 px-4 py-2 rounded-lg border border-red-200">
                  <AlertCircle className="w-4 h-4" /> {error}
                </div>
              )}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleScan}
                disabled={isScanning}
                className="w-full max-w-md bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-purple-600/20 disabled:opacity-50"
              >
                {isScanning ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Analyzing Resume...
                  </>
                ) : (
                  <>
                    <Target className="w-5 h-5" /> Start AI Analysis
                  </>
                )}
              </motion.button>
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Score Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-slate-500 text-xs font-bold uppercase mb-1">ATS Compatibility</div>
                  <div className="text-4xl font-bold text-slate-900">{result.atsScore}%</div>
                </div>
                <div className="w-16 h-16 rounded-full border-4 border-slate-200 flex items-center justify-center relative">
                  <svg className="w-full h-full -rotate-90">
                    <circle 
                      cx="32" cy="32" r="28" 
                      fill="none" stroke="#e2e8f0" strokeWidth="4" 
                    />
                    <circle 
                      cx="32" cy="32" r="28" 
                      fill="none" stroke="#9333ea" strokeWidth="4" 
                      strokeDasharray="175" 
                      strokeDashoffset={175 - (175 * result.atsScore) / 100}
                      strokeLinecap="round"
                    />
                  </svg>
                  <BarChart3 className="w-6 h-6 text-purple-600 absolute" />
                </div>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-slate-500 text-xs font-bold uppercase mb-1">Job Match</div>
                  <div className="text-4xl font-bold text-slate-900">{result.matchPercentage}%</div>
                </div>
                <div className="w-16 h-16 rounded-full border-4 border-slate-200 flex items-center justify-center relative">
                  <svg className="w-full h-full -rotate-90">
                    <circle 
                      cx="32" cy="32" r="28" 
                      fill="none" stroke="#e2e8f0" strokeWidth="4" 
                    />
                    <circle 
                      cx="32" cy="32" r="28" 
                      fill="none" stroke="#2563eb" strokeWidth="4" 
                      strokeDasharray="175" 
                      strokeDashoffset={175 - (175 * result.matchPercentage) / 100}
                      strokeLinecap="round"
                    />
                  </svg>
                  <Target className="w-6 h-6 text-blue-600 absolute" />
                </div>
              </div>
            </div>

            {/* Keywords */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <div className="flex items-center gap-2 text-green-600 mb-4">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-bold uppercase text-xs tracking-wider">Present Keywords</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.presentKeywords.map((kw, i) => (
                    <span key={i} className="px-3 py-1 bg-green-50 text-green-700 text-xs rounded-full border border-green-200">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <div className="flex items-center gap-2 text-red-600 mb-4">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-bold uppercase text-xs tracking-wider">Missing Keywords</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.missingKeywords.map((kw, i) => (
                    <span key={i} className="px-3 py-1 bg-red-50 text-red-700 text-xs rounded-full border border-red-200">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 text-yellow-600 mb-4">
                <Lightbulb className="w-5 h-5" />
                <span className="font-bold uppercase text-xs tracking-wider">AI Suggestions</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {result.suggestions}
              </p>
            </div>

            <div className="flex justify-center">
              <button 
                onClick={() => setResult(null)}
                className="text-slate-500 hover:text-slate-900 text-sm font-medium underline underline-offset-4"
              >
                Scan Another Resume
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
