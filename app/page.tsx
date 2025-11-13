
'use client';

import React from 'react';
import PortfolioHero from '../components/PortfolioHero';
import PortfolioAbout from '../components/PortfolioAbout';
import PortfolioExperience from '../components/PortfolioExperience';
import PortfolioSkills from '../components/PortfolioSkills';
import PortfolioProjects from '../components/PortfolioProjects';
import PortfolioContact from '../components/PortfolioContact';

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800" />
      
      <div className="relative z-10">
        <PortfolioHero />
        <PortfolioAbout />
        <PortfolioExperience />
        <PortfolioSkills />
        <PortfolioProjects />
        <PortfolioContact />
      </div>
    </div>
  );
}

