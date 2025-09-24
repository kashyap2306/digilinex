import React from 'react';
import { getButtonVariant } from '../../utils/statusUtils';

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon = null,
  iconPosition = 'left',
  onClick,
  type = 'button',
  className = '',
  ...props
}) => {
  // Base button classes
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  // Get theme-based variant classes
  const variantClasses = getButtonVariant(variant);

  // Size classes
  const sizeClasses = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2 text-sm',
    large: 'px-6 py-3 text-base',
    xlarge: 'px-8 py-4 text-lg'
  };

  // Width classes
  const widthClasses = fullWidth ? 'w-full' : '';

  // Loading state classes
  const loadingClasses = loading ? 'cursor-wait' : '';

  // Combine all classes
  const buttonClasses = `
    ${baseClasses}
    ${variantClasses}
    ${sizeClasses[size]}
    ${widthClasses}
    ${loadingClasses}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  // Handle click
  const handleClick = (e) => {
    if (disabled || loading) {
      e.preventDefault();
      return;
    }
    if (onClick) {
      onClick(e);
    }
  };

  // Render icon
  const renderIcon = (position) => {
    if (!icon || loading) return null;
    
    const iconClasses = position === 'left' 
      ? (children ? 'mr-2' : '') 
      : (children ? 'ml-2' : '');
    
    if (typeof icon === 'string') {
      return <span className={iconClasses}>{icon}</span>;
    }
    
    return <span className={iconClasses}>{icon}</span>;
  };

  // Loading spinner
  const LoadingSpinner = () => (
    <svg 
      className={`animate-spin h-4 w-4 ${children ? 'mr-2' : ''}`} 
      fill="none" 
      viewBox="0 0 24 24"
    >
      <circle 
        className="opacity-25" 
        cx="12" 
        cy="12" 
        r="10" 
        stroke="currentColor" 
        strokeWidth="4"
      />
      <path 
        className="opacity-75" 
        fill="currentColor" 
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={disabled || loading}
      onClick={handleClick}
      {...props}
    >
      {loading && <LoadingSpinner />}
      {!loading && iconPosition === 'left' && renderIcon('left')}
      {children}
      {!loading && iconPosition === 'right' && renderIcon('right')}
    </button>
  );
};

// Predefined button components for common use cases
export const PrimaryButton = (props) => <Button variant="primary" {...props} />;
export const SecondaryButton = (props) => <Button variant="secondary" {...props} />;
export const SuccessButton = (props) => <Button variant="success" {...props} />;
export const DangerButton = (props) => <Button variant="danger" {...props} />;
export const WarningButton = (props) => <Button variant="warning" {...props} />;
export const InfoButton = (props) => <Button variant="info" {...props} />;
export const OutlineButton = (props) => <Button variant="outline" {...props} />;
export const GhostButton = (props) => <Button variant="ghost" {...props} />;
export const LinkButton = (props) => <Button variant="link" {...props} />;
export const GradientButton = (props) => <Button variant="gradient" {...props} />;

// Button group component
export const ButtonGroup = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`inline-flex rounded-lg shadow-sm ${className}`} 
      role="group" 
      {...props}
    >
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;
        
        const isFirst = index === 0;
        const isLast = index === React.Children.count(children) - 1;
        
        let roundedClasses = '';
        if (isFirst && isLast) {
          roundedClasses = 'rounded-lg';
        } else if (isFirst) {
          roundedClasses = 'rounded-l-lg rounded-r-none';
        } else if (isLast) {
          roundedClasses = 'rounded-r-lg rounded-l-none';
        } else {
          roundedClasses = 'rounded-none';
        }
        
        return React.cloneElement(child, {
          className: `${child.props.className || ''} ${roundedClasses} -ml-px first:ml-0`.trim()
        });
      })}
    </div>
  );
};

// Icon button component
export const IconButton = ({ 
  icon, 
  size = 'medium', 
  variant = 'ghost',
  className = '',
  ...props 
}) => {
  const sizeClasses = {
    small: 'p-1.5',
    medium: 'p-2',
    large: 'p-3',
    xlarge: 'p-4'
  };

  return (
    <Button
      variant={variant}
      className={`${sizeClasses[size]} ${className}`.trim()}
      {...props}
    >
      {typeof icon === 'string' ? <span>{icon}</span> : icon}
    </Button>
  );
};

// Floating Action Button
export const FloatingActionButton = ({ 
  icon, 
  className = '',
  ...props 
}) => {
  return (
    <Button
      variant="primary"
      className={`fixed bottom-6 right-6 rounded-full p-4 shadow-lg hover:shadow-xl z-50 ${className}`.trim()}
      {...props}
    >
      {typeof icon === 'string' ? <span className="text-xl">{icon}</span> : icon}
    </Button>
  );
};

// Social media buttons
export const SocialButton = ({ 
  platform, 
  icon, 
  className = '',
  ...props 
}) => {
  const platformColors = {
    facebook: 'bg-blue-600 hover:bg-blue-700',
    twitter: 'bg-sky-500 hover:bg-sky-600',
    linkedin: 'bg-blue-700 hover:bg-blue-800',
    instagram: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
    youtube: 'bg-red-600 hover:bg-red-700',
    github: 'bg-gray-800 hover:bg-gray-900',
    discord: 'bg-indigo-600 hover:bg-indigo-700'
  };

  return (
    <Button
      variant="primary"
      className={`${platformColors[platform] || platformColors.facebook} ${className}`.trim()}
      icon={icon}
      {...props}
    />
  );
};

export default Button;