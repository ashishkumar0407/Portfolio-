
'use client';

import React from 'react';
import { WeatherData } from '../lib/weatherApi';

interface WeatherWidgetProps {
  weather: WeatherData | null;
  loading: boolean;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ weather, loading }) => {
  const getWeatherIcon = (condition: string) => {
    switch (condition?.toLowerCase()) {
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
    <div className="fixed top-6 right-6 z-50">
      <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30 shadow-2xl min-w-[200px]">
        {loading ? (
          <div className="flex items-center justify-center py-4">
            <div className="w-6 h-6 border-2 border-white/50 border-t-white rounded-full animate-spin" />
          </div>
        ) : weather ? (
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 flex items-center justify-center mr-2">
                <i className={`${getWeatherIcon(weather.condition)} text-2xl text-white`} />
              </div>
              <div className={`text-2xl font-bold ${getTemperatureColor(weather.temperature)}`}>
                {weather.temperature}°C
              </div>
            </div>
            <div className="text-white/80 text-sm font-medium mb-1">{weather.location}</div>
            <div className="text-white/60 text-xs capitalize">{weather.description}</div>
          </div>
        ) : (
          <div className="text-center text-white/60 text-sm py-2">
            Weather unavailable
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherWidget;
