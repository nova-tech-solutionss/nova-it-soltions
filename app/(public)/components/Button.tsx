import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseStyles = 'inline-flex min-h-11 items-center justify-center rounded-md font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-800 disabled:cursor-not-allowed disabled:opacity-60';
  
  const variants = {
    primary: 'bg-[#315fda] text-white hover:bg-blue-800',
    secondary: 'border border-slate-500 bg-white text-slate-900 hover:bg-slate-100',
    outline: 'border border-blue-800 bg-white text-blue-900 hover:bg-blue-50',
    subtle: 'text-slate-700 hover:bg-slate-100 hover:text-slate-950',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}
