import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const roles = [
  {
    role: 'Student Leader',
    org: 'Bureau of Indian Standards – Students Club KCE',
    date: 'Dec 2025 – Present',
    description:
      'Managed end-to-end event execution, coordinated cross-functional teams, and liaised with faculty advisors and external speakers, increasing student participation by 20% through structured planning and effective communication.',
  },
  {
    role: 'Core Member',
    org: 'Google Developers Group (GDG) – On Campus KCE',
    date: 'Jan 2026 – Present',
    description:
      'Led GDG campus event planning, digital campaigns, and execution workflows, driving 30% growth in registrations and 25% increase in participation through targeted outreach and optimised engagement tracking.',
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-24 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        {/* Heading */}
        <div className="flex flex-col items-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-center">
            <span className="grad-purple-cyan text-glow-purple">Leadership</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-neon-purple/20 space-y-10">
          {roles.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[2.15rem] sm:-left-[2.65rem] top-5 w-5 h-5 rounded-full bg-gray-950 border-2 border-neon-purple flex items-center justify-center group-hover:shadow-[0_0_16px_rgba(139,92,246,0.6)] transition-shadow duration-300">
                <div className="w-2 h-2 rounded-full bg-neon-purple" />
              </div>

              {/* Card */}
              <div className="glass-md p-6 rounded-2xl border border-white/[0.08] hover:border-neon-purple/30 transition-all duration-300 card-hover">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-100">{item.role}</h3>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Briefcase className="w-3.5 h-3.5 text-neon-purple shrink-0" />
                      <span className="text-neon-purple text-xs font-medium">{item.org}</span>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 text-gray-500 text-xs shrink-0 mt-1">
                    <Calendar className="w-3.5 h-3.5" />{item.date}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
