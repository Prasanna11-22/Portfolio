import React from 'react';
import { motion } from 'framer-motion';

const achievementsList = [
  {
    role: 'Hackathon Winner (1st Place)',
    org: 'Global Innovation Hackathon',
    date: '2023',
    description: 'Spearheaded the front-end development of an AI-driven accessibility tool, winning first place among 200+ teams. Designed the complete UI flow within 48 hours.'
  },
  {
    role: 'Open Source Contributor',
    org: 'Various Organizations',
    date: '2021 - Present',
    description: 'Regularly contribute to popular JavaScript frameworks and UI libraries, resolving critical bugs and adding new feature documentation.'
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow">Achievements</span>
        </h2>

        <div className="relative border-l border-white/10 pl-8 ml-4 md:ml-0 md:pl-0 md:border-none space-y-12">
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 transform -translate-x-1/2"></div>

          {achievementsList.map((item, idx) => (
            <div key={idx} className={`relative flex flex-col md:flex-row items-center justify-between group ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

              {/* Timeline Dot */}
              <div className="absolute left-[-37px] md:static md:left-auto w-4 h-4 rounded-full bg-gray-900 border-2 border-neon-blue z-10 group-hover:bg-neon-blue group-hover:shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-all duration-300"></div>

              {/* Content Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`w-full md:w-[45%] glass p-6 rounded-2xl border border-white/10 group-hover:border-neon-blue/30 transition-colors bg-gray-900/50`}
              >
                <div className="flex flex-col mb-3">
                  <h3 className="text-xl font-bold text-gray-100">{item.role}</h3>
                  <span className="text-neon-cyan font-medium text-sm">{item.org} • {item.date}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
