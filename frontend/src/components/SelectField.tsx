import React from 'react';

interface Option {
  value: string;
  label: string;
}

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: Option[];
  error?: string;
}

const SelectField = React.forwardRef<HTMLSelectElement, SelectFieldProps>(({ label, options, error, ...props }, ref) => (
  <label className="block mb-4">
    <span className="block text-sm font-medium text-slate-700">{label}</span>
    <select
      ref={ref}
      className="w-full px-3 py-2 mt-1 border rounded border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400"
      {...props}
    >
      <option value="">Choose a language</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    {error ? <span className="text-sm text-red-600">{error}</span> : null}
  </label>
));

SelectField.displayName = 'SelectField';

export default SelectField;
