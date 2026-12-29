import { Reveal } from "@/components/animations/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { ProjectItem } from "@/data/projects";

export interface DevelopmentRecommendedProps {
  projects: readonly ProjectItem[];
}

export function DevelopmentRecommended({
  projects,
}: DevelopmentRecommendedProps) {
  if (projects.length === 0) return null;

  return (
    <section
      aria-labelledby="recommended-heading"
      className="indomo-section bg-surface-white"
    >
      <div className="indomo-container">
        <div className="mx-auto mb-10 max-w-2xl text-center lg:mb-12">
          <p className="type-eyebrow mb-3">Recomendados</p>
          <h2
            id="recommended-heading"
            className="type-section-h3 text-ink-primary"
          >
            Descubre Desarrollos Que Pueden Interesarte
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <Reveal key={project.id} direction="left">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
