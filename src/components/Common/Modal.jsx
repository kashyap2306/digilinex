import React, { useEffect, useRef } from 'react';

const Modal = ({
  isOpen = false,
  onClose,
  title,
  children,
  size = 'medium',
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  animation = 'fade',
  className = '',
  overlayClassName = '',
  ...props
}) => {
  const modalRef = useRef(null);

  // Size classes
  const sizeClasses = {
    small: 'max-w-md',
    medium: 'max-w-lg',
    large: 'max-w-2xl',
    xlarge: 'max-w-4xl',
    full: 'max-w-full mx-4'
  };

  // Animation classes
  const animationClasses = {
    fade: {
      enter: 'opacity-0',
      enterActive: 'opacity-100 transition-opacity duration-300',
      exit: 'opacity-100',
      exitActive: 'opacity-0 transition-opacity duration-300'
    },
    scale: {
      enter: 'opacity-0 scale-95',
      enterActive: 'opacity-100 scale-100 transition-all duration-300',
      exit: 'opacity-100 scale-100',
      exitActive: 'opacity-0 scale-95 transition-all duration-300'
    },
    slide: {
      enter: 'opacity-0 translate-y-4',
      enterActive: 'opacity-100 translate-y-0 transition-all duration-300',
      exit: 'opacity-100 translate-y-0',
      exitActive: 'opacity-0 translate-y-4 transition-all duration-300'
    }
  };

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (closeOnEscape && e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, closeOnEscape, onClose]);

  // Handle overlay click
  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  // Focus management
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${overlayClassName}`}
      onClick={handleOverlayClick}
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300" />
      
      {/* Modal */}
      <div
        ref={modalRef}
        className={`
          relative bg-white rounded-lg shadow-xl w-full
          ${sizeClasses[size]}
          ${animationClasses[animation].enterActive}
          ${className}
        `.trim().replace(/\s+/g, ' ')}
        tabIndex={-1}
        {...props}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            {title && (
              <h3 className="text-lg font-semibold text-gray-900">
                {title}
              </h3>
            )}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition duration-300 text-2xl"
                aria-label="Close modal"
              >
                ✕
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

// Modal Header component
export const ModalHeader = ({ 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <div 
      className={`px-6 py-4 border-b border-gray-200 ${className}`.trim()} 
      {...props}
    >
      {children}
    </div>
  );
};

// Modal Body component
export const ModalBody = ({ 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <div 
      className={`px-6 py-4 ${className}`.trim()} 
      {...props}
    >
      {children}
    </div>
  );
};

// Modal Footer component
export const ModalFooter = ({ 
  children, 
  className = '',
  ...props 
}) => {
  return (
    <div 
      className={`px-6 py-4 border-t border-gray-200 flex justify-end space-x-3 ${className}`.trim()} 
      {...props}
    >
      {children}
    </div>
  );
};

// Confirmation Modal component
export const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'default',
  loading = false,
  ...props
}) => {
  const typeClasses = {
    default: 'bg-blue-600 hover:bg-blue-700',
    danger: 'bg-red-600 hover:bg-red-700',
    warning: 'bg-yellow-600 hover:bg-yellow-700',
    success: 'bg-green-600 hover:bg-green-700'
  };

  const icons = {
    default: '❓',
    danger: '⚠️',
    warning: '⚠️',
    success: '✅'
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="small"
      {...props}
    >
      <div className="text-center">
        <div className="text-4xl mb-4">{icons[type]}</div>
        <p className="text-gray-600 mb-6">{message}</p>
        
        <div className="flex space-x-3 justify-center">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition duration-300 disabled:opacity-50"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`px-4 py-2 text-white rounded-lg transition duration-300 disabled:opacity-50 ${typeClasses[type]}`}
          >
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Loading...
              </div>
            ) : (
              confirmText
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
};

// Alert Modal component
export const AlertModal = ({
  isOpen,
  onClose,
  title,
  message,
  type = 'info',
  buttonText = 'OK',
  ...props
}) => {
  const typeClasses = {
    info: 'text-blue-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600'
  };

  const icons = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    error: '❌'
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="small"
      {...props}
    >
      <div className="text-center">
        <div className="text-4xl mb-4">{icons[type]}</div>
        <p className="text-gray-600 mb-6">{message}</p>
        
        <button
          onClick={onClose}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
        >
          {buttonText}
        </button>
      </div>
    </Modal>
  );
};

// Form Modal component
export const FormModal = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  children,
  submitText = 'Submit',
  cancelText = 'Cancel',
  loading = false,
  ...props
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      {...props}
    >
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          {children}
        </div>
        
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition duration-300 disabled:opacity-50"
          >
            {cancelText}
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 disabled:opacity-50"
          >
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Loading...
              </div>
            ) : (
              submitText
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};

// Image Modal component
export const ImageModal = ({
  isOpen,
  onClose,
  src,
  alt,
  title,
  ...props
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="large"
      {...props}
    >
      <div className="text-center">
        <img
          src={src}
          alt={alt}
          className="max-w-full max-h-96 mx-auto rounded-lg"
        />
        {alt && (
          <p className="text-gray-600 mt-4">{alt}</p>
        )}
      </div>
    </Modal>
  );
};

// Loading Modal component
export const LoadingModal = ({
  isOpen,
  message = 'Loading...',
  ...props
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {}} // Prevent closing
      showCloseButton={false}
      closeOnOverlayClick={false}
      closeOnEscape={false}
      size="small"
      {...props}
    >
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">{message}</p>
      </div>
    </Modal>
  );
};

// Video Modal component
export const VideoModal = ({
  isOpen,
  onClose,
  videoUrl,
  title,
  ...props
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="large"
      {...props}
    >
      <div className="aspect-video">
        <iframe
          src={videoUrl}
          title={title}
          className="w-full h-full rounded-lg"
          frameBorder="0"
          allowFullScreen
        />
      </div>
    </Modal>
  );
};

export default Modal;