import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Zap, Target } from 'lucide-react';

const reasons = [
  {
    icon: Rocket,
    title: 'Fast Execution',
    desc: 'I prioritize shipping robust code quickly, avoiding analysis paralysis while maintaining high quality at every step.',
    color: 'neon-blue',
    glow: 'rgba(59,130,246,0.35)',
    bg: 'bg-neon-blue/10',
    border: 'border-neon-blue/25 hover:border-neon-blue/60',
    shadow: 'hover:shadow-[0_0_28px_rgba(59,130,246,0.18)]',
  },
  {
    icon: Zap,
    title: 'Modern Tech Stack',
    desc: 'Always up-to-date with the latest frameworks and best practices to keep your products blazingly fast and future-proof.',
    color: 'neon-purple',
    glow: 'rgba(139,92,246,0.35)',
    bg: 'bg-neon-purple/10',
    border: 'border-neon-purple/25 hover:border-neon-purple/60',
    shadow: 'hover:shadow-[0_0_28px_rgba(139,92,246,0.18)]',
  },
  {
    icon: Target,
    title: 'Detail Oriented',
    desc: 'Every pixel matters. I have a keen eye for design, typography, and micro-interactions that elevate UX.',
    color: 'neon-cyan',
    glow: 'rgba(6,182,212,0.35)',
    bg: 'bg-neon-cyan/10',
    border: 'border-neon-cyan/25 hover:border-neon-cyan/60',
    shadow: 'hover:shadow-[0_0_28px_rgba(6,182,212,0.18)]',
  },
];

export default function WhyMe() {
  return (
    <section id="why-me" className="py-24 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        {/* Heading */}
        <div className="flex flex-col items-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-center">
            Why{' '}
            <span className="grad-blue-cyan text-glow">Hire Me?</span>
          </h2>
          <p className="text-gray-500 text-sm mt-3 max-w-md text-center">
            Three core strengths that set my work apart from the crowd.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`glass-md p-8 rounded-2xl border ${item.border} ${item.shadow} transition-all duration-300 flex flex-col items-center text-center group relative overflow-hidden`}
            >
              {/* Gradient wash on hover */}
              <div className={`absolute inset-0 bg-gradient-to-t ${item.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none`} />

              {/* Icon */}
              <div className={`relative z-10 w-16 h-16 rounded-2xl ${item.bg} border ${item.border.split(' ')[0]} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className={`w-7 h-7 text-${item.color}`} />
              </div>

              <h3 className="relative z-10 text-lg font-bold text-gray-100 mb-3">{item.title}</h3>
              <p className="relative z-10 text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
