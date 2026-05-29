import { ChangeEvent, useCallback, useMemo, useState } from 'react';
import PromptForm from '../features/prompt/PromptForm';
import InsightList from '../features/insights/InsightList';
import EmptyState from '../components/EmptyState';
import Pagination from '../components/Pagination';
import { useAppSelector } from '../hooks/useAppHooks';
import { filterInsights } from '../utils/filter';
import { sortInsights } from '../utils/sorting';
import { useDebounce } from '../hooks/useDebounce';

const PAGE_SIZE = 10;

const HomePage = () => {
  const promptHistory = useAppSelector((state) => state.promptHistory.items);
  const [search, setSearch] = useState('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 250);

  const promptItems = useMemo(
    () =>
      promptHistory.map((item) => ({
        id: item.id,
        prompt: item.request.prompt,
        language: item.request.targetLanguage,
        status: item.response.status,
        insight: item.response.insight,
        clarification: item.response.clarification,
        createdAt: item.createdAt,
      })),
    [promptHistory],
  );

  const sortedItems = useMemo(() => sortInsights(promptItems, sortDirection), [promptItems, sortDirection]);
  const filteredItems = useMemo(() => filterInsights(sortedItems, debouncedSearch), [sortedItems, debouncedSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const pagedItems = useMemo(
    () => filteredItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredItems, page],
  );

  const handlePageChange = useCallback((newPage: number) => setPage(newPage), []);
  const handleSortToggle = useCallback(() => setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc')), []);
  const handleSearchChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    setPage(1);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">AI Prompt Middleware</h1>
            <p className="text-slate-600 mt-1">Submit prompts, review AI insights, and manage responses with pagination.</p>
          </div>
        </header>

        <PromptForm />

        <section className="p-6 border rounded-lg bg-white shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
            <div className="flex flex-col gap-2 md:flex-row md:items-center">
              <label className="text-sm font-medium text-slate-700">
                Search insights
                <input
                  className="ml-3 px-3 py-2 border rounded border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400"
                  value={search}
                  onChange={handleSearchChange}
                  placeholder="Filter by prompt, language, or status"
                />
              </label>
            </div>
            <button
              type="button"
              className="px-4 py-2 rounded bg-slate-900 text-white"
              onClick={handleSortToggle}
            >
              Sort {sortDirection === 'asc' ? 'A-Z' : 'Z-A'}
            </button>
          </div>

          {filteredItems.length === 0 ? (
            <EmptyState title="No insights yet" description="Submit your first prompt to see AI responses stored here." />
          ) : (
            <>
              <InsightList items={pagedItems} />
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
            </>
          )}
        </section>
      </div>
    </main>
  );
};

export default HomePage;
