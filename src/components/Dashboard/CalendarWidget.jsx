import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CalendarWidget = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('upcoming'); // 'upcoming' or 'calendar'

  // Mock events data
  const mockEvents = [
    {
      id: 1,
      title: 'Team Meeting',
      description: 'Weekly team sync and project updates',
      date: new Date(2024, 11, 20, 10, 0),
      duration: 60,
      type: 'meeting',
      priority: 'high',
      attendees: 5,
      location: 'Conference Room A',
      color: 'blue'
    },
    {
      id: 2,
      title: 'Product Launch',
      description: 'New feature release and announcement',
      date: new Date(2024, 11, 22, 14, 30),
      duration: 120,
      type: 'event',
      priority: 'high',
      attendees: 50,
      location: 'Main Auditorium',
      color: 'purple'
    },
    {
      id: 3,
      title: 'Client Call',
      description: 'Quarterly business review with key client',
      date: new Date(2024, 11, 21, 15, 0),
      duration: 45,
      type: 'call',
      priority: 'medium',
      attendees: 3,
      location: 'Virtual',
      color: 'green'
    },
    {
      id: 4,
      title: 'Code Review',
      description: 'Review pull requests and discuss architecture',
      date: new Date(2024, 11, 23, 11, 0),
      duration: 90,
      type: 'review',
      priority: 'medium',
      attendees: 4,
      location: 'Dev Room',
      color: 'orange'
    },
    {
      id: 5,
      title: 'Training Session',
      description: 'New technology training for development team',
      date: new Date(2024, 11, 25, 9, 0),
      duration: 180,
      type: 'training',
      priority: 'low',
      attendees: 12,
      location: 'Training Center',
      color: 'cyan'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchEvents = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 800));
        setEvents(mockEvents);
      } catch (error) {
        console.error('Failed to fetch events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getEventIcon = (type) => {
    const icons = {
      meeting: '👥',
      event: '🎉',
      call: '📞',
      review: '👀',
      training: '📚',
      default: '📅'
    };
    return icons[type] || icons.default;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-red-500/50 bg-red-500/10';
      case 'medium': return 'border-yellow-500/50 bg-yellow-500/10';
      case 'low': return 'border-green-500/50 bg-green-500/10';
      default: return 'border-gray-500/50 bg-gray-500/10';
    }
  };

  const getColorClass = (color) => {
    const colors = {
      blue: 'bg-blue-500',
      purple: 'bg-purple-500',
      green: 'bg-green-500',
      orange: 'bg-orange-500',
      cyan: 'bg-cyan-500',
      red: 'bg-red-500'
    };
    return colors[color] || colors.blue;
  };

  const upcomingEvents = events
    .filter(event => event.date >= new Date())
    .sort((a, b) => a.date - b.date)
    .slice(0, 5);

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const hasEvents = events.some(event => 
        event.date.toDateString() === date.toDateString()
      );
      days.push({ day, date, hasEvents });
    }

    return days;
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 h-full"
      >
        <div className="animate-pulse">
          <div className="h-4 bg-gray-700 rounded w-1/2 mb-4"></div>
          <div className="flex space-x-2 mb-4">
            <div className="h-8 bg-gray-700 rounded w-20"></div>
            <div className="h-8 bg-gray-700 rounded w-20"></div>
          </div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="mb-3 p-3 bg-gray-800/50 rounded-lg">
              <div className="h-3 bg-gray-700 rounded w-3/4 mb-2"></div>
              <div className="h-2 bg-gray-700 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.01 }}
      className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 h-full hover:shadow-lg hover:shadow-gray-500/10 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Calendar</h3>
        <div className="flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewMode('upcoming')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
              viewMode === 'upcoming'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
            }`}
          >
            Upcoming
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewMode('calendar')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
              viewMode === 'calendar'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
            }`}
          >
            Calendar
          </motion.button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'upcoming' ? (
          <motion.div
            key="upcoming"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-3"
          >
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md ${getPriorityColor(event.priority)}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-3 h-3 rounded-full mt-1 ${getColorClass(event.color)}`}></div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm">{getEventIcon(event.type)}</span>
                        <h4 className="text-sm font-semibold text-white">{event.title}</h4>
                      </div>
                      <p className="text-xs text-gray-400 mb-2">{event.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center space-x-3">
                          <span>📅 {formatDate(event.date)}</span>
                          <span>🕐 {formatTime(event.date)}</span>
                          <span>👥 {event.attendees}</span>
                        </div>
                        <span className="text-gray-400">{event.duration}min</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">📅</div>
                <p className="text-gray-400 text-sm">No upcoming events</p>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
                className="p-1 rounded-lg hover:bg-gray-700/50 text-gray-400 hover:text-white transition-colors"
              >
                ←
              </motion.button>
              <h4 className="text-sm font-semibold text-white">
                {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h4>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
                className="p-1 rounded-lg hover:bg-gray-700/50 text-gray-400 hover:text-white transition-colors"
              >
                →
              </motion.button>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                <div key={day} className="text-center text-xs text-gray-500 py-1">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {generateCalendarDays().map((dayData, index) => (
                <motion.div
                  key={index}
                  whileHover={dayData ? { scale: 1.1 } : {}}
                  className={`aspect-square flex items-center justify-center text-xs rounded-lg cursor-pointer transition-all duration-200 ${
                    dayData
                      ? dayData.hasEvents
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        : dayData.date.toDateString() === new Date().toDateString()
                        ? 'bg-gray-600/50 text-white border border-gray-500/50'
                        : 'text-gray-400 hover:bg-gray-700/30 hover:text-white'
                      : ''
                  }`}
                >
                  {dayData?.day}
                  {dayData?.hasEvents && (
                    <div className="absolute w-1 h-1 bg-blue-400 rounded-full mt-3"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-gray-700/50">
        <div className="text-xs text-gray-400 text-center">
          {events.length} total events this month
        </div>
      </div>
    </motion.div>
  );
};

export default CalendarWidget;