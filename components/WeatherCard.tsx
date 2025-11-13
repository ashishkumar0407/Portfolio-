
'use client';

import React from 'react';
import { WeatherData } from '../lib/weatherApi';

interface WeatherCardProps {
  weather: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'clear':
        return 'ri-sun-fill';
      case 'clouds':
        return 'ri-cloud-fill';
      case 'rain':
        return 'ri-rainy-fill';
      case 'thunderstorm':
        return 'ri-thunderstorms-fill';
      case 'snow':
        return 'ri-snowy-fill';
      case 'mist':
      case 'fog':
        return 'ri-mist-fill';
      default:
        return 'ri-sun-fill';
    }
  };

  const getTemperatureColor = (temp: number) => {
    if (temp <= 0) return 'text-blue-300';
    if (temp <= 10) return 'text-blue-200';
    if (temp <= 20) return 'text-green-300';
    if (temp <= 30) return 'text-yellow-300';
    return 'text-red-300';
  };

  return (
    <div className="relative z-10 w-full max-w-md">
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-2xl">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-semibold text-white mb-2">{weather.location}</h2>
          <p className="text-white/80 capitalize">{weather.description}</p>
        </div>

        <div className="flex items-center justify-center mb-8">
          <div className="w-24 h-24 flex items-center justify-center mr-6">
            <i className={`${getWeatherIcon(weather.condition)} text-6xl text-white`} />
          </div>
          <div className="text-center">
            <div className={`text-6xl font-light ${getTemperatureColor(weather.temperature)}`}>
              {weather.temperature}°
            </div>
            <div className="text-white/60 text-lg">Celsius</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="w-8 h-8 flex items-center justify-center mx-auto mb-2">
              <i className="ri-drop-line text-2xl text-blue-300" />
            </div>
            <div className="text-white/60 text-sm">Humidity</div>
            <div className="text-white text-xl font-semibold">{weather.humidity}%</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="w-8 h-8 flex items-center justify-center mx-auto mb-2">
              <i className="ri-windy-line text-2xl text-green-300" />
            </div>
            <div className="text-white/60 text-sm">Wind Speed</div>
            <div className="text-white text-xl font-semibold">{weather.windSpeed} m/s</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
