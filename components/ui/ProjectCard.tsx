import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

export interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const cardInner = (
    <article
      className={cn(
        "group relative flex w-full flex-col justify-between overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-charcoal p-6 sm:p-8",
        project.featuredTall
          ? "min-h-[420px] lg:h-[638px]"
          : "min-h-[290px] lg:h-[309px]",
        className,
      )}
    >
      <Image
        src={project.imageUrl}
        alt={project.imageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />

      {/* Bottom dark gradient matching Framer .overlay / .overlay-2 / .overlay-4 */}
      <div
        aria-hidden="true"
        className="indomo-overlay-card pointer-events-none absolute inset-x-0 bottom-0 h-[257px]"
      />

      {/* Top badge */}
      <div className="relative z-10 flex items-start justify-start">
        <span className="inline-flex items-center rounded-[var(--indomo-radius-pill)] bg-surface-white px-4 py-1.5 text-sm font-medium leading-[1.4] text-ink-primary">
          {project.badge}
        </span>
      </div>

      {/* Bottom details */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 pt-12">
        <div className="max-w-md">
          <h3 className="type-section-h3 text-ink-inverse">{project.title}</h3>
          {project.description ? (
            <p className="mt-2 text-base font-medium leading-[1.6] text-ink-inverse/90">
              {project.description}
            </p>
          ) : null}
        </div>

        {project.lotsCount ? (
          <div className="text-left sm:text-right">
            <p className="text-base font-medium text-ink-inverse/90">
              {project.lotsLabel ?? "Lotes"}
            </p>
            <p className="type-hero-h1 text-ink-inverse">{project.lotsCount}</p>
          </div>
        ) : project.ctaLabel ? (
          <span className="inline-flex shrink-0 items-center rounded-[var(--indomo-radius-control)] bg-surface-white px-5 py-3 text-sm font-medium text-ink-primary transition-colors group-hover:bg-white/90">
            {project.ctaLabel}
          </span>
        ) : null}
      </div>
    </article>
  );

  if (project.href) {
    return (
      <Link
        href={project.href}
        className="indomo-focus-ring block rounded-[var(--indomo-radius-card)]"
      >
        {cardInner}
      </Link>
    );
  }

  return cardInner;
}
