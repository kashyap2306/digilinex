import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mock weather data for demonstration
  const mockWeatherData = {
    location: 'New York, NY',
    temperature: 22,
    condition: 'Partly Cloudy',
    humidity: 65,
    windSpeed: 12,
    icon: '⛅',
    forecast: [
      { day: 'Today', high: 24, low: 18, icon: '⛅' },
      { day: 'Tomorrow', high: 26, low: 20, icon: '☀️' },
      { day: 'Wed', high: 23, low: 17, icon: '🌧️' },
      { day: 'Thu', high: 25, low: 19, icon: '☀️' }
    ]
  };

  useEffect(() => {
    // Simulate API call
    const fetchWeather = async () => {
      try {
        setLoading(true);
        // In a real app, you would call a weather API here
        await new Promise(resolve => setTimeout(resolve, 1000));
        setWeather(mockWeatherData);
      } catch (err) {
        setError('Failed to fetch weather data');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 h-full"
      >
        <div className="animate-pulse">
          <div className="h-4 bg-gray-700 rounded w-1/2 mb-4"></div>
          <div className="h-8 bg-gray-700 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-700 rounded w-1/3"></div>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900/50 backdrop-blur-sm border border-red-500/30 rounded-xl p-6 h-full"
      >
        <div className="text-center text-red-400">
          <div className="text-2xl mb-2">⚠️</div>
          <p className="text-sm">{error}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 h-full hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Weather</h3>
        <div className="text-2xl">{weather.icon}</div>
      </div>

      {/* Current Weather */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="text-3xl font-bold text-white">{weather.temperature}°C</div>
            <div className="text-sm text-gray-300">{weather.condition}</div>
            <div className="text-xs text-gray-400">{weather.location}</div>
          </div>
        </div>

        {/* Weather Details */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="text-center">
            <div className="text-xs text-gray-400">Humidity</div>
            <div className="text-sm font-semibold text-cyan-400">{weather.humidity}%</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-400">Wind</div>
            <div className="text-sm font-semibold text-cyan-400">{weather.windSpeed} km/h</div>
          </div>
        </div>
      </div>

      {/* Forecast */}
      <div>
        <div className="text-sm font-medium text-gray-300 mb-3">4-Day Forecast</div>
        <div className="grid grid-cols-4 gap-2">
          {weather.forecast.map((day, index) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center bg-gray-800/50 rounded-lg p-2"
            >
              <div className="text-xs text-gray-400 mb-1">{day.day}</div>
              <div className="text-lg mb-1">{day.icon}</div>
              <div className="text-xs text-white">
                <span className="font-semibold">{day.high}°</span>
                <span className="text-gray-400 ml-1">{day.low}°</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherWidget;