"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

interface LightboxProps {
  images: string[];
  initialIndex?: number;
  onClose: () => void;
}

export default function Lightbox({
  images,
  initialIndex = 0,
  onClose,
}: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);

  const goNext = useCallback(() => {
    setZoomed(false);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setZoomed(false);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, goNext, goPrev]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Bouton fermer */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 z-20 w-9 h-9 flex items-center justify-center text-white text-2xl leading-none transition-opacity duration-200 hover:opacity-60"
        aria-label="Fermer"
      >
        &times;
      </button>

      {/* Compteur */}
      <div className="absolute top-6 left-6 text-[11px] tracking-[0.15em] text-white/50">
        {currentIndex + 1} / {images.length}
      </div>

      {/* Prev */}
      {images.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); goPrev(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white text-2xl px-3 py-4 transition-opacity duration-200 hover:opacity-60"
          aria-label="Précédent"
        >
          &#8592;
        </button>
      )}

      {/* Image + zoom */}
      <div
        className={`relative transition-all duration-300 ${
          zoomed
            ? "w-screen h-screen cursor-zoom-out"
            : "w-[85vw] h-[85vh] cursor-zoom-in"
        }`}
        onClick={(e) => { e.stopPropagation(); setZoomed((z) => !z); }}
      >
        <Image
          src={images[currentIndex]}
          alt={`Photo ${currentIndex + 1}`}
          fill
          className={`transition-all duration-300 ${
            zoomed ? "object-cover" : "object-contain"
          }`}
          sizes="100vw"
          priority
        />
      </div>

      {/* Next */}
      {images.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); goNext(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white text-2xl px-3 py-4 transition-opacity duration-200 hover:opacity-60"
          aria-label="Suivant"
        >
          &#8594;
        </button>
      )}
    </div>
  );
}
