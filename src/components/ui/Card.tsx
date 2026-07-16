import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glow?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, glow = false, className = '', ...props }) => {
  return (
    <div
      className={`rounded-2xl p-6 transition-all duration-300 ${
        glow ? 'glass-panel-glow border-brand-primary/30' : 'glass-panel'
      } hover:translate-y-[-2px] hover:shadow-lg ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
