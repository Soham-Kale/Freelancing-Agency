import Image from "next/image";
import type { Project } from "@/lib/data/projects";

/** 3D preview image for a project. Replace project.image with real screenshots when available. */
export function ProjectThumb({
  project,
  sizes = "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw",
}: {
  project: Project;
  sizes?: string;
}) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0d1130]">
      <Image
        src={project.image}
        alt={`Preview of the ${project.name}${project.placeholder ? " sample project" : ""}`}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}
