import { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/gallery';

interface ClientWorksProps {
  photos: GalleryPhoto[];
}

function EmptyGalleryFrame({ variant }: { variant: 0 | 1 | 2 }) {
  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center border border-[#E8E4DC] bg-white p-8">
      <svg
        viewBox="0 0 240 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full max-w-[200px]"
        aria-hidden="true"
      >
        <rect x="16" y="16" width="208" height="128" stroke="#E8E4DC" strokeWidth="1" />
        {variant === 0 && (
          <>
            <line x1="16" y1="120" x2="224" y2="120" stroke="#C5A059" strokeWidth="0.9" />
            <rect x="52" y="42" width="136" height="58" stroke="#D5CFC4" strokeWidth="1" />
            <rect x="64" y="100" width="112" height="20" stroke="#1C1C1C" strokeWidth="0.7" strokeOpacity="0.28" />
          </>
        )}
        {variant === 1 && (
          <>
            <line x1="16" y1="124" x2="224" y2="124" stroke="#C5A059" strokeWidth="0.9" />
            <rect x="44" y="34" width="72" height="90" stroke="#D5CFC4" strokeWidth="1" />
            <rect x="124" y="34" width="72" height="90" stroke="#D5CFC4" strokeWidth="1" />
            <line x1="80" y1="34" x2="80" y2="124" stroke="#C5A059" strokeWidth="0.6" strokeOpacity="0.6" />
            <line x1="160" y1="34" x2="160" y2="124" stroke="#C5A059" strokeWidth="0.6" strokeOpacity="0.6" />
          </>
        )}
        {variant === 2 && (
          <>
            <line x1="16" y1="120" x2="224" y2="120" stroke="#C5A059" strokeWidth="0.9" />
            <path
              d="M78 120V74C78 51.909 95.909 34 118 34C140.091 34 158 51.909 158 74V120"
              stroke="#D5CFC4"
              strokeWidth="1"
            />
            <line x1="118" y1="16" x2="118" y2="70" stroke="#1C1C1C" strokeWidth="0.7" strokeOpacity="0.25" />
            <circle cx="118" cy="76" r="6" stroke="#C5A059" strokeWidth="0.9" />
          </>
        )}
      </svg>
    </div>
  );
}

export function ClientWorks({ photos }: ClientWorksProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || photos.length === 0) return null;
      return (current - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || photos.length === 0) return null;
      return (current + 1) % photos.length;
    });
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrevious, showNext]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : undefined;

  return (
    <section
      id="works"
      className="border-y border-[#E8E4DC] bg-[#F9F8F6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              className="font-serif font-medium tracking-[-0.015em] text-[#1C1C1C]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
            >
              Client Works
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#5C5852] sm:text-base">
              Authentic project photography captured from completed Sharp &amp; Shape
              Interiors spaces.
            </p>
          </div>
          {photos.length > 0 && (
            <p className="text-sm text-[#5C5852] tabular-nums whitespace-nowrap shrink-0">
              {photos.length} {photos.length === 1 ? 'photograph' : 'photographs'} · Click any
              image to expand
            </p>
          )}
        </div>

        {photos.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open photograph ${index + 1} of ${photos.length} in full screen`}
                className="group relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#E8E4DC] bg-white text-left transition-colors duration-200 hover:border-[#C5A059]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${photo.objectPosition ?? 'object-center'}`}
                />
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-10">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              <EmptyGalleryFrame variant={0} />
              <EmptyGalleryFrame variant={1} />
              <EmptyGalleryFrame variant={2} />
            </div>
            <p className="mt-6 text-center text-sm text-[#5C5852]">
              No stock photos or placeholder renders are used. Upload your exact project
              photos into <code className="font-mono text-xs text-[#1C1C1C]">src/assets/works/</code>{' '}
              and they will appear automatically here and in the hero frame.
            </p>
          </div>
        )}
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Client work photograph ${activeIndex + 1} of ${photos.length}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#141412]/95 p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="flex items-center justify-between text-white"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="text-sm font-medium tracking-[0.02em] text-white/85 tabular-nums">
              {activeIndex + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close full-screen viewer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-white transition-colors duration-150 hover:border-white/50 hover:bg-white/10"
            >
              <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center py-4">
            {photos.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrevious();
                }}
                aria-label="Previous photograph"
                className="absolute left-0 z-10 inline-flex h-12 w-12 items-center justify-center rounded-sm border border-white/20 bg-[#141412]/70 text-white transition-colors duration-150 hover:border-[#C5A059] hover:text-[#C5A059] sm:left-2"
              >
                <ChevronLeft className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}

            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[80vh] max-w-[90vw] rounded-sm object-contain sm:max-w-[82vw]"
            />

            {photos.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                aria-label="Next photograph"
                className="absolute right-0 z-10 inline-flex h-12 w-12 items-center justify-center rounded-sm border border-white/20 bg-[#141412]/70 text-white transition-colors duration-150 hover:border-[#C5A059] hover:text-[#C5A059] sm:right-2"
              >
                <ChevronRight className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="text-center text-xs text-white/60">
            Use arrow keys to navigate · Press Esc to close
          </div>
        </div>
      )}
    </section>
  );
}
