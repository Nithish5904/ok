"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function ImageGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [active, setActive] = React.useState(0);
  const [fullscreen, setFullscreen] = React.useState(false);
  const safe = images.length ? images : ["/placeholder.jpg"];

  const next = () => setActive((a) => (a + 1) % safe.length);
  const prev = () => setActive((a) => (a - 1 + safe.length) % safe.length);

  React.useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  return (
    <>
      <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[460px] rounded-2xl overflow-hidden">
        {/* Hero */}
        <button
          onClick={() => setFullscreen(true)}
          className="relative col-span-4 sm:col-span-2 row-span-2 group overflow-hidden bg-muted"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
            >
              <Image
                src={safe[active]}
                alt={`${title} - ${active + 1}`}
                fill
                priority
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute top-4 left-4">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-xs">
              {active + 1} / {safe.length}
            </div>
          </div>
          <div className="absolute bottom-4 right-4 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
            <Expand className="h-3 w-3" />
            View fullscreen
          </div>
        </button>

        {/* Thumbnails (4 mosaic) */}
        {[1, 2, 3, 4].map((offset, idx) => {
          const img = safe[(active + offset) % safe.length];
          return (
            <button
              key={idx}
              onClick={() => setActive((active + offset) % safe.length)}
              className="hidden sm:block relative overflow-hidden bg-muted group"
            >
              <Image
                src={img}
                alt={`${title} thumb ${idx + 1}`}
                fill
                sizes="20vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
            </button>
          );
        })}
      </div>

      {/* Thumbnail strip */}
      {safe.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {safe.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                "relative shrink-0 h-16 w-24 rounded-lg overflow-hidden ring-2 transition-all",
                i === active
                  ? "ring-gold-500 scale-105"
                  : "ring-transparent opacity-70 hover:opacity-100",
              )}
            >
              <Image src={src} alt={`thumb ${i}`} fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen viewer */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          >
            <button
              onClick={() => setFullscreen(false)}
              className="absolute top-6 right-6 h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={prev}
              className="absolute left-6 h-12 w-12 inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={next}
              className="absolute right-6 h-12 w-12 inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative w-[92vw] h-[85vh]"
            >
              <Image
                src={safe[active]}
                alt={`${title} fullscreen ${active + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
            <div className="absolute bottom-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-sm">
              {active + 1} / {safe.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
