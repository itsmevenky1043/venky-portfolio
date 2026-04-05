import { motion } from 'framer-motion';
import { Code2, Database, Globe, Layers, Server, Terminal, Cpu, Cloud, Award, GraduationCap } from 'lucide-react';

const skillCategories = [
  {
    title: "Programming",
    icon: Code2,
    skills: [
      { name: "Python", level: 90 },
      { name: "JavaScript (ES6+)", level: 85 },
      { name: "Java", level: 70 }
    ]
  },
  {
    title: "Backend & DB",
    icon: Server,
    skills: [
      { name: "Flask / Node.js", level: 80 },
      { name: "MySQL / SQL", level: 85 },
      { name: "MongoDB", level: 75 }
    ]
  },
  {
    title: "Core Concepts",
    icon: Cpu,
    skills: [
      { name: "DSA", level: 85 },
      { name: "SDLC / Agile", level: 90 },
      { name: "Networking", level: 80 }
    ]
  },
  {
    title: "Tools & Cloud",
    icon: Cloud,
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Azure (AZ-900)", level: 75 },
      { name: "Linux / VS Code", level: 85 }
    ]
  }
];

const education = [
  {
    degree: "B. Tech, CSE-AI",
    institution: "Dr. M.G.R Educational Research and Institute",
    year: "2021 - 2025",
    cgpa: "8.78",
    icon: GraduationCap
  }
];

const certifications = [
  { name: "AZ-900 – Microsoft", icon: Award },
  { name: "Python Programming – IBM", icon: Award },
  { name: "AI Fundamentals – IBM", icon: Award }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4"
          >
            Skills & <span className="text-blue-600">Expertise</span>
          </motion.h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical toolkit and academic background.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-blue-600/30 transition-all"
            >
              <div className="flex items-center gap-3 mb-8">
                <category.icon className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-slate-900">{category.title}</h3>
              </div>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-700 text-sm font-medium">{skill.name}</span>
                      <span className="text-slate-500 text-xs font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 1.5, 
                          delay: 0.2 + (skillIndex * 0.15),
                          ease: "easeOut"
                        }}
                        className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-blue-600" /> Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, i) => (
                <div key={i} className="bg-slate-50 p-6 rounded-xl border border-slate-200 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <edu.icon className="w-16 h-16" />
                  </div>
                  <div className="text-blue-600 font-mono text-xs mb-2">{edu.year}</div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">{edu.degree}</h4>
                  <p className="text-slate-600 text-sm mb-4">{edu.institution}</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/10 text-blue-600 text-xs font-bold rounded-full border border-blue-600/20">
                    CGPA: {edu.cgpa}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <Award className="w-6 h-6 text-purple-600" /> Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, i) => (
                <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center gap-3 hover:bg-slate-100 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-purple-600/10 flex items-center justify-center">
                    <cert.icon className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="text-slate-700 text-sm font-medium">{cert.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
