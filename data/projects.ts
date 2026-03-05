export type Project = {
  slug: string;
  title: string;
  year: number;
  category: string;
  description: string;
  coverImage: string;
  images: string[];
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "PROJECT ONE",
    year: 2025,
    category: "Graphic Design",
    description:
      "A comprehensive brand identity project exploring minimalism and modern aesthetics. This work focuses on clean lines, bold typography, and a restrained color palette to create a timeless visual language.",
    coverImage: "/images/project-one/cover.jpg",
    images: [
      "/images/project-one/1.jpg",
      "/images/project-one/2.jpg",
      "/images/project-one/3.jpg",
    ],
    tags: ["branding", "identity"],
  },
  {
    slug: "project-two",
    title: "PROJECT TWO",
    year: 2024,
    category: "Art Direction",
    description:
      "Editorial art direction for a contemporary fashion publication. The project bridges the gap between high fashion and accessible design through bold visual storytelling and thoughtful layout composition.",
    coverImage: "/images/project-two/cover.jpg",
    images: [
      "/images/project-two/1.jpg",
      "/images/project-two/2.jpg",
      "/images/project-two/3.jpg",
    ],
    tags: ["editorial", "fashion"],
  },
  {
    slug: "project-three",
    title: "PROJECT THREE",
    year: 2024,
    category: "Packaging Design",
    description:
      "Sustainable packaging design for an artisanal skincare brand. Every element was carefully considered to reflect the brand's commitment to simplicity, nature, and quality craftsmanship.",
    coverImage: "/images/project-three/cover.jpg",
    images: [
      "/images/project-three/1.jpg",
      "/images/project-three/2.jpg",
      "/images/project-three/3.jpg",
    ],
    tags: ["packaging", "sustainable"],
  },
  {
    slug: "project-four",
    title: "PROJECT FOUR",
    year: 2023,
    category: "Typography",
    description:
      "An experimental typography project that explores the boundaries between legibility and artistic expression. Custom letterforms were designed to evoke emotion and create visual rhythm.",
    coverImage: "/images/project-four/cover.jpg",
    images: [
      "/images/project-four/1.jpg",
      "/images/project-four/2.jpg",
    ],
    tags: ["typography", "experimental"],
  },
];

export const photos: string[] = [
  "/images/photography/1.jpg",
  "/images/photography/2.jpg",
  "/images/photography/3.jpg",
  "/images/photography/4.jpg",
  "/images/photography/5.jpg",
  "/images/photography/6.jpg",
  "/images/photography/7.jpg",
  "/images/photography/8.jpg",
  "/images/photography/9.jpg",
];

/** Collect every image (cover + detail) from all projects */
export function getAllProjectImages(): string[] {
  const images: string[] = [];
  for (const p of projects) {
    images.push(p.coverImage);
    images.push(...p.images);
  }
  return images;
}
