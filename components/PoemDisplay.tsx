import React from 'react';

interface PoemDisplayProps {
  poem: string;
}

export const PoemDisplay: React.FC<PoemDisplayProps> = ({ poem }) => {
  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
        <div className="h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
        <div className="p-8 sm:p-12">
          <div className="poem-text whitespace-pre-wrap text-lg sm:text-xl text-slate-800 leading-relaxed text-center italic">
            {poem}
          </div>
          <div className="mt-8 flex justify-center">
            <div className="h-1 w-12 bg-slate-200 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};