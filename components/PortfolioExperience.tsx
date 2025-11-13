
'use client';

import React from 'react';

const PortfolioExperience: React.FC = () => {
  const experiences = [
    {
      id: 1,
      company: 'BigBets.Ai',
      role: 'Frontend Developer Intern',
      period: 'Aug 2025 - Present',
      description: [
        'Building and optimizing responsive web interfaces, ensuring performance, scalability, and user-friendly design aligned with project goals.'
      ],
      offerLetter: 'https://drive.google.com/file/d/1ZUbIMSElgAPwlw-np3J8elSnDWxMIOAI/view?usp=drive_link',
      icon: 'ri-code-s-slash-line',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      company: 'DRDO',
      role: 'Quantum Computing and Machine Learning Intern',
      period: 'June 2025 - Aug 2025',
      description: [
        'Implemented machine learning algorithms for data classification and pattern recognition using Python.',
        'Gained exposure to quantum frameworks like Qiskit and explored quantum gate-level logic.'
      ],
      certificate: 'https://drive.google.com/file/d/1j3ho1q8mFi18M8hAPfdTlXj_O-QYsOME/view?usp=sharing',
      icon: 'ri-atom-line',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 3,
      company: 'CheggIndia',
      role: 'Solutions Expert (Computer Science)',
      period: 'Oct 2022 - Sep 2024',
      description: [
        'Provided solutions and guidance to students in problem solving.'
      ],
      certificate: 'https://drive.google.com/file/d/1YTsSazTx5ZxIeG-NvegRFN8puP5rEe0r/view',
      icon: 'ri-book-open-line',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 4,
      company: 'Ethical Edurika Pvt. Ltd',
      role: 'Penetration Tester Intern',
      period: 'June 2023 - July 2023',
      description: [
        'Gained expertise in penetration testing, network security, vulnerability assessment, and ethical hacking tools.'
      ],
      certificate: 'https://drive.google.com/file/d/1fO8aMZIs5oaeGTX1WykG8-ewV4o6feKr/view?usp=drivesdk',
      icon: 'ri-shield-check-line',
      color: 'from-green-500 to-teal-500'
    }
  ];

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Experience & Internships</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Professional journey and hands-on industry experience
          </p>
          <div className="w-20 h-1 bg-white/50 mx-auto mt-6"></div>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div 
              key={exp.id}
              className="group bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all duration-500 hover:transform hover:scale-[1.02]"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className={`w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br ${exp.color}`}>
                    <i className={`${exp.icon} text-white text-2xl`} />
                  </div>
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-white/70 mb-2">
                        <i className="ri-building-line text-lg" />
                        <span className="text-lg font-medium">{exp.company}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-white/60 mt-2 md:mt-0">
                      <i className="ri-calendar-line" />
                      <span className="text-sm font-medium whitespace-nowrap">{exp.period}</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-white/80">
                        <i className="ri-check-line text-green-400 text-xl mt-0.5 flex-shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {(exp.certificate || exp.offerLetter) && (
                    <div className="flex gap-3">
                      {exp.offerLetter && (
                        <a 
                          href={exp.offerLetter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl text-white text-sm font-medium transition-all duration-300 border border-white/20 hover:border-white/40"
                        >
                          <i className="ri-file-list-line text-lg" />
                          View Offer Letter
                        </a>
                      )}
                      {exp.certificate && (
                        <a 
                          href={exp.certificate}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl text-white text-sm font-medium transition-all duration-300 border border-white/20 hover:border-white/40"
                        >
                          <i className="ri-file-text-line text-lg" />
                          View Certificate
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioExperience;
