"use client";

import { useCallback, useEffect, useState } from "react";

type Photo = { id: string; title: string | null; file_url: string; category: string | null };

export default function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(() => setIndex((i) => (i === null ? null : (i + 1) % photos.length)), [photos.length]);
  const prev = useCallback(() => setIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, next, prev]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((p, i) => (
          <button key={p.id} type="button" onClick={() => setIndex(i)} className="group relative aspect-square overflow-hidden rounded-sm bg-charcoal/10">
            <img src={p.file_url} alt={p.title ?? "NovaRise Africa photo"} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
        ))}
      </div>

      {current && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" onClick={close} role="dialog" aria-modal="true" aria-label="Photo viewer">
          <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 rounded-full border border-white/30 px-4 py-2 text-sm text-white">Close</button>

          {photos.length > 1 && (
            <button type="button" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous photo" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 px-4 py-3 text-sm text-white">Prev</button>
          )}

          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={current.file_url} alt={current.title ?? "NovaRise Africa photo"} className="max-h-[78vh] w-auto max-w-full object-contain" />
            {current.title && <figcaption className="mt-3 text-center text-sm text-white/80">{current.title}</figcaption>}
          </figure>

          {photos.length > 1 && (
            <button type="button" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next photo" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 px-4 py-3 text-sm text-white">Next</button>
          )}

          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-white/60">{(index ?? 0) + 1} / {photos.length}</p>
        </div>
      )}
    </>
  );
}