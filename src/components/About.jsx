import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, BookOpen } from 'lucide-react';

const stats = [
  { label: 'Years Coding',  value: '3+',  icon: Code2 },
  { label: 'Projects Built', value: '20+', icon: Globe },
  { label: 'Certifications', value: '5+',  icon: BookOpen },
];

export default function About() {
  return (
    <section id="about" className="py-24 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        {/* Heading */}
        <div className="flex flex-col items-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-center">
            About <span className="grad-blue-purple text-glow">Me</span>
          </h2>
        </div>

        <div className="glass-md p-8 md:p-12 rounded-3xl relative overflow-hidden group border border-white/[0.08]">
          {/* Decorative corner glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-neon-blue/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">

            {/* Image */}
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden border border-white/[0.1] shadow-[0_0_30px_rgba(59,130,246,0.1)] group-hover:border-neon-blue/25 transition-colors duration-500">
                <img
                  src="/mineportfolio.jpeg"
                  alt="Prasanna S"
                  className="w-full h-full object-cover object-[center_top] scale-[1.25] group-hover:scale-[1.3] transition-transform duration-700"
                />
              </div>
              {/* Floating stat badges */}
              <div className="absolute -bottom-4 -right-4 glass-md px-4 py-2 rounded-xl border border-neon-cyan/20 shadow-lg">
                <p className="text-neon-cyan text-2xl font-black">20+</p>
                <p className="text-gray-400 text-xs">Projects</p>
              </div>
              <div className="absolute -top-4 -left-4 glass-md px-4 py-2 rounded-xl border border-neon-purple/20 shadow-lg">
                <p className="text-neon-purple text-2xl font-black">3+</p>
                <p className="text-gray-400 text-xs">Years Exp.</p>
              </div>
            </div>

            {/* Bio */}
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-100 mb-1">Journey & Vision</h3>
                <div className="w-12 h-1 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple mb-5" />
              </div>

              <p className="text-gray-400 leading-relaxed text-[15px]">
                I fell in love with programming when I realized it was the closest thing to magic — write a few lines of code and
                create something out of nothing. Over the years, I've honed my skills in building robust, scalable web applications
                with a relentless focus on seamless user experiences.
              </p>
              <p className="text-gray-400 leading-relaxed text-[15px]">
                When I'm not coding, I explore new technologies, contribute to open-source, and push my creative boundaries.
                My goal is to build software that not only functions flawlessly but also <span className="text-gray-200 font-medium">delights its users</span>.
              </p>

              {/* Stat pills */}
              <div className="grid grid-cols-3 gap-3 mt-2">
                {stats.map(({ label, value, icon: Icon }) => (
                  <div key={label} className="glass p-4 rounded-xl flex flex-col items-center gap-1 border border-white/[0.08] hover:border-neon-blue/30 transition-colors card-hover text-center">
                    <Icon className="w-4 h-4 text-neon-cyan mb-1" />
                    <span className="text-xl font-black text-white">{value}</span>
                    <span className="text-[11px] text-gray-500 leading-tight">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
