import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input: React.FC<InputProps> = ({ className = '', ...props }) => {
  return (
    <input
      className={`
        block w-full px-4 py-3 rounded-xl border-slate-200 bg-slate-50 
        text-slate-900 placeholder-slate-400
        focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white
        transition-all duration-200
        border shadow-sm outline-none
        ${className}
      `}
      {...props}
    />
  );
};