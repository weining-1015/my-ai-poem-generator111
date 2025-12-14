import React from 'react';
import { LucideFeather } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle: string;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="text-center space-y-4 mb-8">
      <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-2xl shadow-lg mb-4 transform rotate-3">
        <LucideFeather className="w-8 h-8 text-white" />
      </div>
      <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
        {title}
      </h1>
      <p className="text-lg text-slate-600 max-w-lg mx-auto leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
};