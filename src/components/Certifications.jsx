import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';

const certifications = [
  {
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2023',
    link: '#',
  },
  {
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Coursera / Meta',
    date: '2022',
    link: '#',
  },
  {
    title: 'MongoDB Node.js Developer Path',
    issuer: 'MongoDB University',
    date: '2022',
    link: '#',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        {/* Heading */}
        <div className="flex flex-col items-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-center">
            Licenses &{' '}
            <span className="grad-blue-cyan text-glow-cyan">Certifications</span>
          </h2>
        </div>

        <div className="space-y-4">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-md p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-5 border border-white/[0.08] hover:border-neon-cyan/30 transition-all duration-300 group card-hover"
            >
              {/* Left */}
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center shrink-0 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-shadow">
                  <Award className="w-6 h-6 text-neon-cyan" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-100 leading-snug">{cert.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
                    <p className="text-gray-500 text-xs">{cert.issuer} · {cert.date}</p>
                  </div>
                </div>
              </div>

              {/* Verify button */}
              <a
                href={cert.link}
                className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-white/10 text-gray-400 hover:text-neon-cyan hover:border-neon-cyan/40 hover:bg-neon-cyan/5 transition-all duration-200"
              >
                Verify <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
