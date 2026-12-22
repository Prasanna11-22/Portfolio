import React from 'react';
import { Link } from 'react-scroll';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/[0.07] bg-gray-950/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <Link to="hero" spy smooth duration={500} className="cursor-pointer flex items-center gap-2 group">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-black text-xs shadow-[0_0_12px_rgba(59,130,246,0.35)]">
              P
            </span>
            <span className="text-sm font-semibold text-gray-400 group-hover:text-white transition-colors">
              Prasanna<span className="text-neon-cyan">.</span>
            </span>
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-6 text-xs text-gray-500">
            {['about', 'projects', 'skills', 'contact'].map((s) => (
              <Link
                key={s}
                to={s}
                spy smooth duration={500}
                className="cursor-pointer capitalize hover:text-gray-300 transition-colors"
              >
                {s}
              </Link>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4 text-gray-600">
            <a href="https://github.com/Prasanna11-22" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="hover:text-white transition-colors hover:scale-110 transform duration-200">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/in/prasanna-s-32296432b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="hover:text-neon-blue transition-colors hover:scale-110 transform duration-200">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=prasannask20@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email"
              className="hover:text-neon-cyan transition-colors hover:scale-110 transform duration-200">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
