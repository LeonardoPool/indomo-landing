import { Reveal } from "@/components/animations/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FEATURED_PROJECTS } from "@/data/projects";

export function FeaturedProjectsSection() {
  const [primaryProject, ...secondaryProjects] = FEATURED_PROJECTS;

  return (
    <section
      id="proyectos"
      aria-labelledby="featured-projects-heading"
      className="indomo-section bg-surface-tint-soft"
    >
      <div className="indomo-container">
        <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-eyebrow mb-3">EXPLORA</p>
            <h2
              id="featured-projects-heading"
              className="type-section-h3 text-ink-primary"
            >
              Proyectos Destacados
            </h2>
          </div>
          <p className="type-body-lg text-ink-muted lg:col-span-5">
            Descubre los desarrollos que están redefiniendo el paisaje urbano en
            Yucatán y como Indomo lleva más allá el desarrollo inmobiliario
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {primaryProject ? (
            <Reveal direction="left" className="h-full">
              <ProjectCard project={primaryProject} />
            </Reveal>
          ) : null}

          <div className="flex flex-col gap-5">
            {secondaryProjects.map((project) => (
              <Reveal key={project.id} direction="left">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
