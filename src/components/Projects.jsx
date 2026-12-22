import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    title: 'Placementor AI Career Guidance',
    description: 'An AI-driven career guidance platform designed to help users navigate their professional journey with tailored recommendations.',
    tech: ['Python', 'AI'],
    github: 'https://github.com/Prasanna11-22/Placementor---AI-Career-Guidance',
    demo: '#',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Student Fine Management System',
    description: 'A comprehensive administrative system built to manage, track, and process student fines efficiently.',
    tech: ['Java', 'Management System'],
    github: 'https://github.com/Prasanna11-22/Student-Fine-Management-System',
    demo: '#',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Campus Navigator',
    description: 'A dedicated application to assist users in navigating complex campus environments seamlessly.',
    tech: ['JavaScript'],
    github: 'https://github.com/Prasanna11-22/Campus-Navigator',
    demo: 'https://campus-bot-ten.vercel.app',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Cookcurry',
    description: 'A recipe-focused project for discovering, sharing, and organizing culinary curries and dishes.',
    tech: ['Frontend'],
    github: 'https://github.com/Prasanna11-22/Cookcurry',
    demo: '#',
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Console Baggage Tracking',
    description: 'A highly structured console-based tracking application built utilizing core Object-Oriented Programming principles.',
    tech: ['Java', 'OOP'],
    github: 'https://github.com/Prasanna11-22/Console-Based-Baggage-Tracking-System-Using-OOPS',
    demo: '#',
    color: 'from-neon-blue to-neon-purple',
  },
  {
    title: 'Quizzer',
    description: 'An interactive quiz-taking application for testing knowledge across a variety of subjects.',
    tech: ['Web Application'],
    github: 'https://github.com/Prasanna11-22/Quizzer',
    demo: '#',
    color: 'from-yellow-500 to-orange-500',
  }
];

export default function Projects() {
  const carouselRef = useRef(null);

  const scrollLeft = () => {
    if (carouselRef.current && carouselRef.current.firstElementChild) {
      const cardWidth = carouselRef.current.firstElementChild.offsetWidth;
      carouselRef.current.scrollBy({ left: -(cardWidth + 24), behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current && carouselRef.current.firstElementChild) {
      const cardWidth = carouselRef.current.firstElementChild.offsetWidth;
      carouselRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="projects" className="py-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-3xl md:text-5xl font-bold">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan text-glow">Projects</span>
          </h2>
          
          <div className="flex md:flex gap-3">
            <button 
              onClick={scrollLeft}
              className="p-3 rounded-full glass hover:bg-white/10 transition-colors border border-white/10 hover:border-white/30 text-white"
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={scrollRight}
              className="p-3 rounded-full glass hover:bg-white/10 transition-colors border border-white/10 hover:border-white/30 text-white"
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={carouselRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} /* Helps hide scrollbar in some browsers */
        >
          {/* Custom style block to hide webkit scrollbar via class */}
          <style dangerouslySetInnerHTML={{__html: `
            .scrollbar-hide::-webkit-scrollbar {
                display: none;
            }
          `}} />

          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              variants={cardVariants}
              className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333333%-16px)] snap-start group glass rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 relative border border-white/10 hover:border-neon-cyan/30 flex-shrink-0 flex flex-col"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}></div>
              
              {/* Image Placeholder */}
              <div className="w-full h-48 bg-gray-900 border-b border-white/10 flex items-center justify-center overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} opacity-20`}></div>
                <span className="text-gray-500 font-medium z-10">Project Image</span>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 text-gray-100">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-semibold px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/5">
                  <a href={project.github} className="text-gray-400 hover:text-white transition-colors flex items-center gap-1 text-sm font-medium">
                    <Github className="w-4 h-4" /> Code
                  </a>
                  <a href={project.demo} className="text-neon-cyan hover:text-white hover:text-glow transition-colors flex items-center gap-1 text-sm font-medium">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
