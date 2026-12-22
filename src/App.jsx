import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import TechnicalSkills from './components/TechnicalSkills';
import Certifications from './components/Certifications';
import Leadership from './components/Leadership';
import Achievements from './components/Achievements';
import WhyMe from './components/WhyMe';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen selection:bg-neon-blue/30 overflow-hidden relative">
      <div className="absolute top-0 -left-4 w-72 h-72 bg-neon-purple rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob pointer-events-none"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-neon-blue rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-neon-cyan rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-4000 pointer-events-none"></div>

      <Navbar />
      
      <main className="flex flex-col items-center w-full relative z-10">
        <Hero />
        <About />
        <Projects />
        <TechnicalSkills />
        <Certifications />
        <Leadership />
        <Achievements />
        <WhyMe />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
