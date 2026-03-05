import Image from "next/image";

export const metadata = {
  title: "About — Lucas",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-12 py-12 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
        {/* Portrait */}
        <div className="relative aspect-[3/4] w-full bg-neutral-100">
          <Image
            src="/images/about/portrait.jpg"
            alt="Portrait of Lucas"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        {/* Bio */}
        <div className="md:pt-12">
          <h1 className="text-[11px] font-medium tracking-[0.2em] uppercase text-neutral-400 mb-8">
            About
          </h1>
          <div className="space-y-6 text-sm leading-relaxed text-neutral-600">
            <p>
              Lucas is a graphic designer and art director based in Paris, France.
              With a focus on branding, editorial design, and art direction, his
              work strives for clarity, elegance, and emotional resonance.
            </p>
            <p>
              Drawing inspiration from architecture, photography, and contemporary
              art, Lucas creates visual identities and experiences that are both
              minimal and memorable. Every project begins with a deep understanding
              of the brand&apos;s essence and audience.
            </p>
            <p>
              He has collaborated with clients across fashion, culture, beauty, and
              luxury sectors, bringing a refined aesthetic sensibility and meticulous
              attention to detail to every brief.
            </p>
            <p>
              When not designing, Lucas can be found exploring galleries, shooting
              film photography, or seeking inspiration in everyday objects and
              textures.
            </p>
          </div>

          <div className="mt-12 space-y-3">
            <h2 className="text-[10px] font-medium tracking-[0.2em] uppercase text-neutral-400 mb-4">
              Services
            </h2>
            <ul className="space-y-2 text-xs tracking-wider text-neutral-500">
              <li>Brand Identity</li>
              <li>Art Direction</li>
              <li>Editorial Design</li>
              <li>Packaging Design</li>
              <li>Typography</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
