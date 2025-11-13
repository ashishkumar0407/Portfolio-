
'use client';

import React, { useState } from 'react';

const PortfolioExperiments: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const experiments = [
    {
      id: 1,
      title: 'AI Workflow Automation with n8n',
      description: 'Experimenting with agentic AI systems and workflow automation using n8n. Building intelligent automation pipelines that integrate multiple services and APIs.',
      image: 'https://readdy.ai/api/search-image?query=workflow%20automation%20dashboard%20with%20AI%20nodes%20and%20connections%2C%20modern%20tech%20interface%20with%20purple%20and%20blue%20colors%2C%20n8n%20automation%20design&width=400&height=300&seq=n8n&orientation=landscape',
      tech: ['n8n', 'AI Agents', 'APIs', 'Automation'],
      category: 'ai',
      status: 'In Progress',
      link: '#'
    },
    {
      id: 2,
      title: 'Custom GPT Integration',
      description: 'Building custom GPT-powered applications for specific use cases. Exploring prompt engineering, fine-tuning, and RAG (Retrieval Augmented Generation) implementations.',
      image: 'https://readdy.ai/api/search-image?query=GPT%20AI%20chat%20interface%20with%20custom%20integration%2C%20modern%20chatbot%20design%20with%20green%20and%20teal%20colors%2C%20AI%20assistant%20application&width=400&height=300&seq=gpt&orientation=landscape',
      tech: ['OpenAI API', 'LangChain', 'Python', 'RAG'],
      category: 'ai',
      status: 'Active',
      link: '#'
    },
    {
      id: 3,
      title: 'Real-time Collaboration Tools',
      description: 'Developing real-time collaborative applications using WebSocket and Firebase. Focus on synchronization, conflict resolution, and seamless multi-user experiences.',
      image: 'https://readdy.ai/api/search-image?query=real-time%20collaboration%20interface%20with%20multiple%20users%2C%20modern%20collaborative%20app%20design%20with%20blue%20and%20orange%20colors%2C%20team%20workspace%20UI&width=400&height=300&seq=collab&orientation=landscape',
      tech: ['WebSocket', 'Firebase', 'React', 'Node.js'],
      category: 'web',
      status: 'Testing',
      link: '#'
    },
    {
      id: 4,
      title: 'Microservices Architecture',
      description: 'Experimenting with microservices patterns and containerization. Building scalable distributed systems with Docker and exploring service mesh architectures.',
      image: 'https://readdy.ai/api/search-image?query=microservices%20architecture%20diagram%20with%20containers%2C%20modern%20tech%20infrastructure%20design%20with%20blue%20and%20gray%20colors%2C%20Docker%20system%20visualization&width=400&height=300&seq=microservices&orientation=landscape',
      tech: ['Docker', 'Kubernetes', 'Node.js', 'MongoDB'],
      category: 'backend',
      status: 'Prototyping',
      link: '#'
    },
    {
      id: 5,
      title: 'Edge Computing Solutions',
      description: 'Exploring edge computing for IoT applications. Implementing on-device ML models and distributed computing at the edge for reduced latency.',
      image: 'https://readdy.ai/api/search-image?query=edge%20computing%20network%20with%20IoT%20devices%2C%20futuristic%20tech%20design%20with%20purple%20and%20cyan%20colors%2C%20distributed%20computing%20visualization&width=400&height=300&seq=edge&orientation=landscape',
      tech: ['Edge ML', 'TensorFlow Lite', 'IoT', 'Python'],
      category: 'embedded',
      status: 'Research',
      link: '#'
    },
    {
      id: 6,
      title: 'Progressive Web Apps (PWA)',
      description: 'Creating offline-first progressive web applications with advanced caching strategies. Exploring service workers, push notifications, and app-like experiences.',
      image: 'https://readdy.ai/api/search-image?query=progressive%20web%20app%20interface%20on%20mobile%20and%20desktop%2C%20modern%20PWA%20design%20with%20green%20and%20blue%20colors%2C%20responsive%20web%20application&width=400&height=300&seq=pwa&orientation=landscape',
      tech: ['PWA', 'Service Workers', 'React', 'IndexedDB'],
      category: 'web',
      status: 'Building',
      link: '#'
    }
  ];

  const filters = [
    { key: 'all', label: 'All Experiments' },
    { key: 'ai', label: 'AI/Automation' },
    { key: 'web', label: 'Web Tech' },
    { key: 'backend', label: 'Backend' },
    { key: 'embedded', label: 'Edge/IoT' }
  ];

  const filteredExperiments = activeFilter === 'all' 
    ? experiments 
    : experiments.filter(experiment => experiment.category === activeFilter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'In Progress': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'Testing': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'Research': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'Prototyping': return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
      case 'Building': return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  return (
    <section id="experiments" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Experiments & R&D</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Exploring cutting-edge technologies and innovative solutions
          </p>
          <div className="w-20 h-1 bg-white/50 mx-auto mt-6"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.key
                  ? 'bg-white text-gray-900 shadow-lg'
                  : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredExperiments.map((experiment) => (
            <div 
              key={experiment.id}
              className="group bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-500 hover:transform hover:scale-105"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={experiment.image} 
                  alt={experiment.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${getStatusColor(experiment.status)}`}>
                    {experiment.status}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                  {experiment.title}
                </h3>
                
                <p className="text-white/70 text-sm mb-4 line-clamp-3">
                  {experiment.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {experiment.tech.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-white/5 text-white/80 rounded-full text-xs border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <a 
                    href={experiment.link}
                    className="flex-1 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl text-white text-sm font-medium transition-all duration-300 text-center border border-white/20"
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioExperiments;
