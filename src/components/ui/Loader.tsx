import React from 'react';

export const Loader: React.FC<{ size?: number; label?: string }> = ({ size = 64, label = 'Analyzing threat database...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div 
        className="relative flex items-center justify-center rounded-full border border-brand-primary/20 bg-brand-bg/40 overflow-hidden"
        style={{ width: size, height: size }}
      >
        {/* Radar grids */}
        <div className="absolute inset-2 rounded-full border border-brand-primary/10" />
        <div className="absolute inset-8 rounded-full border border-brand-primary/5" />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-brand-primary/10" />
        <div className="absolute left-1/2 top-0 h-full w-[1px] bg-brand-primary/10" />

        {/* Sweeping radar line */}
        <div 
          className="absolute w-1/2 h-1/2 origin-bottom-right top-0 left-0 bg-gradient-to-tr from-brand-primary/20 to-transparent border-r border-brand-primary/40 animate-radar"
          style={{ animationDuration: '3s' }}
        />

        {/* Floating pulse point */}
        <div className="absolute top-1/4 left-1/3 w-2 h-2 rounded-full bg-brand-success animate-ping" />
        <div className="absolute top-2/3 left-2/3 w-1.5 h-1.5 rounded-full bg-brand-critical animate-pulse" />
      </div>
      {label && <p className="mt-4 text-xs text-slate-400 font-mono tracking-wider animate-pulse">{label}</p>}
    </div>
  );
};
