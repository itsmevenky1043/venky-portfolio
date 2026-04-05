import { motion } from 'framer-motion';
import { Download, ExternalLink, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { useEffect, useState } from 'react';

const roles = [
  "Software Engineer",
  "Python Developer",
  "Backend Specialist",
  "AI Enthusiast"
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayText(currentRole.substring(0, isDeleting ? displayText.length - 1 : displayText.length + 1));
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className="min-h-screen pt-24 pb-12 flex items-center bg-white overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h2 className="text-blue-600 font-mono mb-4 tracking-wider">HELLO, I AM</h2>
            <h1 className="text-5xl lg:text-8xl font-bold text-slate-900 mb-6 leading-tight">
              Bijjam <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Venkateswara</span> Reddy
            </h1>
            
            <div className="h-12 mb-8">
              <span className="text-2xl lg:text-4xl text-slate-600 font-medium">
                {displayText}
                <span className="animate-pulse text-blue-600">|</span>
              </span>
            </div>

            <p className="text-slate-600 text-lg lg:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Computer Science graduate with strong foundations in Python, JavaScript, and AI. 
              Passionate about building scalable backend systems and developing ML-based solutions 
              that solve real-world problems.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <motion.a
                href="/resume.pdf"
                download="Bijjam_Venkateswara_Reddy_Resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold flex items-center gap-2 transition-colors shadow-lg shadow-blue-600/20"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border border-slate-200 hover:border-blue-600 text-slate-600 hover:text-blue-600 rounded-full font-semibold flex items-center gap-2 transition-all"
              >
                <ExternalLink className="w-5 h-5" />
                View Projects
              </motion.a>
            </div>

            <div className="flex justify-center gap-8">
              {[
                { icon: Github, href: "https://github.com/dashboard" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/venkateswara-reddy-bijjam-b28b5b256" },
                { icon: Mail, href: "mailto:venkateswarreddybijjamroyal@gmail.com" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, color: '#2563eb' }}
                  className="text-slate-400 transition-colors"
                >
                  <social.icon className="w-7 h-7" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
