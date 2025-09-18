import React, { forwardRef } from 'react';

const Input = forwardRef(({ type = 'text', placeholder, value, onChange, className = '' }, ref) => {
  const baseClasses = 'w-full p-3 rounded-xl outline-none transition-colors duration-300 border focus:ring-2';
  
  // These classes align with the dark/light mode styles used elsewhere in the app
  const themeClasses = 'bg-white/80 text-gray-900 border-gray-300 focus:ring-blue-400 dark:bg-gray-700/80 dark:text-white dark:border-gray-600 dark:focus:ring-blue-500';

  return (
    <input
      ref={ref}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`${baseClasses} ${themeClasses} ${className}`}
    />
  );
});

export default Input;

