"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "@/components/ui/Icons";

interface GalleryProps {
  images: string[];
  title: string;
}

function ZoomIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35M11 8v6M8 11h6" />
    </svg>
  );
}

export function Gallery({ images, title }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [thumbOffset, setThumbOffset] = useState(0);
  const [maxThumbOffset, setMaxThumbOffset] = useState(0);
  const thumbViewportRef = useRef<HTMLDivElement>(null);
  const thumbTrackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const safeIndex = images.length > 0 ? index % images.length : 0;
  const canScrollLeft = thumbOffset > 2;
  const canScrollRight = thumbOffset < maxThumbOffset - 2;

  const clampOffset = (value: number) => Math.min(maxThumbOffset, Math.max(0, value));

  const scrollThumbsBy = (direction: "prev" | "next") => {
    const viewportWidth = thumbViewportRef.current?.clientWidth ?? 300;
    const step = Math.round(viewportWidth * 0.55);
    setThumbOffset((current) =>
      clampOffset(direction === "next" ? current + step : current - step),
    );
  };

  const handleThumbWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (maxThumbOffset <= 0) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta === 0) return;
    e.preventDefault();
    setThumbOffset((current) => clampOffset(current + delta));
  };

  useEffect(() => {
    const measure = () => {
      const viewport = thumbViewportRef.current;
      const track = thumbTrackRef.current;
      if (!viewport || !track) return;
      const nextMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxThumbOffset(nextMax);
      setThumbOffset((current) => Math.min(nextMax, Math.max(0, current)));
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (thumbViewportRef.current) observer.observe(thumbViewportRef.current);
    if (thumbTrackRef.current) observer.observe(thumbTrackRef.current);
    return () => observer.disconnect();
  }, [images.length]);

  useEffect(() => {
    const viewport = thumbViewportRef.current;
    const track = thumbTrackRef.current;
    if (!viewport || !track) return;
    const activeThumb = track.children[safeIndex] as HTMLElement | undefined;
    if (!activeThumb) return;

    const thumbLeft = activeThumb.offsetLeft;
    const thumbRight = thumbLeft + activeThumb.offsetWidth;
    const visibleWidth = viewport.clientWidth;

    setThumbOffset((current) => {
      if (thumbLeft < current) {
        return Math.max(0, thumbLeft);
      }
      if (thumbRight > current + visibleWidth) {
        return Math.min(maxThumbOffset, thumbRight - visibleWidth);
      }
      return current;
    });
  }, [safeIndex, maxThumbOffset]);

  const resetZoom = () => {
    setZoomed(false);
    setOrigin({ x: 50, y: 50 });
  };

  const prev = () => {
    resetZoom();
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const next = () => {
    resetZoom();
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  const openLightbox = () => {
    resetZoom();
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    resetZoom();
    setLightboxOpen(false);
  };

  const getRelativeOrigin = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };

  const handleImageClick = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    if (zoomed) {
      resetZoom();
    } else {
      setOrigin(getRelativeOrigin(e));
      setZoomed(true);
    }
  };

  const handleImageMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!zoomed) return;
    setOrigin(getRelativeOrigin(e));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setZoomed(false);
        setOrigin({ x: 50, y: 50 });
        setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
      } else if (e.key === "ArrowRight") {
        setZoomed(false);
        setOrigin({ x: 50, y: 50 });
        setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
      } else if (e.key === "Escape" && lightboxOpen) {
        e.stopPropagation();
        setZoomed(false);
        setOrigin({ x: 50, y: 50 });
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [images.length, lightboxOpen]);

  if (images.length === 0) return null;

  return (
    <div className="space-y-3 select-none">
      {/* Main image stage: all images share the same direct URL so switching is instant */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-sea-950 sm:aspect-[16/9]">
        {images.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={src}
            alt={`${title} — photo ${i + 1} of ${images.length}`}
            loading="eager"
            decoding="sync"
            draggable={false}
            aria-hidden={i !== safeIndex}
            className={`pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center ${
              i === safeIndex ? "z-[1] opacity-100" : "z-0 opacity-0"
            }`}
          />
        ))}

        {/* Clickable transparent overlay to open Zoom Lightbox */}
        <button
          type="button"
          onClick={openLightbox}
          aria-label={`Zoom ${title} photo ${safeIndex + 1}`}
          className="absolute inset-0 z-10 cursor-zoom-in bg-transparent focus:outline-none"
        />

        {/* Zoom button badge */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openLightbox();
          }}
          aria-label="Open zoomed photo viewer"
          className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-ink-900/80 px-3 py-1.5 text-xs font-semibold leading-none text-white shadow-sm backdrop-blur-xs transition hover:bg-ink-900"
        >
          <ZoomIcon className="h-3.5 w-3.5" />
          <span>Zoom</span>
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink-900 shadow-md transition hover:bg-white active:scale-95"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
              className={`absolute top-1/2 right-3 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full shadow-md transition active:scale-95 ${
                safeIndex < images.length - 1
                  ? "bg-coral-500 text-white hover:bg-coral-600"
                  : "bg-white/95 text-ink-900 hover:bg-white"
              }`}
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
            <span className="pointer-events-none absolute right-3 bottom-3 z-20 rounded-full bg-ink-900/80 px-3 py-1 text-xs font-semibold leading-none text-white backdrop-blur-xs">
              {safeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails (Framer Motion animated horizontal track) */}
      {images.length > 1 && (
        <div className="relative flex items-center gap-0 sm:gap-2">
          <button
            type="button"
            disabled={!canScrollLeft}
            onClick={() => scrollThumbsBy("prev")}
            aria-label="Scroll thumbnails left"
            className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border transition active:scale-95 sm:flex ${
              canScrollLeft
                ? "border-sea-900/15 bg-white text-ink-900 shadow-xs hover:bg-sea-50"
                : "border-sea-900/10 bg-sand-100 text-ink-300 opacity-50"
            }`}
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>

          <div
            ref={thumbViewportRef}
            onWheel={handleThumbWheel}
            className="min-w-0 flex-1 overflow-hidden py-1"
          >
            <motion.div
              ref={thumbTrackRef}
              drag={maxThumbOffset > 0 ? "x" : false}
              dragConstraints={{ left: -maxThumbOffset, right: 0 }}
              dragElastic={0.08}
              onDragStart={() => {
                isDraggingRef.current = true;
              }}
              onDragEnd={(_, info) => {
                setThumbOffset((current) =>
                  clampOffset(current - info.offset.x),
                );
                window.setTimeout(() => {
                  isDraggingRef.current = false;
                }, 50);
              }}
              animate={{ x: -thumbOffset }}
              transition={{ type: "spring", stiffness: 320, damping: 34, mass: 0.8 }}
              className={`flex gap-2 sm:gap-3 ${maxThumbOffset > 0 ? "cursor-grab active:cursor-grabbing" : ""}`}
            >
              {images.map((src, i) => {
                const isActive = i === safeIndex;
                return (
                  <motion.button
                    key={`thumb-${src}-${i}`}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      if (isDraggingRef.current) return;
                      setIndex(i);
                    }}
                    aria-label={`View photo ${i + 1}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative aspect-[16/10] w-[calc((100%-1rem)/3)] shrink-0 overflow-hidden rounded-xl border-2 bg-sea-950 transition sm:w-[calc((100%-2.25rem)/4)] ${
                      isActive
                        ? "border-sea-500 opacity-100 ring-2 ring-sea-500/30"
                        : "border-transparent opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${title} thumbnail ${i + 1}`}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      className="pointer-events-none h-full w-full select-none object-cover object-center"
                    />
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          <button
            type="button"
            disabled={!canScrollRight}
            onClick={() => scrollThumbsBy("next")}
            aria-label="Scroll thumbnails right"
            className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border transition active:scale-95 sm:flex ${
              canScrollRight
                ? "border-sea-900/15 bg-white text-ink-900 shadow-xs hover:bg-sea-50"
                : "border-sea-900/10 bg-sand-100 text-ink-300 opacity-50"
            }`}
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Fullscreen Zoom Lightbox: click any point to zoom right there, move mouse to pan */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[70] flex select-none items-center justify-center bg-black/92 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={`Zoomed view of ${title}`}
          >
            {/* Top controls */}
            <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (zoomed) {
                    resetZoom();
                  } else {
                    setOrigin({ x: 50, y: 50 });
                    setZoomed(true);
                  }
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/15 px-4 text-xs font-semibold leading-none text-white backdrop-blur-xs transition hover:bg-white/25"
              >
                <ZoomIcon className="h-4 w-4" />
                <span>{zoomed ? "Reset Zoom" : "Zoom In"}</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
                aria-label="Close zoomed viewer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition hover:bg-white/25"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-4 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition hover:bg-white/25"
                >
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  aria-label="Next photo"
                  className={`absolute top-1/2 right-4 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition ${
                    safeIndex < images.length - 1
                      ? "bg-coral-500 text-white hover:bg-coral-600"
                      : "bg-white/15 text-white backdrop-blur-xs hover:bg-white/25"
                  }`}
                >
                  <ChevronRightIcon className="h-6 w-6" />
                </button>
              </>
            )}

            <div className="relative flex h-[82vh] w-[92vw] max-w-6xl items-center justify-center overflow-hidden rounded-xl">
              <img
                src={images[safeIndex]}
                alt={`${title} — zoomed photo ${safeIndex + 1}`}
                loading="eager"
                decoding="sync"
                draggable={false}
                onClick={handleImageClick}
                onMouseMove={handleImageMouseMove}
                className={`max-h-full max-w-full select-none object-contain transition-transform duration-150 ease-out ${
                  zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                }`}
                style={{
                  transformOrigin: `${origin.x}% ${origin.y}%`,
                  transform: zoomed ? "scale(2.2)" : "scale(1)",
                }}
              />
            </div>

            <span className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold leading-none text-white backdrop-blur-xs">
              {safeIndex + 1} / {images.length} ·{" "}
              {zoomed ? "Move mouse to pan · Click to reset" : "Click anywhere on photo to zoom"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
