import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

const Button = React.memo(({ label, className = '', ...props }: ButtonProps) => (
  <button
    type="button"
    className={`px-4 py-2 rounded bg-slate-900 text-white disabled:opacity-50 ${className}`}
    {...props}
  >
    {label}
  </button>
));

export default Button;
