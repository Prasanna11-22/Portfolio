import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  {
    category: 'Frontend',
    color: 'neon-blue',
    gradient: 'from-neon-blue/20 to-transparent',
    dot: 'bg-neon-blue',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
  },
  {
    category: 'Backend',
    color: 'neon-purple',
    gradient: 'from-neon-purple/20 to-transparent',
    dot: 'bg-neon-purple',
    items: ['Node.js', 'Express', 'Python', 'REST APIs', 'GraphQL'],
  },
  {
    category: 'Database & Cloud',
    color: 'neon-cyan',
    gradient: 'from-neon-cyan/20 to-transparent',
    dot: 'bg-neon-cyan',
    items: ['MongoDB', 'PostgreSQL', 'AWS', 'Vercel', 'Firebase'],
  },
  {
    category: 'Tools & Other',
    color: 'neon-pink',
    gradient: 'from-neon-pink/20 to-transparent',
    dot: 'bg-neon-pink',
    items: ['Git', 'Docker', 'Jest', 'Figma', 'Linux'],
  },
];

const tagColors = {
  'neon-blue':   'border-neon-blue/30 text-neon-blue hover:bg-neon-blue/10 hover:shadow-[0_0_12px_rgba(59,130,246,0.25)]',
  'neon-purple': 'border-neon-purple/30 text-neon-purple hover:bg-neon-purple/10 hover:shadow-[0_0_12px_rgba(139,92,246,0.25)]',
  'neon-cyan':   'border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan/10 hover:shadow-[0_0_12px_rgba(6,182,212,0.25)]',
  'neon-pink':   'border-neon-pink/30 text-neon-pink hover:bg-neon-pink/10 hover:shadow-[0_0_12px_rgba(236,72,153,0.25)]',
};

export default function TechnicalSkills() {
  return (
    <section id="skills" className="py-24 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        {/* Heading */}
        <div className="flex flex-col items-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-center">
            Technical <span className="grad-purple-cyan text-glow-purple">Skills</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-md p-7 rounded-2xl border border-white/[0.08] hover:border-white/[0.15] transition-all duration-300 group relative overflow-hidden card-hover"
            >
              {/* Corner gradient */}
              <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl ${group.gradient} rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <span className={`w-2.5 h-2.5 rounded-full ${group.dot} shadow-[0_0_8px_currentColor]`} />
                <h3 className="text-base font-semibold text-gray-200 tracking-wide">{group.category}</h3>
              </div>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.06 }}
                    className={`px-3.5 py-1.5 bg-white/[0.04] border rounded-lg text-xs font-medium transition-all duration-200 cursor-default ${tagColors[group.color]}`}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
