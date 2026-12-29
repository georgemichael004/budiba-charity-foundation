import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GALLERY_CATEGORIES, GALLERY_IMAGES } from "../data/gallery";

const PAGE_SIZE = 12;

/**
 * Clean fallback thumbnail when an image is unavailable or fails to load,
 * preserving the uniform 4:3 grid geometry with zero broken <img> icons.
 */
function GalleryThumbnail({ item, onOpen, buttonRef }) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onOpen}
      aria-label={`View photo: ${item.caption || item.alt} (${item.category})`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-bg-surface p-1.5 text-left transition-all duration-200 hover:border-brand-forest/50 hover:shadow-[0_8px_24px_-16px_rgba(22,36,27,0.28)] cursor-pointer"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-bg-tint-earth">
        {!failed ? (
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-4 text-center text-ink-secondary">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-brand-forest/60"
            >
              <rect
                x="3.5"
                y="5"
                width="17"
                height="14"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle cx="9" cy="10" r="1.5" fill="currentColor" />
              <path
                d="M4.5 17L9.5 12.5L13 15.5L16 13L19.5 16.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.06em] text-brand-forest">
              {item.category}
            </span>
            <span className="text-[0.72rem] leading-snug text-ink-secondary line-clamp-2">
              {item.caption || "Field photo from Iganga District"}
            </span>
          </div>
        )}

        {/* Calm category pill revealed subtly on hover/focus */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-2 inline-flex items-center rounded-full border border-ink-inverse/20 bg-ink-primary/75 px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink-inverse opacity-0 backdrop-blur-xs transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {item.category}
        </span>
      </div>
    </button>
  );
}

/**
 * Accessible native <dialog> lightbox viewer for full-size field photos.
 * Supports Escape, ArrowLeft/ArrowRight navigation, backdrop click dismiss,
 * overscroll-behavior scroll containment, and focus return to the trigger thumbnail.
 */
function LightboxModal({ items, activeIndex, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [imageError, setImageError] = useState(false);

  const isOpen = activeIndex !== null && Boolean(items[activeIndex]);
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setImageError(false);
  }, [activeIndex, currentItem?.src]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus({ preventScroll: true });
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Intercept native Escape cancel event & support ArrowLeft / ArrowRight navigation
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    const handleCancel = (event) => {
      event.preventDefault();
      onClose();
    };

    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onNavigate(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onNavigate(1);
      }
    };

    dialog.addEventListener("cancel", handleCancel);
    dialog.addEventListener("keydown", handleKeyDown);
    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      dialog.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onNavigate]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={
        currentItem
          ? `Field photo viewer: ${currentItem.category}`
          : "Field photo viewer"
      }
      onClick={handleBackdropClick}
      className="bcf-lightbox"
    >
      {currentItem && (
        <div className="mx-auto flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-ink-inverse/15 bg-[#16241B] text-ink-inverse shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
          {/* Top Bar: Category Badge, Counter & Close Button */}
          <div className="flex items-center justify-between gap-3 border-b border-ink-inverse/12 px-4 py-3 sm:px-5">
            <div className="flex flex-wrap items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-harvest/20 px-3 py-1 text-xs font-semibold text-[#F6C88B]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
                />
                {currentItem.category}
              </span>
              <span className="bcf-tabular text-xs font-medium text-ink-inverse/75">
                {activeIndex + 1} / {items.length}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close photo viewer"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-ink-inverse/20 bg-ink-inverse/8 text-ink-inverse transition-colors duration-150 hover:bg-ink-inverse/18 cursor-pointer"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Image Stage */}
          <div className="relative flex min-h-[260px] items-center justify-center bg-[#0F1A13] p-3 sm:p-5">
            {!imageError ? (
              <img
                src={currentItem.src}
                alt={currentItem.alt}
                decoding="async"
                onError={() => setImageError(true)}
                className="max-h-[68svh] w-auto max-w-full rounded-lg object-contain"
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 py-16 text-center text-ink-inverse/80">
                <p className="text-sm font-semibold">
                  Photo currently unavailable
                </p>
                <p className="text-xs text-ink-inverse/65 max-w-sm">
                  {currentItem.caption || currentItem.alt}
                </p>
              </div>
            )}
          </div>

          {/* Caption & Previous / Next Controls */}
          <div className="flex flex-col gap-3 border-t border-ink-inverse/12 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-sm leading-relaxed text-ink-inverse/90 max-w-2xl">
              {currentItem.caption || currentItem.alt}
            </p>

            {items.length > 1 && (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate(-1)}
                  aria-label="Previous photo"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-ink-inverse/20 bg-ink-inverse/8 px-3.5 text-sm font-semibold text-ink-inverse transition-colors duration-150 hover:bg-ink-inverse/18 cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M10 3.5L5.5 8L10 12.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  aria-label="Next photo"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-ink-inverse/20 bg-ink-inverse/8 px-3.5 text-sm font-semibold text-ink-inverse transition-colors duration-150 hover:bg-ink-inverse/18 cursor-pointer"
                >
                  <span>Next</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M6 3.5L10.5 8L6 12.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

/**
 * Field Gallery section showcasing real documentary photos from Iganga District,
 * with category filters, 12-per-page progressive loading, and an accessible lightbox.
 */
export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const thumbnailRefs = useRef({});
  const lastTriggerIdRef = useRef(null);

  // Precompute counts per category for filter pills
  const categoryCounts = useMemo(() => {
    const counts = { All: GALLERY_IMAGES.length };
    for (const category of GALLERY_CATEGORIES) {
      if (category !== "All") {
        counts[category] = GALLERY_IMAGES.filter(
          (img) => img.category === category
        ).length;
      }
    }
    return counts;
  }, []);

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  const visibleImages = useMemo(
    () => filteredImages.slice(0, visibleCount),
    [filteredImages, visibleCount]
  );

  const remainingCount = Math.max(0, filteredImages.length - visibleImages.length);

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
    setLightboxIndex(null);
  };

  const handleOpenLightbox = (index, itemId) => {
    lastTriggerIdRef.current = itemId;
    setLightboxIndex(index);
  };

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
    const triggerId = lastTriggerIdRef.current;
    if (triggerId) {
      requestAnimationFrame(() => {
        thumbnailRefs.current[triggerId]?.focus();
      });
    }
  }, []);

  const handleNavigateLightbox = useCallback(
    (direction) => {
      setLightboxIndex((prev) => {
        if (prev === null || filteredImages.length === 0) return null;
        return (prev + direction + filteredImages.length) % filteredImages.length;
      });
    },
    [filteredImages.length]
  );

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 border-b border-border-subtle bg-bg-tint-earth/45"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] text-brand-forest">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
              />
              <span>FROM THE FIELD • IGANGA DISTRICT</span>
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary leading-[1.18] sm:text-4xl"
            >
              Moments of Community Transformation
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-ink-secondary">
              Authentic documentary photos from classrooms, family farms,
              vocational circles, water points, and tree-planting days across
              Iganga District.
            </p>
          </div>

          <p
            aria-live="polite"
            className="bcf-tabular text-xs font-semibold text-ink-secondary"
          >
            Showing {visibleImages.length} of {filteredImages.length} field{" "}
            {filteredImages.length === 1 ? "photo" : "photos"}
          </p>
        </div>

        {/* Accessible Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter gallery photos by program"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count = categoryCounts[category] ?? 0;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectCategory(category)}
                className={[
                  "inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-150 cursor-pointer",
                  isActive
                    ? "border-brand-forest bg-brand-forest text-ink-inverse shadow-[0_2px_8px_rgba(27,94,58,0.16)]"
                    : "border-border-subtle bg-bg-surface text-ink-secondary hover:border-brand-forest/45 hover:text-brand-forest",
                ].join(" ")}
              >
                <span>{category}</span>
                <span
                  className={[
                    "bcf-tabular inline-flex min-w-[1.5rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[0.7rem] font-bold",
                    isActive
                      ? "bg-ink-inverse/18 text-ink-inverse"
                      : "bg-bg-tint-earth text-ink-primary",
                  ].join(" ")}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Uniform 4:3 Responsive Photo Grid */}
        {visibleImages.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {visibleImages.map((item, idx) => (
              <GalleryThumbnail
                key={item.id}
                item={item}
                buttonRef={(el) => {
                  thumbnailRefs.current[item.id] = el;
                }}
                onOpen={() => handleOpenLightbox(idx, item.id)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-border-subtle bg-bg-surface p-10 text-center text-sm text-ink-secondary">
            No field photos are currently listed under {activeCategory}.
          </div>
        )}

        {/* Load More Photos (+12 per click) */}
        {remainingCount > 0 && (
          <div className="mt-8 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-brand-forest/35 bg-bg-surface px-6 py-3 text-sm font-semibold text-brand-forest transition-colors duration-150 hover:border-brand-forest hover:bg-brand-forest hover:text-ink-inverse cursor-pointer"
            >
              <span>Load More Photos</span>
              <span className="bcf-tabular text-xs opacity-85">
                (+{Math.min(PAGE_SIZE, remainingCount)} of {remainingCount}{" "}
                remaining)
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Native <dialog> Full-Screen Lightbox */}
      <LightboxModal
        items={filteredImages}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />
    </section>
  );
}
