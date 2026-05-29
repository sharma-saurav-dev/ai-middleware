import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(({ label, error, ...props }, ref) => (
  <label className="block mb-4">
    <span className="block text-sm font-medium text-slate-700">{label}</span>
    <input
      ref={ref}
      className="w-full px-3 py-2 mt-1 border rounded border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400"
      {...props}
    />
    {error ? <span className="text-sm text-red-600">{error}</span> : null}
  </label>
));

InputField.displayName = 'InputField';

export default InputField;
