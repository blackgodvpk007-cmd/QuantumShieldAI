import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'critical' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
  
  const variants = {
    primary: 'bg-brand-primary text-white hover:bg-blue-700 hover:shadow-[0_0_15px_rgba(37,99,235,0.4)] border border-brand-primary/20',
    secondary: 'bg-slate-800/80 text-slate-200 border border-brand-border hover:bg-slate-700/80 hover:text-white',
    critical: 'bg-brand-critical/10 hover:bg-brand-critical text-brand-critical hover:text-white border border-brand-critical/30 hover:shadow-[0_0_15px_rgba(239,68,68,0.4)]',
    ghost: 'text-slate-400 hover:text-white hover:bg-slate-800/40'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
