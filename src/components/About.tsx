import { motion } from 'framer-motion';
import { Target, Rocket, Heart, Coffee } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Target,
      title: "My Mission",
      description: "To build intelligent software solutions that are secure, scalable, and user-centric, solving real-world problems through code."
    },
    {
      icon: Rocket,
      title: "Career Goals",
      description: "Aspiring to become a Full Stack Architect with a focus on AI-driven backend systems and robust cybersecurity frameworks."
    },
    {
      icon: Heart,
      title: "Core Values",
      description: "Committed to continuous learning, clean code principles, and collaborative problem-solving in every project I undertake."
    },
    {
      icon: Coffee,
      title: "Interests",
      description: "Beyond coding, I'm passionate about exploring new AI research, participating in hackathons, and contributing to open-source."
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-blue-600 font-mono mb-4 tracking-wider uppercase">Behind the Code</h2>
            <h3 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              A Passionate Engineer Dedicated to <span className="text-blue-600">Innovation</span>
            </h3>
            
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                I am a Computer Science graduate from Dr. M.G.R Educational Research and Institute with a specialization in Artificial Intelligence. 
                My journey in technology began with a deep curiosity about how complex systems work, which naturally evolved into a passion for 
                software development and problem-solving.
              </p>
              <p>
                Throughout my academic career, I have maintained a strong focus on both the theoretical foundations of Computer Science and 
                their practical applications. From mastering Data Structures and Algorithms to developing real-time network security simulations, 
                I strive for excellence and efficiency in everything I build.
              </p>
              <p>
                I specialize in Python and JavaScript, with a growing expertise in AI integrations and backend architecture. My approach to 
                development is rooted in the belief that great software should not only function perfectly but also be maintainable and 
                accessible.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
