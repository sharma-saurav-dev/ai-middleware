import { InsightRow } from '../types/prompt';

export const filterInsights = (items: InsightRow[], query: string) => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;
  return items.filter((item) =>
    [item.prompt, item.language, item.status, item.insight, item.clarification]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(normalized),
  );
};
