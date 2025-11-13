
'use client';

import React from 'react';

const PortfolioAbout: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">About Me</h2>
          <div className="w-20 h-1 bg-white/50 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-white/80 text-lg leading-relaxed">
              I'm Ashish Kumar, a passionate Software Developer Engineer currently in my 3rd year of EN Branch at ABES Engineering College. My journey in tech started with curiosity about how software works, and it has evolved into a deep passion for building innovative solutions.
            </p>
            
            <p className="text-white/80 text-lg leading-relaxed">
              As a tech builder and startup enthusiast, I love turning ideas into reality through code. When I'm not coding, you'll find me exploring new technologies, working on side projects, or collaborating with fellow developers on exciting challenges.
            </p>
            
            <div className="flex flex-wrap gap-3 mt-8">
              <span className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white/90 text-sm">
                Problem Solver
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white/90 text-sm">
                Tech Builder
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white/90 text-sm">
                Startup Enthusiast
              </span>
            </div>
          </div>
          
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30">
            <h3 className="text-2xl font-bold text-white mb-6">Quick Facts</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-8 h-8 flex items-center justify-center mr-4">
                  <i className="ri-map-pin-line text-white text-xl" />
                </div>
                <span className="text-white/80">Ghaziabad, India</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 flex items-center justify-center mr-4">
                  <i className="ri-graduation-cap-line text-white text-xl" />
                </div>
                <span className="text-white/80">ABES Engineering College</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 flex items-center justify-center mr-4">
                  <i className="ri-user-line text-white text-xl" />
                </div>
                <span className="text-white/80">3rd Year EN Branch</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 flex items-center justify-center mr-4">
                  <i className="ri-code-line text-white text-xl" />
                </div>
                <span className="text-white/80">Roll: 2200320210019</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 flex items-center justify-center mr-4">
                  <i className="ri-heart-line text-white text-xl" />
                </div>
                <span className="text-white/80">Building & Learning</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioAbout;
