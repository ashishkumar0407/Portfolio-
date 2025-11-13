
'use client';

import React from 'react';
import Link from 'next/link';

const PortfolioHero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="mb-8">
            <img 
              src="https://static.readdy.ai/image/e25d4cf578f9c7a69d53d8a9ee88053c/2719e300455031194b2219b704b055b2.png" 
              alt="Ashish Kumar"
              className="w-64 h-64 rounded-full mx-auto mb-6 border-4 border-white/30 shadow-lg"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Ashish Kumar
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-8">
            Software Developer Engineer
          </p>
          <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Tech Builder • Startup Enthusiast • Problem Solver
            <br />
            Final Year EEE Student at ABES Engineering College, passionate about creating innovative solutions and building scalable applications.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link 
            href="#projects" 
            className="px-8 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 rounded-full text-white font-medium transition-all duration-300 whitespace-nowrap cursor-pointer"
          >
            View My Work
          </Link>
          <Link 
            href="#contact" 
            className="px-8 py-4 bg-transparent hover:bg-white/10 border-2 border-white/50 rounded-full text-white font-medium transition-all duration-300 whitespace-nowrap cursor-pointer"
          >
            Get In Touch
          </Link>
        </div>
        
        <div className="mt-12 flex justify-center space-x-6">
          <a href="https://github.com/ashishkumar0407" target="_blank" rel="noopener noreferrer" aria-label="Visit my GitHub profile" className="w-12 h-12 flex items-center justify-center bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full transition-all duration-300 cursor-pointer">
            <i className="ri-github-fill text-white text-xl" />
          </a>
          <a href="https://linkedin.com/in/ashish-kumar-406245237" target="_blank" rel="noopener noreferrer" aria-label="Visit my LinkedIn profile" className="w-12 h-12 flex items-center justify-center bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full transition-all duration-300 cursor-pointer">
            <i className="ri-linkedin-fill text-white text-xl" />
          </a>
          <a href="mailto:ashish@example.com" aria-label="Send me an email" className="w-12 h-12 flex items-center justify-center bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full transition-all duration-300 cursor-pointer">
            <i className="ri-mail-fill text-white text-xl" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PortfolioHero;
