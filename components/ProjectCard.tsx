import Image from "next/image";
import Link from "next/link";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/work/${project.slug}`} className="group block relative overflow-hidden" style={{ height: "50vh", minHeight: "260px" }}>
      {/* Image */}
      <Image
        src={project.coverImage}
        alt={project.title}
        fill
        className="object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:opacity-50"
        sizes="(max-width: 768px) 100vw, 50vw"
      />

      {/* Overlay hover : titre + description en bas à droite */}
      <div className="absolute inset-0 flex flex-col items-end justify-end p-6 md:p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase text-black leading-none text-right">
          {project.title}
        </h2>
        <span className="mt-3 text-sm md:text-base font-semibold tracking-[0.08em] uppercase text-black text-right">
          {project.category}&nbsp;&nbsp;—&nbsp;&nbsp;{project.year}
        </span>
      </div>
    </Link>
  );
}
