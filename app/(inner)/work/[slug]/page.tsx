"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useState } from "react";
import { projects } from "@/data/projects";
import Lightbox from "@/components/Lightbox";

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const otherProjects = projects
    .filter((p) => p.slug !== project.slug)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

  return (
    <>
      <article className="w-full py-12 md:py-10" style={{ paddingLeft: "120px", paddingRight: "120px" }}>
        {/* Header */}
        <header className="mb-16 md:mb-8">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-light tracking-[0.2em] uppercase">
            {project.title}
          </h1>
          <div className="mt-4 flex items-center gap-4 text-[11px] tracking-[0.15em] text-neutral-400 uppercase">
            <span>{project.category}</span>
            <span>—</span>
            <span>{project.year}</span>
          </div>
          <p className="mt-8 text-lg leading-relaxed text-neutral-600">
            {project.description}
          </p>
        </header>

        {/* Images cliquables */}
        <div className="space-y-4 md:space-y-8">
          {project.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setLightboxIndex(index)}
              className="block w-full relative aspect-[16/10] bg-neutral-100 overflow-hidden cursor-zoom-in group"
            >
              <Image
                src={image}
                alt={`${project.title} — Image ${index + 1}`}
                fill
                className="object-cover transition-opacity duration-300 group-hover:opacity-90"
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
            </button>
          ))}
        </div>

        {/* You may also like */}
        {otherProjects.length > 0 && (
          <section className="mt-24 md:mt-32">
            <h2 className="text-[11px] font-medium tracking-[0.2em] uppercase text-neutral-400 mb-12">
              You may also like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {otherProjects.map((p) => (
                <Link key={p.slug} href={`/work/${p.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <div className="relative aspect-[4/3] w-full bg-neutral-100">
                      <Image
                        src={p.coverImage}
                        alt={p.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    </div>
                  </div>
                  <h3 className="mt-3 text-[10px] font-medium tracking-[0.15em] uppercase">
                    {p.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back to top */}
        <div className="mt-24 text-center">
          <a
            href="#"
            className="inline-block text-[11px] tracking-[0.2em] text-neutral-400 transition-opacity duration-300 hover:opacity-50"
          >
            ↑ BACK TO TOP
          </a>
        </div>
      </article>

      {lightboxIndex !== null && (
        <Lightbox
          images={project.images}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
