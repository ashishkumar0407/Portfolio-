
'use client';

import React from 'react';

const PortfolioSkills: React.FC = () => {
  const programmingLanguages = [
    { name: 'Python', level: 90, icon: 'ri-code-line' },
    { name: 'JavaScript', level: 85, icon: 'ri-javascript-line' },
    { name: 'HTML', level: 90, icon: 'ri-html5-line' },
    { name: 'CSS', level: 90, icon: 'ri-css3-line' },
    { name: 'Dart', level: 85, icon: 'ri-flutter-line' },
    { name: 'C++', level: 80, icon: 'ri-code-s-slash-line' },
    { name: 'SQL', level: 75, icon: 'ri-database-2-line' }
  ];

  const technologies = [
    { name: 'Bootstrap', level: 85, icon: 'ri-bootstrap-line' },
    { name: 'React.js', level: 85, icon: 'ri-reactjs-line' },
    { name: 'Django', level: 80, icon: 'ri-code-box-line' },
    { name: 'Flutter', level: 90, icon: 'ri-flutter-line' },
    { name: 'MongoDB', level: 75, icon: 'ri-database-line' },
    { name: 'Firebase', level: 80, icon: 'ri-fire-line' },
    { name: 'Node.js', level: 75, icon: 'ri-nodejs-line' },
    { name: 'MySQL', level: 75, icon: 'ri-database-2-line' }
  ];

  const tools = [
    'Git & GitHub', 'VS Code', 'Agentic AI Systems', 'Workflow Automation (n8n)', 'Google Sheets API', 'Outlook API', 'Canva', 'ChatGPT', 'Figma', 'REST APIs'
  ];

  const softSkills = [
    { name: 'Negotiation', icon: 'ri-hand-coin-line' },
    { name: 'Communication', icon: 'ri-chat-3-line' },
    { name: 'Team Collaboration', icon: 'ri-team-line' },
    { name: 'Time Management', icon: 'ri-time-line' },
    { name: 'Leadership', icon: 'ri-user-star-line' }
  ];

  const operatingSystems = [
    { name: 'Unix/Linux Environments', icon: 'ri-terminal-box-line' }
  ];

  const domains = [
    { name: 'App Development', icon: 'ri-smartphone-line', color: 'from-blue-500 to-cyan-500' },
    { name: 'Embedded Systems & IoT', icon: 'ri-cpu-line', color: 'from-green-500 to-teal-500' },
    { name: 'Quantum Computing', icon: 'ri-atom-line', color: 'from-purple-500 to-pink-500' },
    { name: 'AI Integration in Web', icon: 'ri-robot-line', color: 'from-orange-500 to-red-500' }
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-white/50 mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <div className="w-8 h-8 flex items-center justify-center mr-3">
                <i className="ri-code-line text-white text-xl" />
              </div>
              Programming Languages
            </h3>
            <div className="space-y-6">
              {programmingLanguages.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-6 h-6 flex items-center justify-center mr-3">
                        <i className={`${skill.icon} text-white text-lg`} />
                      </div>
                      <span className="text-white font-medium">{skill.name}</span>
                    </div>
                    <span className="text-white/70 text-sm">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <div className="w-8 h-8 flex items-center justify-center mr-3">
                <i className="ri-settings-line text-white text-xl" />
              </div>
              Technologies & Frameworks
            </h3>
            <div className="space-y-6">
              {technologies.map((tech, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-6 h-6 flex items-center justify-center mr-3">
                        <i className={`${tech.icon} text-white text-lg`} />
                      </div>
                      <span className="text-white font-medium">{tech.name}</span>
                    </div>
                    <span className="text-white/70 text-sm">{tech.level}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${tech.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <div className="w-8 h-8 flex items-center justify-center mr-3">
                <i className="ri-tools-line text-white text-xl" />
              </div>
              Tools & APIs
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {tools.map((tool, index) => (
                <div key={index} className="flex items-center p-3 bg-white/10 rounded-xl">
                  <div className="w-8 h-8 flex items-center justify-center mr-3 bg-white/20 rounded-lg">
                    <i className="ri-tools-line text-white text-sm" />
                  </div>
                  <span className="text-white/90 text-sm font-medium">{tool}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <div className="w-8 h-8 flex items-center justify-center mr-3">
                <i className="ri-focus-3-line text-white text-xl" />
              </div>
              Domains of Expertise
            </h3>
            <div className="space-y-4">
              {domains.map((domain, index) => (
                <div key={index} className="p-4 bg-white/10 rounded-xl border border-white/20">
                  <div className="flex items-center">
                    <div className={`w-10 h-10 flex items-center justify-center mr-4 rounded-lg bg-gradient-to-r ${domain.color}`}>
                      <i className={`${domain.icon} text-white text-lg`} />
                    </div>
                    <div>
                      <h4 className="text-white font-medium">{domain.name}</h4>
                      {domain.name === 'Quantum Computing' && (
                        <p className="text-white/60 text-xs">Beginner Level</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-white/10 rounded-xl">
              <h4 className="text-white font-medium mb-2 flex items-center">
                <div className="w-6 h-6 flex items-center justify-center mr-2">
                  <i className="ri-briefcase-line text-white text-sm" />
                </div>
                Recent Experience
              </h4>
              <div className="space-y-2">
                <div className="flex items-center text-white/80 text-sm">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  DRDO Quantum Computing Intern
                </div>
                <div className="flex items-center text-white/80 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  ML Intern
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-8">
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <div className="w-8 h-8 flex items-center justify-center mr-3">
                <i className="ri-user-heart-line text-white text-xl" />
              </div>
              Soft Skills
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {softSkills.map((skill, index) => (
                <div key={index} className="flex items-center p-3 bg-white/10 rounded-xl">
                  <div className="w-8 h-8 flex items-center justify-center mr-3 bg-white/20 rounded-lg">
                    <i className={`${skill.icon} text-white text-sm`} />
                  </div>
                  <span className="text-white/90 text-sm font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <div className="w-8 h-8 flex items-center justify-center mr-3">
                <i className="ri-terminal-box-line text-white text-xl" />
              </div>
              Operating Systems
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {operatingSystems.map((os, index) => (
                <div key={index} className="flex items-center p-3 bg-white/10 rounded-xl">
                  <div className="w-8 h-8 flex items-center justify-center mr-3 bg-white/20 rounded-lg">
                    <i className={`${os.icon} text-white text-sm`} />
                  </div>
                  <span className="text-white/90 text-sm font-medium">{os.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSkills;
