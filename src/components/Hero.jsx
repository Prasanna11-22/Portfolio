import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Mail, Linkedin, Github, FileText, Send, ChevronDown } from 'lucide-react';

const LeetCodeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.536-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-7.23 0l-4.296 4.363C2.868 11.518 2.6 12.569 2.6 13.626c0 1.056.268 2.108.804 2.946l4.296 4.362a5.055 5.055 0 0 0 7.23 0l2.609-2.635c.514-.515.496-1.366-.039-1.901-.535-.535-1.386-.553-1.901-.038z" />
    <path d="M20.811 11.024a.488.488 0 0 0-.464-.326l-7.258-.01c-.267 0-.484.217-.484.484v2.4a.484.484 0 0 0 .484.484h7.258a.488.488 0 0 0 .464-.326 3.018 3.018 0 0 0 0-1.782l.01-.061c.075-.246.06-.514-.01-.763z" />
  </svg>
);

const roles = ['Full-Stack Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Open Source Contributor'];

const socialLinks = [
  { href: 'https://mail.google.com/mail/?view=cm&fs=1&to=prasannask20@gmail.com', icon: Mail,       label: 'Email',    color: 'hover:text-neon-cyan' },
  { href: 'https://www.linkedin.com/in/prasanna-s-32296432b/', icon: Linkedin,   label: 'LinkedIn', color: 'hover:text-neon-blue' },
  { href: 'https://github.com/Prasanna11-22',                   icon: Github,     label: 'GitHub',   color: 'hover:text-white' },
  { href: 'https://leetcode.com/u/Prasanna444333/',             icon: LeetCodeIcon, label: 'LeetCode', color: 'hover:text-orange-400' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.18 } },
};
const itemVariants = {
  hidden: { y: 28, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 90 } },
};

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping]       = useState(true);

  useEffect(() => {
    const target = roles[roleIdx];
    let i = typing ? displayed.length : displayed.length;

    if (typing) {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setRoleIdx((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIdx]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 w-full overflow-hidden">

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="w-full max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-14 z-10">

        {/* ── Left: Text ── */}
        <motion.div
          className="flex-1 text-center md:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          {/* Name */}
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 leading-[1.05]">
            Hi, I'm{' '}
            <span className="grad-blue-cyan text-glow">Prasanna</span>
          </motion.h1>

          {/* Animated role */}
          <motion.div variants={itemVariants} className="text-xl md:text-2xl text-gray-400 font-medium mb-6 h-8 flex items-center justify-center md:justify-start gap-1">
            <span className="font-mono-code text-neon-cyan">{'<'}</span>
            <span className="text-gray-200 font-mono-code min-w-[230px] text-left">{displayed}</span>
            <span className="animate-pulse text-neon-cyan font-mono-code font-bold">|</span>
            <span className="font-mono-code text-neon-cyan">{'/>'}</span>
          </motion.div>

          {/* Divider */}
          <motion.div variants={itemVariants} className="section-divider mb-6 max-w-lg mx-auto md:mx-0" />

          {/* Social icons */}
          <motion.div variants={itemVariants} className="flex justify-center md:justify-start items-center gap-5 mb-7">
            {socialLinks.map(({ href, icon: Icon, label, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`text-gray-500 ${color} transition-all duration-300 hover:scale-110 hover:drop-shadow-lg`}
              >
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </motion.div>

          {/* Bio */}
          <motion.p variants={itemVariants} className="text-base md:text-lg text-gray-400 mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed">
            Passionate about crafting <span className="text-gray-200 font-medium">elegant, high-performance</span> web
            applications. I transform complex problems into beautifully simple solutions that leave a lasting impact.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-center md:justify-start items-center gap-4">
            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white text-sm font-semibold shadow-[0_0_20px_rgba(59,130,246,0.35)] hover:shadow-[0_0_32px_rgba(59,130,246,0.6)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <FileText className="w-4 h-4" /> View Resume
            </a>
            <Link
              to="contact"
              spy smooth duration={800}
              className="cursor-pointer flex items-center gap-2 px-7 py-3 rounded-xl border border-white/15 text-gray-200 text-sm font-semibold hover:bg-white/[0.06] hover:border-white/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Send className="w-4 h-4" /> Contact Me
            </Link>
          </motion.div>
        </motion.div>

        {/* ── Right: Profile image ── */}
        <motion.div
          className="flex-shrink-0 flex justify-center md:justify-end"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, type: 'spring', delay: 0.25 }}
        >
          {/* Glow ring */}
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-neon-blue/30 to-neon-purple/30 blur-2xl opacity-60 animate-pulse" />
            <div className="relative w-60 h-60 md:w-72 md:h-72 lg:w-[360px] lg:h-[360px] rounded-full p-[3px] bg-gradient-to-tr from-neon-blue via-neon-purple to-neon-cyan shadow-[0_0_50px_rgba(59,130,246,0.35)]">
              <div className="w-full h-full rounded-full bg-gray-950 overflow-hidden">
                <img
                  src="/mineportfolio.jpeg"
                  alt="Prasanna S"
                  className="w-full h-full object-cover object-[center_top] scale-[1.25] hover:scale-[1.3] transition-transform duration-700"
                />
              </div>
            </div>

            {/* Status badge */}
            <div className="absolute bottom-4 right-0 glass-md px-3 py-1.5 rounded-full flex items-center gap-2 shadow-lg border border-green-500/20">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-ping absolute" />
              <span className="w-2 h-2 rounded-full bg-green-400 relative" />
              <span className="text-xs text-gray-300 font-medium pl-2">Open to work</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600 flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
