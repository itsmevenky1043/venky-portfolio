import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, ExternalLink, ShieldAlert, Sparkles, ShoppingCart, 
  ArrowRight, Terminal, Globe, Code2, Database, Cpu, 
  Zap, Bot, Flame, Palette, Server, FileJson, BarChart3, Move
} from 'lucide-react';
import { useState } from 'react';
import DDoSAttackSimulation from './DDoSAttackSimulation';
import AIResumeScanner from './AIResumeScanner';

const techIcons: { [key: string]: any } = {
  'Python': Code2,
  'React': Cpu,
  'Recharts': BarChart3,
  'Framer Motion': Move,
  'Gemini AI': Bot,
  'Firebase': Flame,
  'Tailwind': Palette,
  'Flask': Server,
  'MySQL': Database,
  'REST APIs': Globe,
  'JavaScript': FileJson
};

const projects = [
  {
    id: 'ddos',
    title: 'DDoS Attack Simulation',
    description: 'A high-performance network security simulation dashboard. Features real-time traffic visualization, attack type selection, and automated alert systems.',
    tech: ['Python', 'React', 'Recharts', 'Framer Motion'],
    icon: ShieldAlert,
    color: 'blue',
    demo: true,
    badge: 'New',
    github: 'https://github.com'
  },
  {
    id: 'resume',
    title: 'AI Resume Scanner',
    description: 'AI-powered ATS optimization tool. Analyzes resumes against job descriptions using Gemini AI to provide scores, keyword matching, and improvement tips.',
    tech: ['Gemini AI', 'React', 'Firebase', 'Tailwind'],
    icon: Sparkles,
    color: 'purple',
    demo: true,
    badge: 'New',
    github: 'https://github.com'
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Platform',
    description: 'Scalable full-stack e-commerce solution with product filtering, dynamic cart, and secure user authentication.',
    tech: ['Flask', 'MySQL', 'REST APIs', 'JavaScript'],
    icon: ShoppingCart,
    color: 'emerald',
    demo: false,
    badge: 'Demo Coming Soon',
    github: 'https://github.com'
  }
];

export default function Projects() {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  return (
    <section id="projects" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4"
          >
            Featured <span className="text-blue-600">Projects</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 max-w-2xl mx-auto"
          >
            A showcase of my engineering mindset, from network security simulations to AI-powered developer tools.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-500 transition-all hover:shadow-xl flex flex-col h-full relative"
            >
              {project.badge && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-blue-100 text-blue-600 text-[10px] font-bold uppercase rounded-full border border-blue-200">
                  {project.badge}
                </div>
              )}
              
              <div className={`w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <project.icon className={`w-6 h-6 text-blue-600`} />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
              <p className="text-slate-600 text-sm mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => {
                  const Icon = techIcons[t];
                  return (
                    <span key={t} className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold uppercase rounded border border-slate-200 flex items-center gap-1.5">
                      {Icon && <Icon className="w-3 h-3" />}
                      {t}
                    </span>
                  );
                })}
              </div>

              <div className="flex items-center gap-4">
                {project.demo ? (
                  <button
                    onClick={() => setActiveDemo(project.id)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-0.5"
                  >
                    <Globe className="w-4 h-4" /> View Live Demo
                  </button>
                ) : (
                  <div className="flex-1" />
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors border border-slate-200"
                  title="View Source Code"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Demos Overlay */}
        <AnimatePresence>
          {activeDemo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-white/95 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-full max-w-5xl max-h-full overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200"
              >
                <div className="flex justify-end p-4 border-b border-slate-100">
                  <button
                    onClick={() => setActiveDemo(null)}
                    className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors"
                  >
                    <ArrowRight className="w-6 h-6 rotate-180" />
                  </button>
                </div>
                
                <div className="p-4 md:p-8">
                  {activeDemo === 'ddos' && <DDoSAttackSimulation />}
                  {activeDemo === 'resume' && <AIResumeScanner />}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
