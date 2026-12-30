import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  FileText,
  Download,
  ExternalLink,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { OFFICIAL_DOCUMENTS, DOCUMENT_CATEGORIES } from '../data/announcements';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function DocumentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [category, setCategory] = useState(
    DOCUMENT_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    if (DOCUMENT_CATEGORIES.includes(paramCat)) {
      setCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFICIAL_DOCUMENTS.filter((doc) => {
      if (category !== 'All' && doc.category !== category) return false;
      if (
        q &&
        !doc.title.toLowerCase().includes(q) &&
        !doc.summary.toLowerCase().includes(q) &&
        !doc.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, query]);

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Documents & Guidelines' }]} />

      <section className="border-b border-[#A9B77B] bg-[#E9EFDA] text-[#24451F] py-10">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
              Verified Official Repository
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold">
              Documents & Operational Guidelines
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#3D5938]">
              Direct downloads for official PMFBY Operational Guidelines, stakeholder user manuals,
              compliance audit certificates, and official report archives.
            </p>
          </div>
          <a
            href={OFFICIAL_LINKS.circulars}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#8DBB55] px-4 py-2.5 text-sm font-bold text-[#24451F] hover:bg-[#7AA845] shrink-0"
          >
            <span>Official Circulars</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <div className="portal-container py-10 space-y-6">
        {/* Search & Filter Controls */}
        <div className="rounded-xl border border-[#C8D3A8] bg-white p-5 space-y-4">
          <div className="relative">
            <label htmlFor="doc-search" className="sr-only">
              Search official documents
            </label>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D6648]" />
            <input
              id="doc-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guidelines, manuals, reports..."
              className="w-full rounded-lg border border-[#C8D3A8] pl-9 pr-3 py-2.5 text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Document categories">
            {DOCUMENT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                  category === cat
                    ? 'border-[#4F7F2B] bg-[#8DBB55] text-[#24451F] font-bold'
                    : 'border-[#C8D3A8] bg-[#FFF8E5] text-[#24451F] hover:bg-[#F5E9B5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results List */}
        {filteredDocs.length === 0 ? (
          <div className="rounded-xl border border-[#C8D3A8] bg-white p-12 text-center">
            <FileText className="w-10 h-10 text-[#3E6621] mx-auto" />
            <h2 className="mt-3 text-base font-bold text-[#24451F]">No documents found</h2>
            <p className="mt-1 text-sm text-[#4D6648]">
              Try clearing your search term or selecting “All” categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleCategoryChange('All');
              }}
              className="mt-4 rounded-lg bg-[#4F7F2B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3E6621]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#4D6648]">
              Showing {filteredDocs.length} verified official document{filteredDocs.length === 1 ? '' : 's'}
            </p>
            {filteredDocs.map((doc) => (
              <article
                key={doc.id}
                className="rounded-xl border border-[#C8D3A8] bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#4F7F2B] transition-colors"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5E9B5] border border-[#8DBB55] text-[#7D4447] shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="rounded bg-[#F5E9B5] border border-[#C8D3A8] px-2 py-0.5 text-[11px] font-semibold text-[#24451F]">
                        {doc.category}
                      </span>
                      <span className="text-xs text-[#4D6648]">
                        {doc.fileType} • Source: {doc.source}
                      </span>
                    </div>
                    <h2 className="text-base font-bold text-[#24451F]">{doc.title}</h2>
                    <p className="mt-1 text-sm text-[#4D6648] leading-relaxed">{doc.summary}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {doc.pageUrl && (
                    <a
                      href={doc.pageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] px-3.5 py-2 text-xs font-semibold text-[#24451F] hover:bg-[#F5E9B5]"
                    >
                      <span>Source Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F7F2B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3E6621]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Open {doc.fileType}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Official Document Portals */}
        <div className="rounded-xl border border-[#C8D3A8] bg-[#F5E9B5] p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: 'Official Guidelines Page', url: OFFICIAL_LINKS.guidelines },
            { label: 'Official Circulars & Orders', url: OFFICIAL_LINKS.circulars },
            { label: 'Official Downloads Hub', url: OFFICIAL_LINKS.downloads },
          ].map((item) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#C8D3A8] bg-white px-4 py-3 text-sm font-semibold text-[#24451F] hover:border-[#4F7F2B] hover:bg-[#FFF8E5]"
            >
              <span>{item.label}</span>
              <ExternalLink className="w-4 h-4 text-[#4F7F2B] shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
