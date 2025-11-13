
'use client';

import React, { useState, useEffect } from 'react';
import WeatherBackground from '../components/WeatherBackground';
import WeatherWidget from '../components/WeatherWidget';
import PortfolioHero from '../components/PortfolioHero';
import PortfolioAbout from '../components/PortfolioAbout';
import PortfolioSkills from '../components/PortfolioSkills';
import PortfolioProjects from '../components/PortfolioProjects';
import PortfolioContact from '../components/PortfolioContact';
import { WeatherData, getWeatherByLocation } from '../lib/weatherApi';

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const fetchWeather = async () => {
      setLoading(true);
      
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const weatherData = await getWeatherByLocation(
                position.coords.latitude,
                position.coords.longitude
              );
              if (mounted) {
                setWeather(weatherData);
              }
            } catch (error) {
              console.error('Weather fetch error:', error);
            } finally {
              if (mounted) {
                setLoading(false);
              }
            }
          },
          (error) => {
            console.error('Geolocation error:', error);
            if (mounted) {
              setLoading(false);
            }
          }
        );
      } else {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchWeather();
  }, [mounted]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-8 h-8 border-2 border-white/50 border-t-white rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <WeatherBackground condition={weather?.condition || 'clear'} />
      
      <div className="relative z-10">
        <WeatherWidget weather={weather} loading={loading} />
        
        <PortfolioHero />
        <PortfolioAbout />
        <PortfolioSkills />
        <PortfolioProjects />
        <PortfolioContact />
      </div>
    </div>
  );
}
