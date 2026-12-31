import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  FileText,
  Download,
  ExternalLink,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { usePortal } from '../context/PortalContext';
import { GlideTabs, LiquidHeartButton } from '../components/MotionPrimitives';
import { VoiceSpeakButton } from '../components/VisualAssist';
import { OFFICIAL_DOCUMENTS, DOCUMENT_CATEGORIES } from '../data/announcements';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function DocumentsPage() {
  const { isFavorite, toggleFavorite } = usePortal();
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

      <section className="border-b border-[#204B37]/15 bg-[#FFFFFF] text-[#204B37] py-12 sm:py-16">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
              Verified Official Repository
            </p>
            <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight">
              Documents & Operational Guidelines
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#204B37]/70">
              Direct downloads for official PMFBY Operational Guidelines, stakeholder user manuals,
              compliance audit certificates, and official report archives.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <VoiceSpeakButton
              textEn="Documents and Operational Guidelines. Browse and download official PMFBY guidelines, manuals, reports, and circulars."
              textHi="दस्तावेज़ और परिचालन दिशानिर्देश। आधिकारिक पीएमएफबीवाई दिशानिर्देश, मैनुअल, रिपोर्ट और परिपत्र देखें और डाउनलोड करें।"
            />
            <a
              href={OFFICIAL_LINKS.circulars}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183829] shrink-0"
            >
              <span>Official Circulars</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <div className="portal-container py-10 space-y-6">
        {/* Search & Filter Controls */}
        <div className="rounded-sm border border-[#C9D8C7] bg-white p-5 space-y-4">
          <div className="relative">
            <label htmlFor="doc-search" className="sr-only">
              Search official documents
            </label>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#204B37]/70" />
            <input
              id="doc-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guidelines, manuals, reports..."
              className="w-full rounded-sm border border-[#C9D8C7] pl-9 pr-3 py-2.5 text-sm"
            />
          </div>

          <GlideTabs
            ariaLabel="Document categories"
            variant="pills"
            value={category}
            onChange={handleCategoryChange}
            items={DOCUMENT_CATEGORIES.map((cat) => ({ id: cat, label: cat }))}
          />
        </div>

        {/* Results List */}
        {filteredDocs.length === 0 ? (
          <div className="rounded-sm border border-[#C9D8C7] bg-white p-12 text-center">
            <FileText className="w-10 h-10 text-[#204B37] mx-auto" />
            <h2 className="mt-3 text-base font-bold text-[#204B37]">No documents found</h2>
            <p className="mt-1 text-sm text-[#204B37]/70">
              Try clearing your search term or selecting “All” categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleCategoryChange('All');
              }}
              className="mt-4 rounded-sm bg-[#204B37] px-4 py-2 text-sm font-semibold text-white hover:bg-[#183829]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#204B37]/70">
              Showing {filteredDocs.length} verified official document{filteredDocs.length === 1 ? '' : 's'}
            </p>
            {filteredDocs.map((doc) => (
              <article
                key={doc.id}
                className="rounded-sm border border-[#C9D8C7] bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#204B37] transition-colors"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#F3E7EA] border border-[#792E46]/40 text-[#5E2135] shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="rounded bg-[#FFFFFF] border border-[#C9D8C7] px-2 py-0.5 text-[11px] font-semibold text-[#204B37]">
                        {doc.category}
                      </span>
                      <span className="text-xs text-[#204B37]/70">
                        {doc.fileType} • Source: {doc.source}
                      </span>
                    </div>
                    <h2 className="text-base font-bold text-[#204B37]">{doc.title}</h2>
                    <p className="mt-1 text-sm text-[#204B37]/70 leading-relaxed">{doc.summary}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <LiquidHeartButton
                    active={isFavorite(`doc-${doc.id}`)}
                    onToggle={() => toggleFavorite(`doc-${doc.id}`)}
                    label={doc.title}
                  />
                  {doc.pageUrl && (
                    <a
                      href={doc.pageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#204B37] hover:bg-[#FFFFFF]"
                    >
                      <span>Source Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#204B37] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#183829]"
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
        <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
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
              className="flex items-center justify-between rounded-sm border border-[#C9D8C7] bg-white px-4 py-3 text-sm font-semibold text-[#204B37] hover:border-[#204B37] hover:bg-[#FFFFFF]"
            >
              <span>{item.label}</span>
              <ExternalLink className="w-4 h-4 text-[#204B37] shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
