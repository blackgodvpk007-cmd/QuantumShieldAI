import React from 'react';

interface BadgeProps {
  type: 'success' | 'warning' | 'critical' | 'info' | 'neutral';
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ type, children, className = '' }) => {
  const styles = {
    success: 'bg-brand-success/10 border-brand-success/30 text-brand-success glow-text-success',
    warning: 'bg-brand-warning/10 border-brand-warning/30 text-brand-warning',
    critical: 'bg-brand-critical/10 border-brand-critical/30 text-brand-critical glow-text-critical',
    info: 'bg-brand-primary/10 border-brand-primary/30 text-brand-primary glow-text-primary',
    neutral: 'bg-slate-500/10 border-slate-500/30 text-slate-400'
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[type]} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse" />
      {children}
    </span>
  );
};
