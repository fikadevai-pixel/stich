import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: string;
}

export const Input = ({ label, icon, className = '', ...props }: InputProps) => (
  <div className="space-y-2">
    {label && <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">{label}</label>}
    <div className="relative">
      {icon && (
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          {icon}
        </span>
      )}
      <input
        className={`w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-primary focus:border-primary text-sm font-semibold ${icon ? 'pl-12' : 'px-4'} py-3 ${className}`}
        {...props}
      />
    </div>
  </div>
);
