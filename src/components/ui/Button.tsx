import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'primary-alt';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon';
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none';

  const variants = {
    primary: 'bg-primary text-white shadow-lg shadow-primary/20 hover:brightness-110',
    'primary-alt': 'bg-primary-alt text-white hover:brightness-110',
    secondary: 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700',
    outline: 'border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800',
    ghost: 'hover:bg-primary/10 hover:text-primary',
  };

  const sizes = {
    sm: 'px-4 py-2 rounded-lg text-sm',
    md: 'px-6 py-2 rounded-full text-sm',
    lg: 'px-8 py-3 rounded-xl text-base',
    xl: 'px-10 py-4 rounded-xl text-lg',
    icon: 'size-10 rounded-full',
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
