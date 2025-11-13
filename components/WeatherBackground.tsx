
'use client';

import React, { useState, useEffect } from 'react';

interface WeatherBackgroundProps {
  condition: string;
}

const WeatherBackground: React.FC<WeatherBackgroundProps> = ({ condition }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getBackgroundClass = () => {
    switch (condition.toLowerCase()) {
      case 'clear':
        return 'bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500';
      case 'clouds':
        return 'bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800';
      case 'rain':
        return 'bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900';
      case 'thunderstorm':
        return 'bg-gradient-to-br from-gray-900 via-black to-purple-900';
      case 'snow':
        return 'bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400';
      case 'mist':
      case 'fog':
        return 'bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600';
      default:
        return 'bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500';
    }
  };

  // Generate deterministic positions based on index
  const generateDeterministicValue = (index: number, seed: number = 1) => {
    const x = Math.sin(index * seed) * 10000;
    return x - Math.floor(x);
  };

  const renderAnimation = () => {
    if (!isClient) return null;

    switch (condition.toLowerCase()) {
      case 'rain':
        return (
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 150 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-px h-6 bg-blue-200 opacity-70"
                style={{
                  left: `${generateDeterministicValue(i, 1.2) * 100}%`,
                  animationDelay: `${generateDeterministicValue(i, 2.5) * 2}s`,
                  animationDuration: `${0.5 + generateDeterministicValue(i, 3.7) * 1}s`,
                  animation: `rain ${0.5 + generateDeterministicValue(i, 3.7) * 1}s linear infinite`
                }}
              />
            ))}
          </div>
        );
      case 'snow':
        return (
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 80 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full opacity-80"
                style={{
                  left: `${generateDeterministicValue(i, 1.8) * 100}%`,
                  animationDelay: `${generateDeterministicValue(i, 2.3) * 5}s`,
                  animationDuration: `${3 + generateDeterministicValue(i, 4.1) * 4}s`,
                  animation: `snow ${3 + generateDeterministicValue(i, 4.1) * 4}s linear infinite`
                }}
              />
            ))}
          </div>
        );
      case 'clear':
        return (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 right-20 w-40 h-40 bg-yellow-300 rounded-full opacity-30 animate-pulse" />
            <div className="absolute top-24 right-24 w-32 h-32 bg-yellow-400 rounded-full opacity-40 animate-pulse" />
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-20 bg-yellow-300 opacity-20"
                style={{
                  left: `${20 + generateDeterministicValue(i, 1.5) * 60}%`,
                  top: `${10 + generateDeterministicValue(i, 2.2) * 30}%`,
                  transform: `rotate(${generateDeterministicValue(i, 3.6) * 360}deg)`,
                  animationDelay: `${generateDeterministicValue(i, 4.4) * 3}s`,
                  animation: `sunRay 4s ease-in-out infinite`
                }}
              />
            ))}
          </div>
        );
      case 'clouds':
        return (
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="absolute bg-white rounded-full opacity-15"
                style={{
                  left: `${generateDeterministicValue(i, 1.7) * 100}%`,
                  top: `${generateDeterministicValue(i, 2.9) * 60}%`,
                  width: `${80 + generateDeterministicValue(i, 3.3) * 60}px`,
                  height: `${40 + generateDeterministicValue(i, 4.7) * 30}px`,
                  animationDelay: `${generateDeterministicValue(i, 5.1) * 6}s`,
                  animationDuration: `${8 + generateDeterministicValue(i, 6.2) * 4}s`,
                  animation: `clouds ${8 + generateDeterministicValue(i, 6.2) * 4}s linear infinite`
                }}
              />
            ))}
          </div>
        );
      case 'thunderstorm':
        return (
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 bg-yellow-300 opacity-80"
                style={{
                  left: `${generateDeterministicValue(i, 1.9) * 100}%`,
                  top: `${generateDeterministicValue(i, 2.7) * 40}%`,
                  height: `${60 + generateDeterministicValue(i, 3.8) * 100}px`,
                  animationDelay: `${generateDeterministicValue(i, 4.6) * 4}s`,
                  animationDuration: `${0.1 + generateDeterministicValue(i, 5.3) * 0.2}s`,
                  animation: `lightning ${2 + generateDeterministicValue(i, 6.1) * 3}s ease-in-out infinite`
                }}
              />
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div className={`fixed inset-0 transition-all duration-1000 ${getBackgroundClass()}`} suppressHydrationWarning={true}>
        {renderAnimation()}
      </div>
      
      <style jsx>{`
        @keyframes rain {
          0% { transform: translateY(-100vh); }
          100% { transform: translateY(100vh); }
        }
        
        @keyframes snow {
          0% { transform: translateY(-100vh) rotate(0deg); }
          100% { transform: translateY(100vh) rotate(360deg); }
        }
        
        @keyframes sunRay {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.1); }
        }
        
        @keyframes clouds {
          0% { transform: translateX(-100px); }
          100% { transform: translateX(calc(100vw + 100px)); }
        }
        
        @keyframes lightning {
          0%, 90%, 100% { opacity: 0; }
          5%, 85% { opacity: 1; }
        }
      `}</style>
    </>
  );
};

export default WeatherBackground;
