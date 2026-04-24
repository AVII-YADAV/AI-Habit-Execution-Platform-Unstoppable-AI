import React from 'react';
import { cn } from './Button';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-bold text-gray-300 uppercase tracking-wider mb-2">
            {label}
          </label>
        )}
        <input
          type={type}
          className={cn(
            'flex w-full rounded-xl border border-gray-700 bg-gray-900/50 px-4 py-4 text-base text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all disabled:opacity-50',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="mt-1 text-sm font-bold text-red-500">{error}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';
