"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { getAllProjectImages } from "@/data/projects";

export default function Home() {
  const images = useMemo(() => {
    const all = getAllProjectImages();
    // Shuffle once
    return all.sort(() => Math.random() - 0.5);
  }, []);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 300); // 0.2s
    return () => clearInterval(interval);
  }, [images]);

  return (
    <Link href="/work" className="block">
      <main className="flex min-h-screen flex-col items-center justify-center px-6 gap-10">
        {/* Name + subtitle */}
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-[0.3em] uppercase">
            LUCAS WALSON
          </h1>
          <p className="mt-4 md:mt-6 text-[11px] md:text-xl font-light tracking-[0.3em] uppercase text-neutral-400">
            GRAPHIC DESIGNER + ART DIRECTOR
          </p>
        </div>

        {/* Slideshow */}
        {images.length > 0 && (
          <div className="relative w-full max-w-2xl aspect-[16/10] overflow-hidden">
            <Image
              key={index}
              src={images[index]}
              alt="Portfolio preview"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
              priority
            />
          </div>
        )}
      </main>
    </Link>
  );
}
