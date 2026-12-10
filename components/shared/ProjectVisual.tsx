import Image from "next/image";
import { projects } from "@/lib/data/projects";
import { ProjectArt } from "@/components/shared/ProjectArt";

/** The one picture of a project: a framed capture of its public site, else its illustration. */
export function ProjectVisual({ slug, className = "", sizes, priority }: { slug: string; className?: string; sizes?: string; priority?: boolean }) {
  const shot = projects.find((p) => p.slug === slug)?.shot;

  return (
    <div className={`relative flex aspect-[16/10] flex-col overflow-hidden ${className}`}>
      {shot ? (
        <>
          <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5 border-b-2 border-foreground bg-background px-3 py-1.5 text-foreground">
            <span className="size-2 rounded-full bg-accent" />
            <span className="size-2 rounded-full bg-accent-300" />
            <span className="size-2 rounded-full bg-foreground" />
            <span className="ml-2 truncate font-mono text-[11px] leading-none">{shot.domain}</span>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image src={`/projects/${slug}.webp`} alt={shot.alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
          </div>
        </>
      ) : (
        <ProjectArt slug={slug} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}
