import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Trash2, X } from 'lucide-react';
import { GalleryCategory, GalleryItem } from '../types/portfolio';

interface GallerySectionProps {
  items: GalleryItem[];
  onAddPhoto: (item: GalleryItem) => void;
  onRemovePhoto: (id: string) => void;
}

const CATEGORIES: Array<'All' | GalleryCategory> = [
  'All',
  'Academic Spaces',
  'Teaching & Seminars',
  'Research',
  'Conferences',
];

export default function GallerySection({
  items,
  onAddPhoto,
  onRemovePhoto,
}: GallerySectionProps) {
  const [filter, setFilter] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const uploadRef = useRef<HTMLInputElement>(null);

  const visibleItems =
    filter === 'All' ? items : items.filter((item) => item.category === filter);

  const handleClose = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((curr) => {
      if (curr === null) return null;
      return (curr - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((curr) => {
      if (curr === null) return null;
      return (curr + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const cleanTitle = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
        onAddPhoto({
          id: `user-${Date.now()}`,
          title: cleanTitle || 'Academic Event Photograph',
          category: filter === 'All' ? 'Teaching & Seminars' : filter,
          caption: 'Uploaded academic memory added directly to the portfolio gallery.',
          dateLabel: 'Uploaded Photo',
          src: reader.result,
          isUserUploaded: true,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-[#F1EFE9]/65 dark:bg-[#0B192C]/55 border-b border-[#E4DFD4] dark:border-[#1E3452]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#D4CEC0] dark:border-[#1E3452]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#0E6B6E] dark:text-[#2CA6A4]">
              Visual Archive
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-tight text-[#0B192C] dark:text-[#F5F2EA]">
              Academic Gallery &amp; Moments
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4A596C] dark:text-[#A9B8CA]">
              Curated editorial visuals honoring scholarly spaces, conferences, and research. Add
              verified photographs from workshops, faculty programmes, and events anytime.
            </p>
          </div>

          <div>
            <input
              ref={uploadRef}
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="sr-only"
              aria-label="Add photograph to gallery"
            />
            <button
              type="button"
              onClick={() => uploadRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-md border border-[#0B192C]/30 dark:border-[#D4B475]/50 px-4 py-2.5 text-xs font-medium text-[#0B192C] dark:text-[#F5F2EA] hover:border-[#0E6B6E] hover:text-[#0E6B6E] dark:hover:border-[#D4B475] dark:hover:text-[#D4B475] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Photograph
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div
          className="mt-6 flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter gallery images"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0B192C] dark:bg-[#D4B475] text-[#F8F6F1] dark:text-[#081322]'
                    : 'text-[#3E4C5E] dark:text-[#B4C0CF] hover:bg-[#E4DFD4]/60 dark:hover:bg-[#0F2038]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Editorial Bento / Masonry Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => {
            const isFeature = filter === 'All' && idx === 1;
            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
                className={`group relative overflow-hidden border border-[#D4CEC0] dark:border-[#1E3452] bg-[#FCFBF8] dark:bg-[#0F2038] ${
                  isFeature ? 'lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full text-left cursor-pointer focus-visible:outline-offset-[-2px]"
                  aria-label={`View ${item.title} in fullscreen`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#0B192C] ${
                      isFeature ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="p-5 flex items-baseline justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium tracking-wider uppercase text-[#0E6B6E] dark:text-[#2CA6A4]">
                        {item.category} · {item.dateLabel}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-[#0B192C] dark:text-[#F5F2EA] truncate">
                        {item.title}
                      </h3>
                    </div>
                  </figcaption>
                </button>

                {item.isUserUploaded && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemovePhoto(item.id);
                    }}
                    aria-label={`Remove ${item.title}`}
                    className="absolute top-3 right-3 rounded-md bg-[#0B192C]/80 p-2 text-[#F8F6F1] opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-[#8B2635] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#060E1A]/94 p-4 sm:p-8 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-md border border-[#F5F2EA]/25 text-[#F5F2EA] hover:bg-[#F5F2EA]/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {visibleItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-md border border-[#F5F2EA]/25 bg-[#081322]/60 text-[#F5F2EA] hover:bg-[#F5F2EA]/15 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-md border border-[#F5F2EA]/25 bg-[#081322]/60 text-[#F5F2EA] hover:bg-[#F5F2EA]/15 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl"
            >
              <div className="overflow-hidden border border-[#F5F2EA]/15 bg-[#0B192C]">
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-full object-contain mx-auto"
                />
              </div>
              <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-[#F5F2EA]">
                <div>
                  <p className="text-xs tracking-wider uppercase text-[#D4B475]">
                    {activeItem.category} · {activeItem.dateLabel}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold">{activeItem.title}</h3>
                  <p className="mt-1 text-sm text-[#B4C0CF] max-w-2xl">{activeItem.caption}</p>
                </div>
                <p className="font-mono text-xs tabular-nums text-[#9EB0C5] shrink-0">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(visibleItems.length).padStart(2, '0')}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
