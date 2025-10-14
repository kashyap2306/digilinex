// Status utility functions for consistent color mapping across the application

export const getStatusConfig = (status, type = 'order') => {
  const statusConfigs = {
    order: {
      pending: { 
        color: 'bg-warning/10 text-warning border-warning/20', 
        darkColor: 'dark:bg-warning/20 dark:text-warning dark:border-warning/30',
        icon: '⏳' 
      },
      processing: { 
        color: 'bg-info/10 text-info border-info/20', 
        darkColor: 'dark:bg-info/20 dark:text-info dark:border-info/30',
        icon: '⚙️' 
      },
      shipped: { 
        color: 'bg-purple-100 text-purple-800 border-purple-200', 
        darkColor: 'dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700',
        icon: '🚚' 
      },
      completed: { 
        color: 'bg-success/10 text-success border-success/20', 
        darkColor: 'dark:bg-success/20 dark:text-success dark:border-success/30',
        icon: '✅' 
      },
      cancelled: { 
        color: 'bg-error/10 text-error border-error/20', 
        darkColor: 'dark:bg-error/20 dark:text-error dark:border-error/30',
        icon: '❌' 
      }
    },
    payment: {
      paid: { 
        color: 'bg-success/10 text-success border-success/20', 
        darkColor: 'dark:bg-success/20 dark:text-success dark:border-success/30',
        icon: '💳' 
      },
      pending: { 
        color: 'bg-warning/10 text-warning border-warning/20', 
        darkColor: 'dark:bg-warning/20 dark:text-warning dark:border-warning/30',
        icon: '⏳' 
      },
      refunded: { 
        color: 'bg-error/10 text-error border-error/20', 
        darkColor: 'dark:bg-error/20 dark:text-error dark:border-error/30',
        icon: '💸' 
      }
    },
    ticket: {
      open: { 
        color: 'bg-info/10 text-info border-info/20', 
        darkColor: 'dark:bg-info/20 dark:text-info dark:border-info/30',
        icon: '🎫' 
      },
      in_progress: { 
        color: 'bg-warning/10 text-warning border-warning/20', 
        darkColor: 'dark:bg-warning/20 dark:text-warning dark:border-warning/30',
        icon: '⚙️' 
      },
      pending: { 
        color: 'bg-orange-100 text-orange-800 border-orange-200', 
        darkColor: 'dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-700',
        icon: '⏳' 
      },
      resolved: { 
        color: 'bg-success/10 text-success border-success/20', 
        darkColor: 'dark:bg-success/20 dark:text-success dark:border-success/30',
        icon: '✅' 
      },
      closed: { 
        color: 'bg-gray-100 text-gray-800 border-gray-200', 
        darkColor: 'dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600',
        icon: '🔒' 
      }
    },
    priority: {
      low: { 
        color: 'bg-success/10 text-success border-success/20', 
        darkColor: 'dark:bg-success/20 dark:text-success dark:border-success/30',
        icon: '🟢' 
      },
      medium: { 
        color: 'bg-warning/10 text-warning border-warning/20', 
        darkColor: 'dark:bg-warning/20 dark:text-warning dark:border-warning/30',
        icon: '🟡' 
      },
      high: { 
        color: 'bg-error/10 text-error border-error/20', 
        darkColor: 'dark:bg-error/20 dark:text-error dark:border-error/30',
        icon: '🔴' 
      }
    },
    user: {
      active: { 
        color: 'bg-success/10 text-success border-success/20', 
        darkColor: 'dark:bg-success/20 dark:text-success dark:border-success/30',
        icon: '✅' 
      },
      inactive: { 
        color: 'bg-gray-100 text-gray-800 border-gray-200', 
        darkColor: 'dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600',
        icon: '⏸️' 
      },
      suspended: { 
        color: 'bg-error/10 text-error border-error/20', 
        darkColor: 'dark:bg-error/20 dark:text-error dark:border-error/30',
        icon: '🚫' 
      }
    }
  };

  const config = statusConfigs[type]?.[status?.toLowerCase()] || statusConfigs[type]?.pending || statusConfigs.order.pending;
  
  return {
    ...config,
    fullColor: `${config.color} ${config.darkColor}`,
    bgGlow: type === 'ticket' ? getBgGlow(status) : ''
  };
};

export const getBgGlow = (status) => {
  const glowMap = {
    open: 'bg-info/5',
    in_progress: 'bg-warning/5',
    pending: 'bg-orange-500/5',
    resolved: 'bg-success/5',
    closed: 'bg-gray-500/5'
  };
  
  return glowMap[status?.toLowerCase()] || 'bg-gray-500/5';
};

export const getPriorityConfig = (priority) => {
  return getStatusConfig(priority, 'priority');
};

export const getUserStatusConfig = (status) => {
  return getStatusConfig(status, 'user');
};

// Utility for getting theme-based button colors
export const getButtonVariant = (variant = 'primary') => {
  const variants = {
    primary: 'bg-primary hover:bg-primary/90 text-white border-primary focus:ring-primary/50',
    secondary: 'bg-secondary hover:bg-secondary/90 text-white border-secondary focus:ring-secondary/50',
    success: 'bg-success hover:bg-success/90 text-white border-success focus:ring-success/50',
    warning: 'bg-warning hover:bg-warning/90 text-white border-warning focus:ring-warning/50',
    error: 'bg-error hover:bg-error/90 text-white border-error focus:ring-error/50',
    danger: 'bg-error hover:bg-error/90 text-white border-error focus:ring-error/50', // alias for error
    info: 'bg-info hover:bg-info/90 text-white border-info focus:ring-info/50',
    outline: 'bg-transparent hover:bg-primary/10 text-primary border-2 border-primary focus:ring-primary/50',
    ghost: 'bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 border-transparent focus:ring-gray-500/50',
    link: 'bg-transparent hover:bg-transparent text-primary hover:text-primary/80 underline border-transparent focus:ring-primary/50 p-0',
    gradient: 'bg-gradient-to-r from-primary to-secondary text-white hover:from-primary/90 hover:to-secondary/90 border-transparent focus:ring-primary/50'
  };
  
  return variants[variant] || variants.primary;
};

export const getTicketStatusOptions = () => {
  const ticketStatuses = getStatusConfig(null, 'ticket'); // Pass null for status to get all ticket configs
  return Object.keys(ticketStatuses).map(key => ({
    value: key,
    label: key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ')
  }));
};

// Utility for consistent stat card colors
export const getStatCardConfig = (type) => {
  const configs = {
    total: {
      bg: 'bg-info/5',
      icon: 'text-info',
      iconBg: 'bg-info/20'
    },
    completed: {
      bg: 'bg-success/5',
      icon: 'text-success',
      iconBg: 'bg-success/20'
    },
    pending: {
      bg: 'bg-warning/5',
      icon: 'text-warning',
      iconBg: 'bg-warning/20'
    },
    cancelled: {
      bg: 'bg-error/5',
      icon: 'text-error',
      iconBg: 'bg-error/20'
    },
    income: {
      bg: 'bg-success/5',
      icon: 'text-success',
      iconBg: 'bg-success/20'
    },
    expense: {
      bg: 'bg-error/5',
      icon: 'text-error',
      iconBg: 'bg-error/20'
    }
  };
  
  return configs[type] || configs.total;
};