import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, FileText } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { SEARCHABLE_INDEX } from '../data/navigation';
import { OFFICIAL_DOCUMENTS } from '../data/announcements';
import { OriginAwareMenu } from './MotionPrimitives';

/**
 * 1. Search Expand
 * Compact header trigger that expands smoothly into an inline live-search bar
 * with instant origin-aware results + quick option to open full Ctrl+K modal.
 */
export default function SearchExpand() {
  const { language, setSearchOpen } = usePortal();
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (expanded) {
      const id = setTimeout(() => inputRef.current?.focus(), 140);
      return () => clearTimeout(id);
    }
    setQuery('');
    return undefined;
  }, [expanded]);

  useEffect(() => {
    if (!expanded) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setExpanded(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [expanded]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const docs = OFFICIAL_DOCUMENTS.map((d) => ({
      title: d.title,
      description: `${d.category} • ${d.fileType}`,
      path: `/documents?category=${encodeURIComponent(d.category)}`,
      type: 'Document',
    }));
    const pool = [...SEARCHABLE_INDEX, ...docs];
    if (!q) return SEARCHABLE_INDEX.slice(0, 5);
    return pool
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  const pick = (path) => {
    setExpanded(false);
    if (path.startsWith('/#')) {
      navigate('/');
      setTimeout(() => {
        document.getElementById(path.slice(2))?.scrollIntoView({ behavior: 'smooth' });
      }, 140);
    } else {
      navigate(path);
    }
  };

  return (
    <div ref={wrapRef} className="relative">
      <div
        className={`flex items-center overflow-hidden rounded-sm border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          expanded
            ? 'w-[220px] sm:w-[290px] border-[#204B37] bg-[#FFFFFF]'
            : 'w-[42px] md:w-[110px] border-[#C9D8C7] bg-[#FFFFFF] hover:border-[#204B37]'
        }`}
      >
        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Focus search input' : 'Open expandable search'}
          className={`flex items-center gap-2 py-2 text-sm text-[#204B37] shrink-0 ${
            expanded ? 'pl-3 pr-1.5' : 'w-full justify-center md:justify-start px-2.5 sm:px-3'
          }`}
        >
          <Search className="w-4 h-4 text-[#204B37] shrink-0" strokeWidth={1.5} aria-hidden="true" />
          {!expanded && (
            <span className="hidden md:inline font-medium">
              {language === 'hi' ? 'खोजें...' : 'Search'}
            </span>
          )}
        </button>

        {expanded && (
          <>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && matches[0]) {
                  e.preventDefault();
                  pick(matches[0].path);
                }
              }}
              aria-label="Search portal pages and documents"
              placeholder={language === 'hi' ? 'खोजें (Ctrl+K)...' : 'Search (Ctrl+K)...'}
              className="w-full min-w-0 bg-transparent py-1.5 pr-1 text-xs sm:text-sm text-[#204B37] placeholder:text-[#5A6B5E] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Collapse search"
              className="mr-1.5 rounded-sm p-1 text-[#6F9272] hover:bg-[#FFFFFF] hover:text-[#204B37]"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>

      {/* Inline Origin-Aware Live Suggestions */}
      <OriginAwareMenu
        open={expanded}
        origin="top-right"
        className="absolute right-0 top-full mt-2 z-50 w-72 sm:w-80 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] overflow-hidden"
      >
        <div className="border-b border-[#C9D8C7] bg-[#FFFFFF] px-3 py-1.5 flex items-center justify-between text-[11px] font-medium text-[#204B37]/75">
          <span>{query ? `Matches (${matches.length})` : 'Quick Destinations'}</span>
          <button
            type="button"
            onClick={() => {
              setExpanded(false);
              setSearchOpen(true);
            }}
            className="text-[#204B37] hover:underline font-semibold"
          >
            Full Search (Ctrl+K)
          </button>
        </div>
        {matches.length === 0 ? (
          <p className="p-4 text-xs text-center text-[#6F9272]">
            No matches for “{query}”. Try Ctrl+K full search.
          </p>
        ) : (
          <ul className="max-h-64 overflow-y-auto divide-y divide-[#C9D8C7]/60 portal-scroll">
            {matches.map((item, i) => (
              <li key={`${item.title}-${i}`}>
                <button
                  type="button"
                  onClick={() => pick(item.path)}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left hover:bg-[#FFFFFF]/50 transition-colors group"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    <FileText className="w-3.5 h-3.5 mt-0.5 text-[#204B37] shrink-0" strokeWidth={1.5} />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#204B37] truncate">{item.title}</p>
                      <p className="text-[11px] text-[#6F9272] truncate">{item.description}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5A6B5E] group-hover:text-[#204B37] shrink-0" strokeWidth={1.5} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </OriginAwareMenu>
    </div>
  );
}
