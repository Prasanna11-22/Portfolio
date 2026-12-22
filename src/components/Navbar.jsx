import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'Home',         to: 'hero' },
  { name: 'About',        to: 'about' },
  { name: 'Projects',     to: 'projects' },
  { name: 'Skills',       to: 'skills' },
  { name: 'Leadership',   to: 'leadership' },
  { name: 'Achievements', to: 'achievements' },
  { name: 'Contact',      to: 'contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen]       = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive]       = useState('hero');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-gray-950/80 backdrop-blur-xl border-b border-white/[0.07] shadow-[0_1px_0_rgba(59,130,246,0.08)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Brand */}
          <Link to="hero" spy smooth duration={500} className="cursor-pointer group flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-black text-sm shadow-[0_0_16px_rgba(59,130,246,0.4)]">
              P
            </span>
            <span className="text-base font-bold text-gray-100 group-hover:text-white transition-colors duration-200 tracking-wide">
              Prasanna<span className="text-neon-cyan">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.to}
                spy
                smooth
                duration={500}
                onSetActive={() => setActive(item.to)}
                className="relative cursor-pointer text-sm font-medium text-gray-400 hover:text-white transition-colors duration-200 px-4 py-2 rounded-lg hover:bg-white/5 group"
                activeClass="!text-white"
              >
                {item.name}
                {active === item.to && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-neon-cyan"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-gray-950/95 backdrop-blur-2xl border-t border-white/[0.07]"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  spy
                  smooth
                  duration={500}
                  onClick={() => setIsOpen(false)}
                  className="cursor-pointer flex items-center gap-3 text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl text-sm font-medium transition-colors"
                  activeClass="!text-neon-cyan bg-neon-cyan/5"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
