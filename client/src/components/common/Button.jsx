import React, { forwardRef } from 'react';

const Button = forwardRef(({ onClick, children, className = '', variant = 'primary', ...props }, ref) => {
  const baseClasses = 'px-4 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variants = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500',
    secondary: 'bg-transparent text-blue-500 border-2 border-blue-500 hover:bg-blue-500 hover:text-white focus:ring-blue-500',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 focus:ring-gray-500',
  };

  const variantClasses = variants[variant] || variants.primary;

  return (
    <button
      ref={ref}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;

