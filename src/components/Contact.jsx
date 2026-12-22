import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';

const LeetCodeIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.536-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-7.23 0l-4.296 4.363C2.868 11.518 2.6 12.569 2.6 13.626c0 1.056.268 2.108.804 2.946l4.296 4.362a5.055 5.055 0 0 0 7.23 0l2.609-2.635c.514-.515.496-1.366-.039-1.901-.535-.535-1.386-.553-1.901-.038z" />
    <path d="M20.811 11.024a.488.488 0 0 0-.464-.326l-7.258-.01c-.267 0-.484.217-.484.484v2.4a.484.484 0 0 0 .484.484h7.258a.488.488 0 0 0 .464-.326 3.018 3.018 0 0 0 0-1.782l.01-.061c.075-.246.06-.514-.01-.763z" />
  </svg>
);

const socialLinks = [
  {
    name: 'Email',
    icon: Mail,
    url: 'https://mail.google.com/mail/?view=cm&fs=1&to=prasannask20@gmail.com',
    borderColor: 'hover:border-neon-cyan',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]',
    iconColor: 'text-neon-cyan'
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: 'https://www.linkedin.com/in/prasanna-s-32296432b/',
    borderColor: 'hover:border-[#0A66C2]',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(10,102,194,0.4)]',
    iconColor: 'text-[#0A66C2]'
  },
  {
    name: 'GitHub',
    icon: Github,
    url: 'https://github.com/Prasanna11-22',
    borderColor: 'hover:border-white',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]',
    iconColor: 'text-white'
  },
  {
    name: 'LeetCode',
    icon: LeetCodeIcon,
    url: 'https://leetcode.com/u/Prasanna444333/',
    borderColor: 'hover:border-[#FFA116]',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(255,161,22,0.4)]',
    iconColor: 'text-[#FFA116]'
  }

];

export default function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, type: 'spring' } }
  };

  return (
    <section id="contact" className="py-20 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="flex flex-col items-center"
      >
        <motion.div variants={itemVariants} className="flex flex-col items-center mb-5">
          <h2 className="text-3xl md:text-5xl font-bold text-center">
          Find <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan text-glow">Me On</span>
        </h2>
        </motion.div>

        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Feel free to connect with me. I am always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
          {socialLinks.map((link, idx) => (
            <motion.a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.05 }}
              className={`glass flex flex-col items-center justify-center p-8 rounded-3xl border border-white/10 transition-all duration-300 ${link.borderColor} ${link.shadowColor} group bg-gray-900/50`}
            >
              <div className={`mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 transition-transform duration-300 group-hover:scale-110`}>
                <link.icon className={`w-7 h-7 ${link.iconColor} transition-all duration-300 group-hover:text-glow`} />
              </div>
              <span className="text-gray-100 font-semibold text-lg tracking-wide group-hover:text-white transition-colors duration-300">
                {link.name}
              </span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
