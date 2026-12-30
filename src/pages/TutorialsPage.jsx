import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Clock,
  Search,
  Video,
  FileText,
  Download,
  ExternalLink,
  X,
  UserCheck,
  GraduationCap,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import {
  TUTORIAL_VIDEOS,
  VIDEO_ROLE_FILTERS,
  TUTORIAL_PDFS,
  TUTORIAL_PDF_CATEGORIES,
} from '../data/tutorialsData';
import { RWBCIS_RESOURCES } from '../data/rwbcisData';
import { OFFICIAL_LINKS } from '../data/officialLinks';

/**
 * Generates an authentic frame thumbnail directly from the official MP4 stream
 * via `<video preload="metadata">` seek — zero fabricated images or stock photos.
 */
function VideoCardPreview({ video, onPlay }) {
  const videoRef = useRef(null);
  const [thumbFailed, setThumbFailed] = useState(false);

  const handleLoadedMetadata = () => {
    const el = videoRef.current;
    if (el && Number.isFinite(el.duration) && el.duration > 2) {
      try {
        el.currentTime = Math.min(4, el.duration * 0.12);
      } catch {
        // ignore seek restriction
      }
    }
  };

  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      className="group relative block aspect-video w-full overflow-hidden bg-[#E9EFDA] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7F2B]"
      aria-label={`Play video: ${video.title} (${video.duration})`}
    >
      {!thumbFailed ? (
        <video
          ref={videoRef}
          src={video.url}
          muted
          playsInline
          preload="metadata"
          onLoadedMetadata={handleLoadedMetadata}
          onError={() => setThumbFailed(true)}
          className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#E9EFDA] text-[#24451F]">
          <Video className="h-10 w-10 mb-1" />
          <span className="text-xs font-medium">{video.role}</span>
        </div>
      )}

      {/* Subtle dark overlay + Play button */}
      <div className="absolute inset-0 flex items-center justify-center bg-[#4F7F2B]/15 transition-colors group-hover:bg-[#4F7F2B]/5">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#8DBB55] text-[#24451F] shadow-lg transition-transform duration-200 group-hover:scale-110">
          <Play className="h-6 w-6 fill-current ml-0.5" aria-hidden="true" />
        </span>
      </div>

      {/* Exact verified duration badge */}
      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-white/95 border border-[#A9B77B] px-2 py-0.5 text-xs font-semibold text-[#24451F]">
        <Clock className="h-3 w-3" aria-hidden="true" />
        {video.duration}
      </span>
    </button>
  );
}

export default function TutorialsPage() {
  const [videoSearch, setVideoSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [activeVideo, setActiveVideo] = useState(null);
  const [playbackError, setPlaybackError] = useState(false);

  const [pdfSearch, setPdfSearch] = useState('');
  const [pdfCategory, setPdfCategory] = useState('All');

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    if (activeVideo) window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [activeVideo]);

  const filteredVideos = useMemo(() => {
    const q = videoSearch.trim().toLowerCase();
    return TUTORIAL_VIDEOS.filter((v) => {
      if (roleFilter !== 'All Roles' && v.role !== roleFilter) return false;
      if (
        q &&
        !v.title.toLowerCase().includes(q) &&
        !v.role.toLowerCase().includes(q) &&
        !v.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [videoSearch, roleFilter]);

  const filteredPdfs = useMemo(() => {
    const q = pdfSearch.trim().toLowerCase();
    return TUTORIAL_PDFS.filter((p) => {
      if (pdfCategory !== 'All' && p.category !== pdfCategory) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [pdfSearch, pdfCategory]);

  const openVideo = (video) => {
    setPlaybackError(false);
    setActiveVideo(video);
  };

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Tutorials & Learning Centre' }]} />

      <section className="border-b border-[#A9B77B] bg-[#E9EFDA] text-[#24451F] py-10 sm:py-12">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
              Official PMFBY Training Library
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold">
              Tutorials & Learning Centre
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#3D5938]">
              Watch all 7 official PMFBY portal training videos directly in-page and download 20
              verified official PDF user manuals for banks, state governments, CCE workers, and
              insurance companies.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={OFFICIAL_LINKS.tutorials}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/70 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white hover:text-[#24451F]"
            >
              <span>Official Tutorials Page</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={OFFICIAL_LINKS.lms}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#8DBB55] px-4 py-2.5 text-sm font-bold text-[#24451F] hover:bg-[#7AA845]"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Open PMFBY LMS</span>
            </a>
          </div>
        </div>
      </section>

      <div className="portal-container py-10 space-y-14">
        {/* RWBCIS OFFICIAL LEARNING RESOURCES */}
        <section id="rwbcis-resources" className="scroll-mt-32 space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
              Weather-Based Crop Insurance • Official Materials
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#24451F]">
              RWBCIS Learning Resources & Official Guidelines
            </h2>
            <p className="mt-1 text-sm text-[#4D6648]">
              Verified official RWBCIS guidelines and WINDS weather-data portal resources. (No
              dedicated RWBCIS MP4 video tutorials are currently published on pmfby.gov.in/tutorials.)
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {RWBCIS_RESOURCES.map((res) => (
              <article key={res.id} className="rounded-xl border border-[#C8D3A8] bg-white p-5 flex flex-col justify-between hover:border-[#4F7F2B] transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="rounded bg-[#F5E9B5] border border-[#A9B77B] px-2 py-0.5 text-[11px] font-bold text-[#24451F]">
                      {res.category}
                    </span>
                    <span className="text-[11px] text-[#4D6648]">{res.fileType} • {res.size}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#24451F]">{res.title}</h3>
                  <p className="mt-1.5 text-xs text-[#4D6648] leading-relaxed">{res.summary}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#F5E9B5] flex items-center justify-between">
                  <span className="text-[11px] text-[#4D6648]">{res.source}</span>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F7F2B] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#3E6621]"
                  >
                    <span>Open Official {res.fileType}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION A: OFFICIAL VIDEO FILES */}
        <section id="videos" className="scroll-mt-32 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
                Official Video Files • Bank Tutorials
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#24451F] flex items-center gap-2">
                <Video className="w-6 h-6 text-[#4F7F2B]" />
                Video Tutorials ({filteredVideos.length} of {TUTORIAL_VIDEOS.length})
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="video-search" className="sr-only">
                Search tutorial videos
              </label>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D6648]" />
              <input
                id="video-search"
                type="text"
                value={videoSearch}
                onChange={(e) => setVideoSearch(e.target.value)}
                placeholder="Search videos..."
                className="w-full rounded-lg border border-[#C8D3A8] bg-white pl-9 pr-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Role Filter Pills (only actual official roles present) */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter videos by user role">
            {VIDEO_ROLE_FILTERS.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setRoleFilter(role)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  roleFilter === role
                    ? 'border-[#4F7F2B] bg-[#8DBB55] text-[#24451F] font-bold'
                    : 'border-[#C8D3A8] bg-white text-[#24451F] hover:bg-[#F5E9B5]'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {filteredVideos.length === 0 ? (
            <div className="rounded-xl border border-[#C8D3A8] bg-white p-10 text-center text-sm text-[#4D6648]">
              No tutorial videos match your search or role filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video) => (
                <article
                  key={video.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#C8D3A8] bg-white shadow-xs hover:border-[#4F7F2B] hover:shadow-md transition-all"
                >
                  <VideoCardPreview video={video} onPlay={openVideo} />

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="inline-flex items-center rounded bg-[#F5E9B5] border border-[#C8D3A8] px-2 py-0.5 text-[11px] font-semibold text-[#24451F]">
                          {video.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4D6648]">
                          <UserCheck className="w-3 h-3" aria-hidden="true" />
                          {video.role}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#24451F] leading-snug">
                        {video.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#4D6648]">
                        {video.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F5E9B5] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openVideo(video)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F7F2B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3E6621] transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Watch Video</span>
                      </button>
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#4D6648] hover:text-[#4F7F2B] hover:underline"
                      >
                        <span>Original MP4</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <p className="text-xs text-[#4D6648]">
            Source: Official PMFBY Tutorials (`pmfby.gov.in/tutorials`). All 7 official videos
            currently published belong to the Bank Tutorials category.
          </p>
        </section>

        {/* SECTION B: OFFICIAL PDF RESOURCES */}
        <section id="pdfs" className="scroll-mt-32 space-y-6 pt-6 border-t border-[#C8D3A8]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
                Verified Official User Manuals
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#24451F] flex items-center gap-2">
                <FileText className="w-6 h-6 text-[#4F7F2B]" />
                PDF Tutorial Resources ({filteredPdfs.length} of {TUTORIAL_PDFS.length})
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="pdf-search" className="sr-only">
                Search PDF manuals
              </label>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D6648]" />
              <input
                id="pdf-search"
                type="text"
                value={pdfSearch}
                onChange={(e) => setPdfSearch(e.target.value)}
                placeholder="Search PDF tutorials..."
                className="w-full rounded-lg border border-[#C8D3A8] bg-white pl-9 pr-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="PDF categories">
            {TUTORIAL_PDF_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPdfCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  pdfCategory === cat
                    ? 'border-[#4F7F2B] bg-[#8DBB55] text-[#24451F] font-bold'
                    : 'border-[#C8D3A8] bg-white text-[#24451F] hover:bg-[#F5E9B5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredPdfs.length === 0 ? (
            <div className="rounded-xl border border-[#C8D3A8] bg-white p-10 text-center text-sm text-[#4D6648]">
              No PDF manuals match your search or category filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPdfs.map((pdf) => (
                <article
                  key={pdf.id}
                  className="flex flex-col justify-between rounded-xl border border-[#C8D3A8] bg-white p-4 hover:border-[#4F7F2B] transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5E9B5] border border-[#8DBB55] text-[#7D4447] shrink-0">
                      <FileText className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-block rounded bg-[#F5E9B5] px-2 py-0.5 text-[10px] font-semibold text-[#24451F] mb-1">
                        {pdf.category}
                      </span>
                      <h3 className="text-sm font-bold text-[#24451F] leading-snug">
                        {pdf.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#4D6648]">PDF • {pdf.size}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#F5E9B5] flex items-center justify-end gap-2">
                    <a
                      href={pdf.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] px-3 py-1.5 text-xs font-semibold text-[#24451F] hover:bg-[#F5E9B5]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>View PDF</span>
                    </a>
                    <a
                      href={pdf.url}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[#4F7F2B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3E6621]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Integrated Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A3416]/80 backdrop-blur-[2px] p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Playing ${activeVideo.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveVideo(null);
          }}
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-xl border border-[#C8D3A8] bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-[#C8D3A8] bg-[#DCE8C3] px-5 py-3.5 text-[#24451F]">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4F7F2B]">
                  {activeVideo.category} • {activeVideo.role} • {activeVideo.duration}
                </p>
                <h2 className="mt-0.5 text-base sm:text-lg font-bold truncate">
                  {activeVideo.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="rounded-md p-1.5 text-[#24451F] hover:bg-[#E9EFDA] shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-black">
              {playbackError ? (
                <div className="flex aspect-video flex-col items-center justify-center p-6 text-center text-white">
                  <Video className="w-10 h-10 text-[#8DBB55] mb-3" />
                  <p className="text-sm font-semibold">
                    Direct browser playback is unavailable for this stream.
                  </p>
                  <p className="mt-1 text-xs text-white/75 max-w-md">
                    You can open the original official video file directly on the PMFBY media
                    server below.
                  </p>
                  <a
                    href={activeVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#8DBB55] px-4 py-2 text-sm font-bold text-[#24451F] hover:bg-[#7AA845] transition-colors"
                  >
                    <span>Open Original Video</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ) : (
                <video
                  key={activeVideo.url}
                  src={activeVideo.url}
                  controls
                  autoPlay
                  playsInline
                  controlsList="nodownload"
                  onError={() => setPlaybackError(true)}
                  className="aspect-video w-full max-h-[70vh] bg-black"
                >
                  Your browser does not support embedded MP4 playback.
                </video>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FFF8E5] px-5 py-3 text-xs text-[#4D6648]">
              <p className="max-w-xl">{activeVideo.description}</p>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#4F7F2B] bg-white px-3 py-1.5 font-semibold text-[#4F7F2B] hover:bg-[#F5E9B5] shrink-0"
              >
                <span>Open Official Source</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
