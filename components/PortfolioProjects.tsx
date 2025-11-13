
'use client';

import React, { useState } from 'react';

const PortfolioProjects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Sparber – Barbershop Automation',
      description: 'A comprehensive barbershop automation platform with slot booking system and WhatsApp API integration. Reduces customer wait time to just 20 seconds with real-time notifications and reminders.',
      image: 'https://readdy.ai/api/search-image?query=modern%20barbershop%20booking%20app%20interface%20with%20appointment%20slots%20and%20customer%20management%2C%20clean%20professional%20design%20with%20blue%20and%20white%20colors%2C%20Flutter%20mobile%20app%20UI%20design&width=400&height=300&seq=sparber&orientation=landscape',
      tech: ['Flutter', 'Firebase', 'WhatsApp API', 'Real-time DB'],
      category: 'startup',
      link: 'https://www.sparber.in',
      github: '#',
      highlight: 'Startup Project',
      badge: 'Live'
    },
    {
      id: 2,
      title: 'Eye-Controlled Virtual Mouse',
      description: 'An innovative accessibility solution that enables hands-free computer control through eye movement tracking. Built using computer vision and machine learning for precise cursor control.',
      image: 'https://readdy.ai/api/search-image?query=eye%20tracking%20interface%20with%20virtual%20mouse%20control%20system%2C%20modern%20accessibility%20technology%20design%20with%20green%20and%20blue%20colors%2C%20computer%20vision%20application%20UI&width=400&height=300&seq=eyemouse&orientation=landscape',
      tech: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
      category: 'ai',
      link: '#',
      github: '#',
      highlight: 'Accessibility Innovation',
      badge: 'Featured'
    },
    {
      id: 3,
      title: 'Quantum Computing Research',
      description: 'Exploring quantum algorithms and their applications in machine learning. Working with Qiskit framework to understand quantum gates, circuits, and quantum machine learning concepts.',
      image: 'https://readdy.ai/api/search-image?query=quantum%20computing%20visualization%20with%20quantum%20circuits%20and%20qubits%2C%20futuristic%20technology%20design%20with%20purple%20and%20blue%20gradients%2C%20scientific%20research%20interface&width=400&height=300&seq=quantum&orientation=landscape',
      tech: ['Qiskit', 'Python', 'Quantum ML', 'IBM Quantum'],
      category: 'research',
      link: '#',
      github: '#',
      highlight: 'DRDO Internship',
      badge: 'Research'
    },
    {
      id: 4,
      title: 'IoT Embedded Systems',
      description: 'Developing smart IoT solutions for home automation and industrial applications. Integration of sensors, microcontrollers, and cloud platforms for real-time monitoring and control.',
      image: 'https://readdy.ai/api/search-image?query=IoT%20dashboard%20with%20connected%20devices%20and%20sensors%2C%20modern%20smart%20home%20interface%20with%20orange%20and%20blue%20colors%2C%20embedded%20systems%20monitoring%20app&width=400&height=300&seq=iot&orientation=landscape',
      tech: ['Arduino', 'ESP32', 'IoT Cloud', 'Sensors'],
      category: 'embedded',
      link: '#',
      github: '#',
      highlight: 'Smart Solutions',
      badge: 'IoT'
    },
    {
      id: 5,
      title: 'AI-Powered Web Applications',
      description: 'Building intelligent web applications that integrate machine learning models for enhanced user experiences. Focus on real-time AI processing and responsive web design.',
      image: 'https://readdy.ai/api/search-image?query=AI%20web%20application%20interface%20with%20machine%20learning%20dashboard%2C%20modern%20tech%20design%20with%20teal%20and%20purple%20colors%2C%20intelligent%20web%20app%20UI&width=400&height=300&seq=aiweb&orientation=landscape',
      tech: ['React', 'Node.js', 'TensorFlow.js', 'REST APIs'],
      category: 'web',
      link: '#',
      github: '#',
      highlight: 'AI Integration',
      badge: 'AI'
    },
    {
      id: 6,
      title: 'Database Management Systems',
      description: 'Designing and implementing robust database solutions with MySQL and Firebase. Focus on data optimization, security, and scalable architecture for modern applications.',
      image: 'https://readdy.ai/api/search-image?query=database%20management%20dashboard%20with%20SQL%20queries%20and%20data%20visualization%2C%20professional%20database%20interface%20with%20blue%20and%20gray%20colors%2C%20modern%20data%20management%20system&width=400&height=300&seq=database&orientation=landscape',
      tech: ['MySQL', 'Firebase', 'SQL', 'Database Design'],
      category: 'backend',
      link: '#',
      github: '#',
      highlight: 'Data Architecture',
      badge: 'Backend'
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'startup', label: 'Startup' },
    { key: 'ai', label: 'AI/ML' },
    { key: 'research', label: 'Research' },
    { key: 'embedded', label: 'IoT/Embedded' },
    { key: 'web', label: 'Web Apps' },
    { key: 'backend', label: 'Backend' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Live': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'Featured': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'Research': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'IoT': return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
      case 'AI': return 'bg-pink-500/20 text-pink-300 border-pink-500/30';
      case 'Backend': return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
      default: return 'bg-white/20 text-white border-white/30';
    }
  };

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">My Projects</h2>
          <div className="w-20 h-1 bg-white/50 mx-auto mb-8"></div>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            From startup innovations to research projects, here's a showcase of my technical expertise and problem-solving approach.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 whitespace-nowrap cursor-pointer text-sm ${
                activeFilter === filter.key
                  ? 'bg-white/30 text-white border border-white/50'
                  : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/20'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white/20 backdrop-blur-md rounded-3xl overflow-hidden border border-white/30 hover:transform hover:scale-105 transition-all duration-300">
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover object-top"
                />
                <div className="absolute top-3 right-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getBadgeColor(project.badge)}`}>
                    {project.badge}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">{project.title}</h3>
                </div>
                
                <p className="text-white/60 text-xs mb-2 font-medium">{project.highlight}</p>
                <p className="text-white/70 text-sm mb-4 line-clamp-3">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="px-3 py-1 bg-white/20 rounded-full text-white/90 text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <a 
                    href={project.link} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-white text-sm font-medium transition-all duration-300 cursor-pointer whitespace-nowrap"
                  >
                    <div className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-external-link-line" />
                    </div>
                    {project.link.includes('sparber.in') ? 'Visit Site' : 'View'}
                  </a>
                  <a 
                    href={project.github} 
                    className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-white text-sm font-medium transition-all duration-300 cursor-pointer whitespace-nowrap"
                  >
                    <div className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-github-line" />
                    </div>
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30 inline-block">
            <h3 className="text-2xl font-bold text-white mb-4">Key Achievements</h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="flex items-center">
                <div className="w-10 h-10 flex items-center justify-center bg-yellow-500/20 rounded-full mr-4">
                  <i className="ri-trophy-line text-yellow-300 text-xl" />
                </div>
                <div>
                  <p className="text-white font-medium">All India Rank 29</p>
                  <p className="text-white/60 text-sm">National Entrepreneurship Challenge</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 flex items-center justify-center bg-blue-500/20 rounded-full mr-4">
                  <i className="ri-user-star-line text-blue-300 text-xl" />
                </div>
                <div>
                  <p className="text-white font-medium">Founder</p>
                  <p className="text-white/60 text-sm">Sparber Startup</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 flex items-center justify-center bg-green-500/20 rounded-full mr-4">
                  <i className="ri-team-line text-green-300 text-xl" />
                </div>
                <div>
                  <p className="text-white font-medium">Co-President</p>
                  <p className="text-white/60 text-sm">E-Cell ABES</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 flex items-center justify-center bg-purple-500/20 rounded-full mr-4">
                  <i className="ri-handshake-line text-purple-300 text-xl" />
                </div>
                <div>
                  <p className="text-white font-medium">5+ MoU Partner</p>
                  <p className="text-white/60 text-sm">E-Cell ABES</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioProjects;
