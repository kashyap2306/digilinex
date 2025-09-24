import React from 'react';
import { motion } from 'framer-motion';

const ChartComponent = ({ title, data, type = 'line', color = 'cyan' }) => {
  // Generate mock chart data for demonstration
  const generateChartData = () => {
    const points = 12;
    const values = [];
    for (let i = 0; i < points; i++) {
      values.push(Math.random() * 100 + 20);
    }
    return values;
  };

  const chartData = data || generateChartData();
  const maxValue = Math.max(...chartData);
  const minValue = Math.min(...chartData);

  // Color schemes for different chart types
  const colorSchemes = {
    cyan: {
      gradient: 'from-cyan-500 to-blue-500',
      line: '#06b6d4',
      fill: 'rgba(6, 182, 212, 0.1)',
      glow: 'shadow-cyan-500/20'
    },
    purple: {
      gradient: 'from-purple-500 to-pink-500',
      line: '#a855f7',
      fill: 'rgba(168, 85, 247, 0.1)',
      glow: 'shadow-purple-500/20'
    },
    green: {
      gradient: 'from-green-500 to-emerald-500',
      line: '#10b981',
      fill: 'rgba(16, 185, 129, 0.1)',
      glow: 'shadow-green-500/20'
    }
  };

  const scheme = colorSchemes[color] || colorSchemes.cyan;

  // Generate SVG path for line chart
  const generatePath = () => {
    const width = 300;
    const height = 120;
    const padding = 20;
    
    let path = '';
    chartData.forEach((value, index) => {
      const x = padding + (index * (width - 2 * padding)) / (chartData.length - 1);
      const y = height - padding - ((value - minValue) / (maxValue - minValue)) * (height - 2 * padding);
      
      if (index === 0) {
        path += `M ${x} ${y}`;
      } else {
        path += ` L ${x} ${y}`;
      }
    });
    
    return path;
  };

  // Generate area path for filled chart
  const generateAreaPath = () => {
    const width = 300;
    const height = 120;
    const padding = 20;
    
    let path = `M ${padding} ${height - padding}`;
    
    chartData.forEach((value, index) => {
      const x = padding + (index * (width - 2 * padding)) / (chartData.length - 1);
      const y = height - padding - ((value - minValue) / (maxValue - minValue)) * (height - 2 * padding);
      path += ` L ${x} ${y}`;
    });
    
    path += ` L ${padding + (width - 2 * padding)} ${height - padding} Z`;
    return path;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 border border-gray-700 hover:border-${color}-500/40 transition-all duration-300 ${scheme.glow} hover:shadow-lg`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${scheme.gradient}`}></div>
          <span className="text-sm text-gray-400">Live</span>
        </div>
      </div>

      {/* Chart Container */}
      <div className="relative">
        <svg
          width="100%"
          height="120"
          viewBox="0 0 300 120"
          className="overflow-visible"
        >
          {/* Grid lines */}
          <defs>
            <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={scheme.line} stopOpacity="0.3" />
              <stop offset="100%" stopColor={scheme.line} stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Grid */}
          {[...Array(5)].map((_, i) => (
            <line
              key={i}
              x1="20"
              y1={20 + (i * 20)}
              x2="280"
              y2={20 + (i * 20)}
              stroke="rgba(75, 85, 99, 0.3)"
              strokeWidth="1"
            />
          ))}
          
          {/* Area fill */}
          {type === 'area' && (
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              d={generateAreaPath()}
              fill={`url(#gradient-${color})`}
            />
          )}
          
          {/* Line */}
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            d={generatePath()}
            fill="none"
            stroke={scheme.line}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Data points */}
          {chartData.map((value, index) => {
            const x = 20 + (index * 260) / (chartData.length - 1);
            const y = 100 - ((value - minValue) / (maxValue - minValue)) * 80;
            
            return (
              <motion.circle
                key={index}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                cx={x}
                cy={y}
                r="3"
                fill={scheme.line}
                className="hover:r-4 transition-all duration-200 cursor-pointer"
              >
                <title>{`Value: ${value.toFixed(1)}`}</title>
              </motion.circle>
            );
          })}
        </svg>
        
        {/* Hover overlay for interactivity */}
        <div className="absolute inset-0 bg-transparent hover:bg-gray-800/10 rounded-lg transition-colors duration-200"></div>
      </div>

      {/* Stats */}
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700">
        <div className="text-center">
          <div className={`text-lg font-bold text-${color}-400`}>
            {maxValue.toFixed(1)}
          </div>
          <div className="text-xs text-gray-400">Peak</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-gray-300">
            {(chartData.reduce((a, b) => a + b, 0) / chartData.length).toFixed(1)}
          </div>
          <div className="text-xs text-gray-400">Average</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-gray-400">
            {minValue.toFixed(1)}
          </div>
          <div className="text-xs text-gray-400">Low</div>
        </div>
      </div>
    </motion.div>
  );
};

export default ChartComponent;