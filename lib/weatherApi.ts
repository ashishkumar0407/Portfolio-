
// For demo purposes, we'll use mock data when API key is not available
export const WEATHER_API_KEY = 'ba7032e8109f48e286484804250208';
export const WEATHER_API_URL = 'https://www.weatherapi.com/';

export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

// Mock data for demonstration
const mockWeatherData: { [key: string]: WeatherData } = {
  'london': {
    location: 'London, GB',
    temperature: 18,
    condition: 'Clouds',
    description: 'partly cloudy',
    humidity: 65,
    windSpeed: 3.2,
    icon: '03d'
  },
  'new york': {
    location: 'New York, US',
    temperature: 22,
    condition: 'Clear',
    description: 'clear sky',
    humidity: 45,
    windSpeed: 2.1,
    icon: '01d'
  },
  'tokyo': {
    location: 'Tokyo, JP',
    temperature: 24,
    condition: 'Rain',
    description: 'light rain',
    humidity: 80,
    windSpeed: 1.5,
    icon: '10d'
  },
  'paris': {
    location: 'Paris, FR',
    temperature: 16,
    condition: 'Snow',
    description: 'light snow',
    humidity: 88,
    windSpeed: 2.8,
    icon: '13d'
  }
};

const isValidApiKey = (key: string): boolean => {
  return Boolean(key && key !== 'ba7032e8109f48e286484804250208' && key.length > 10);
};

export const getWeatherByCity = async (city: string): Promise<WeatherData> => {
  // If API key is not set, use mock data
  if (!isValidApiKey(WEATHER_API_KEY)) {
    const mockKey = city.toLowerCase();
    if (mockWeatherData[mockKey]) {
      return mockWeatherData[mockKey];
    }
    // Return default mock data for unknown cities
    return {
      location: `${city}, Demo`,
      temperature: 20,
      condition: 'Clear',
      description: 'clear sky',
      humidity: 60,
      windSpeed: 2.5,
      icon: '01d'
    };
  }

  try {
    const response = await fetch(
      `${WEATHER_API_URL}/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Weather data not found');
    }
    
    const data = await response.json();
    
    return {
      location: `${data.name}, ${data.sys.country}`,
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      icon: data.weather[0].icon
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};

export const getWeatherByLocation = async (lat: number, lon: number): Promise<WeatherData> => {
  // If API key is not set, use mock data
  if (!isValidApiKey(WEATHER_API_KEY)) {
    return {
      location: 'Current Location',
      temperature: 19,
      condition: 'Clouds',
      description: 'scattered clouds',
      humidity: 70,
      windSpeed: 2.0,
      icon: '03d'
    };
  }

  try {
    const response = await fetch(
      `${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Weather data not found');
    }
    
    const data = await response.json();
    
    return {
      location: `${data.name}, ${data.sys.country}`,
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      icon: data.weather[0].icon
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};
