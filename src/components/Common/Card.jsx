import React from 'react';

const Card = ({
  children,
  variant = 'default',
  padding = 'medium',
  shadow = 'medium',
  rounded = 'medium',
  border = false,
  hover = false,
  className = '',
  ...props
}) => {
  // Base card classes - crypto dark theme
  const baseClasses = 'crypto-card text-white transition duration-300';

  // Variant classes - all dark crypto themed
  const variantClasses = {
    default: 'border border-gray-700/50',
    elevated: 'border-0 crypto-card-glow',
    outlined: 'border-2 border-cyan-500/30',
    filled: 'bg-gray-800/80 border border-gray-700/50',
    gradient: 'bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-cyan-500/20',
    dark: 'bg-gray-800/90 text-white border border-gray-700/50',
    success: 'bg-green-900/20 border border-green-500/30 text-green-100',
    warning: 'bg-yellow-900/20 border border-yellow-500/30 text-yellow-100',
    danger: 'bg-red-900/20 border border-red-500/30 text-red-100',
    info: 'bg-blue-900/20 border border-blue-500/30 text-blue-100'
  };

  // Padding classes
  const paddingClasses = {
    none: 'p-0',
    small: 'p-3',
    medium: 'p-4',
    large: 'p-6',
    xlarge: 'p-8'
  };

  // Shadow classes
  const shadowClasses = {
    none: 'shadow-none',
    small: 'shadow-sm',
    medium: 'shadow-md',
    large: 'shadow-lg',
    xlarge: 'shadow-xl'
  };

  // Rounded classes
  const roundedClasses = {
    none: 'rounded-none',
    small: 'rounded-sm',
    medium: 'rounded-lg',
    large: 'rounded-xl',
    full: 'rounded-full'
  };

  // Hover classes
  const hoverClasses = hover ? 'hover:shadow-lg hover:-translate-y-1 cursor-pointer' : '';

  // Border classes
  const borderClasses = border ? 'border' : '';

  // Combine all classes
  const cardClasses = `
    ${baseClasses}
    ${variantClasses[variant] || variantClasses.default}
    ${paddingClasses[padding] || paddingClasses.medium}
    ${shadowClasses[shadow] || shadowClasses.medium}
    ${roundedClasses[rounded] || roundedClasses.medium}
    ${hoverClasses}
    ${borderClasses}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

// Card Header component
export const CardHeader = ({ 
  children, 
  className = '',
  divider = true,
  ...props 
}) => {
  const dividerClasses = divider ? 'border-b border-gray-200 pb-4 mb-4' : '';
  
  return (
    <div 
      className={`${dividerClasses} ${className}`.trim()} 
      {...props}
    >
      {children}
    </div>
  );
};

// Card Body component
export const CardBody = ({ 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
};

// Card Footer component
export const CardFooter = ({ 
  children, 
  className = '',
  divider = true,
  ...props 
}) => {
  const dividerClasses = divider ? 'border-t border-gray-200 pt-4 mt-4' : '';
  
  return (
    <div 
      className={`${dividerClasses} ${className}`.trim()} 
      {...props}
    >
      {children}
    </div>
  );
};

// Card Title component
export const CardTitle = ({ 
  children, 
  size = 'large',
  className = '',
  ...props 
}) => {
  const sizeClasses = {
    small: 'text-lg',
    medium: 'text-xl',
    large: 'text-2xl',
    xlarge: 'text-3xl'
  };

  return (
    <h3 
      className={`font-bold text-white ${sizeClasses[size]} ${className}`.trim()} 
      {...props}
    >
      {children}
    </h3>
  );
};

// Card Subtitle component
export const CardSubtitle = ({ 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <p 
      className={`text-gray-300 mt-1 ${className}`.trim()} 
      {...props}
    >
      {children}
    </p>
  );
};

// Card Image component
export const CardImage = ({ 
  src, 
  alt, 
  height = 'auto',
  objectFit = 'cover',
  className = '',
  ...props 
}) => {
  const heightClasses = {
    auto: 'h-auto',
    small: 'h-32',
    medium: 'h-48',
    large: 'h-64',
    xlarge: 'h-80'
  };

  const objectFitClasses = {
    cover: 'object-cover',
    contain: 'object-contain',
    fill: 'object-fill',
    none: 'object-none',
    scaleDown: 'object-scale-down'
  };

  return (
    <img
      src={src}
      alt={alt}
      className={`w-full ${heightClasses[height]} ${objectFitClasses[objectFit]} ${className}`.trim()}
      {...props}
    />
  );
};

// Stats Card component
export const StatsCard = ({ 
  title, 
  value, 
  icon, 
  trend, 
  trendValue,
  color = 'blue',
  className = '',
  ...props 
}) => {
  const colorClasses = {
    blue: 'text-blue-600 bg-blue-50',
    green: 'text-green-600 bg-green-50',
    red: 'text-red-600 bg-red-50',
    yellow: 'text-yellow-600 bg-yellow-50',
    purple: 'text-purple-600 bg-purple-50',
    gray: 'text-gray-600 bg-gray-50'
  };

  const trendClasses = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-gray-600'
  };

  return (
    <Card className={`${className}`} hover {...props}>
      <div className="flex items-center">
        <div className={`p-3 rounded-full ${colorClasses[color]}`}>
          <div className="text-2xl">{icon}</div>
        </div>
        <div className="ml-4 flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <div className="flex items-center">
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {trend && trendValue && (
              <div className={`ml-2 flex items-center text-sm ${trendClasses[trend]}`}>
                <span>{trend === 'up' ? '↗️' : trend === 'down' ? '↘️' : '➡️'}</span>
                <span className="ml-1">{trendValue}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

// Feature Card component
export const FeatureCard = ({ 
  icon, 
  title, 
  description, 
  action,
  className = '',
  ...props 
}) => {
  return (
    <Card className={`text-center ${className}`} hover {...props}>
      <div className="text-4xl mb-4">{icon}</div>
      <CardTitle size="medium" className="mb-2">{title}</CardTitle>
      <p className="text-gray-600 mb-4">{description}</p>
      {action && <div>{action}</div>}
    </Card>
  );
};

// Product Card component
export const ProductCard = ({ 
  image, 
  title, 
  price, 
  originalPrice,
  rating,
  reviews,
  badge,
  onAddToCart,
  onViewDetails,
  className = '',
  ...props 
}) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">☆</span>);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<span key={i} className="text-gray-300">★</span>);
    }
    return stars;
  };

  return (
    <Card className={`overflow-hidden ${className}`} hover {...props}>
      <div className="relative">
        <div className="text-6xl text-center py-8 bg-gray-50">{image}</div>
        {badge && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            {badge}
          </div>
        )}
      </div>
      
      <CardBody>
        <CardTitle size="medium" className="mb-2 line-clamp-2">{title}</CardTitle>
        
        {rating && (
          <div className="flex items-center mb-2">
            <div className="flex">{renderStars(rating)}</div>
            <span className="ml-2 text-sm text-gray-600">({reviews})</span>
          </div>
        )}
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-green-600">${price}</span>
            {originalPrice && originalPrice > price && (
              <span className="text-sm text-gray-500 line-through">${originalPrice}</span>
            )}
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={onAddToCart}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300 text-sm font-semibold"
          >
            Add to Cart
          </button>
          <button
            onClick={onViewDetails}
            className="bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition duration-300 text-sm font-semibold"
          >
            View
          </button>
        </div>
      </CardBody>
    </Card>
  );
};

// Testimonial Card component
export const TestimonialCard = ({ 
  quote, 
  author, 
  role, 
  avatar, 
  rating,
  className = '',
  ...props 
}) => {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < rating; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }
    return stars;
  };

  return (
    <Card className={`${className}`} {...props}>
      <div className="mb-4">
        <div className="flex mb-2">{renderStars(rating)}</div>
        <p className="text-gray-600 italic">"{quote}"</p>
      </div>
      <div className="flex items-center">
        <div className="text-3xl mr-3">{avatar}</div>
        <div>
          <p className="font-semibold text-gray-900">{author}</p>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>
    </Card>
  );
};

// Notification Card component
export const NotificationCard = ({ 
  type = 'info', 
  title, 
  message, 
  onClose,
  className = '',
  ...props 
}) => {
  const typeClasses = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    error: 'bg-red-50 border-red-200 text-red-800'
  };

  const icons = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    error: '❌'
  };

  return (
    <Card 
      variant="outlined" 
      className={`${typeClasses[type]} ${className}`.trim()} 
      {...props}
    >
      <div className="flex items-start">
        <div className="text-xl mr-3">{icons[type]}</div>
        <div className="flex-1">
          {title && <h4 className="font-semibold mb-1">{title}</h4>}
          <p className="text-sm">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-3 text-lg hover:opacity-70 transition duration-300"
          >
            ✕
          </button>
        )}
      </div>
    </Card>
  );
};

export default Card;