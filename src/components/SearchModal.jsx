import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, FileText } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { SEARCHABLE_INDEX } from '../data/navigation';
import { OFFICIAL_DOCUMENTS } from '../data/announcements';

export default function SearchModal() {
  const { searchOpen, setSearchOpen, language } = usePortal();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const docItems = OFFICIAL_DOCUMENTS.map((d) => ({
      title: d.title,
      description: `${d.category} • ${d.fileType} (${d.source}) — ${d.summary}`,
      path: `/documents?category=${encodeURIComponent(d.category)}`,
      type: 'Document',
    }));
    const pool = [...SEARCHABLE_INDEX, ...docItems];
    if (!q) return SEARCHABLE_INDEX.slice(0, 7);
    return pool.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [query]);

  if (!searchOpen) return null;

  const handleSelect = (path) => {
    setSearchOpen(false);
    if (path.startsWith('/#')) {
      navigate('/');
      const targetId = path.slice(2);
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      navigate(path);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#204B37]/50 backdrop-blur-[2px] px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search portal"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div
        style={{ transformOrigin: 'top center', '--origin-y': '-10px' }}
        className="origin-aware-menu w-full max-w-2xl rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] overflow-hidden"
      >
        <div className="flex items-center gap-3 border-b border-[#C9D8C7] px-4 py-3">
          <Search className="w-5 h-5 text-[#204B37] shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <label htmlFor="portal-search-input" className="sr-only">
            Search services, documents, apps and pages
          </label>
          <input
            id="portal-search-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'सेवाएं, दस्तावेज़, कैलकुलेटर या ऐप खोजें...'
                : 'Search services, documents, calculator, apps, FAQs...'
            }
            className="w-full bg-transparent text-base text-[#204B37] placeholder:text-[#5A6B5E] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="inline-flex items-center justify-center rounded-sm p-1.5 text-[#6F9272] hover:bg-[#FFFFFF] hover:text-[#204B37] transition-colors"
            aria-label="Close search"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 portal-scroll">
          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-[#204B37]">
                No matching pages or documents found for “{query}”.
              </p>
              <p className="mt-1 text-xs text-[#6F9272]">
                Try searching for “premium”, “crop loss”, “dashboard”, “guidelines”, or “14447”.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#C9D8C7]/50">
              {results.map((item, idx) => (
                <li key={`${item.title}-${idx}`}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.path)}
                    className="w-full flex items-start justify-between gap-3 px-3 py-2.5 text-left hover:bg-[#FFFFFF]/50 transition-colors group"
                  >
                    <div className="min-w-0 flex items-start gap-3">
                      <FileText className="w-4 h-4 mt-1 text-[#204B37] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-sm text-[#204B37] group-hover:text-[#204B37]">
                            {item.title}
                          </span>
                          <span className="inline-flex rounded-sm bg-[#FFFFFF] border border-[#C9D8C7] px-1.5 py-0.5 text-[10px] uppercase tracking-wider font-medium text-[#6F9272]">
                            {item.type}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#204B37]/70 line-clamp-1">{item.description}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 mt-1 text-[#5A6B5E] group-hover:text-[#204B37] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#C9D8C7] bg-[#FFFFFF] px-4 py-2 text-xs text-[#204B37]/70">
          <span>Press Esc to close</span>
          <span>Shortcut: Ctrl + K</span>
        </div>
      </div>
    </div>
  );
}
