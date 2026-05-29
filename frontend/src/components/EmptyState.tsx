import React from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
}

const EmptyState = React.memo(({ title, description }: EmptyStateProps) => (
  <div className="p-8 border border-dashed rounded border-slate-300 text-center text-slate-700">
    <h2 className="text-xl font-semibold">{title}</h2>
    <p className="mt-2 text-sm">{description}</p>
  </div>
));

export default EmptyState;
