import { memo } from 'react';
import { InsightRow } from '../../types/prompt';

interface InsightListProps {
  items: InsightRow[];
}

const InsightList = memo(({ items }: InsightListProps) => (
  <div className="overflow-x-auto mt-6">
    <table className="min-w-full border-collapse text-left">
      <thead>
        <tr className="bg-slate-100">
          <th className="px-4 py-3 border">Prompt</th>
          <th className="px-4 py-3 border">Language</th>
          <th className="px-4 py-3 border">Status</th>
          <th className="px-4 py-3 border">Insight / Clarification</th>
          <th className="px-4 py-3 border">Created</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id} className="odd:bg-white even:bg-slate-50">
            <td className="px-4 py-3 border align-top">{item.prompt}</td>
            <td className="px-4 py-3 border align-top">{item.language}</td>
            <td className="px-4 py-3 border align-top font-semibold">{item.status}</td>
            <td className="px-4 py-3 border align-top">
              {item.status === 'NEEDS_CLARIFICATION' ? item.clarification : item.insight}
            </td>
            <td className="px-4 py-3 border align-top">{new Date(item.createdAt).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
));

export default InsightList;
