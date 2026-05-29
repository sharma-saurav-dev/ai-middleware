import { InsightRow } from '../types/prompt';

export const sortInsights = (items: InsightRow[], direction: 'asc' | 'desc') => {
  return [...items].sort((a, b) => {
    const left = a.prompt.toLowerCase();
    const right = b.prompt.toLowerCase();
    if (left < right) return direction === 'asc' ? -1 : 1;
    if (left > right) return direction === 'asc' ? 1 : -1;
    return 0;
  });
};
