import type { Project } from "../types";
import { usePortfolioContent } from "../content";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projectPath } from "../lib/routes";
import { memo, useState } from "react";
import { responsiveImage } from "../lib/assets";
import SectionHeading, { sectionShell } from "./SectionHeading";

const CARD_IMAGE_SIZES = "(min-width: 768px) 492px, calc(100vw - 2rem)";
const HOME_PROJECT_COUNT = 5;

interface ProjectsGridProps {
  onProjectClick: (project: Project) => void;
  onViewAll?: () => void;
}

interface ProjectCardProps {
  project: Project;
  highPriority: boolean;
  wide: boolean;
  onProjectClick: (project: Project) => void;
}

function ProjectCard({ project, highPriority, wide, onProjectClick }: ProjectCardProps) {
  // The use-case image is only visible on hover or focus, so load it the first time it is needed.
  const [hoverImageRequested, setHoverImageRequested] = useState(false);
  const [hoverImageReady, setHoverImageReady] = useState(false);
  const image = responsiveImage(project.imageUrl, CARD_IMAGE_SIZES);
  const hoverImage = responsiveImage(project.hoverImageUrl, CARD_IMAGE_SIZES);

  return (
    <a
      href={projectPath(project.id)}
      onClick={(event) => {
        event.preventDefault();
        onProjectClick(project);
      }}
      onPointerEnter={() => setHoverImageRequested(true)}
      onFocus={() => setHoverImageRequested(true)}
      className={`project-grid-item group flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#090b0e]/85 outline-none transition-colors duration-300 hover:border-amber-300/40 focus-visible:ring-2 focus-visible:ring-amber-400/70 ${wide ? "md:col-span-2 md:grid md:grid-cols-[1.1fr_1fr]" : ""}`}
      id={`project-card-${project.id}`}
    >
      <div className={`relative aspect-[16/10] overflow-hidden bg-neutral-900 ${wide ? "md:aspect-auto md:min-h-[300px]" : ""}`}>
        {image.src && (
          <img
            alt={`${project.title} technology workspace`}
            loading="lazy"
            decoding="async"
            fetchPriority={highPriority ? "high" : "auto"}
            width="1200"
            height="1200"
            className={`project-card-base-image absolute inset-0 h-full w-full object-cover ${hoverImageReady ? "group-hover:opacity-0 group-focus:opacity-0" : ""}`}
            {...image}
          />
        )}
        {hoverImageRequested && hoverImage.src && (
          <img
            alt={`${project.title} use case illustration`}
            decoding="async"
            width="1200"
            height="1200"
            className={`project-card-hover-image absolute inset-0 h-full w-full object-cover opacity-0 ${hoverImageReady ? "group-hover:opacity-100 group-focus:opacity-100" : ""}`}
            referrerPolicy="no-referrer"
            onLoad={() => setHoverImageReady(true)}
            {...hoverImage}
          />
        )}
      </div>

      <div className={`flex min-w-0 flex-1 flex-col p-5 ${wide ? "md:justify-center md:p-8" : ""}`}>
        <div className="flex items-baseline justify-between gap-3 font-mono text-xs">
          <span className="min-w-0 text-amber-300">{project.category}</span>
          <span className="shrink-0 tabular-nums text-neutral-400">{project.year}</span>
        </div>
        <h3 className={`mt-3 flex items-start justify-between gap-3 font-display font-semibold leading-tight tracking-tight text-white transition-colors group-hover:text-amber-200 ${wide ? "text-xl md:text-3xl" : "text-xl"}`}>
          <span className="min-w-0 text-balance">{project.title}</span>
          <ArrowUpRight size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-neutral-500 transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-200" />
        </h3>
        <p className={`mt-3 font-sidebar text-[15px] leading-6 text-neutral-300 ${wide ? "line-clamp-3 md:line-clamp-5" : "line-clamp-3"}`}>
          {project.description}
        </p>
        <ul className={`flex flex-wrap gap-2 pt-5 ${wide ? "" : "mt-auto"}`} aria-label="Technologies">
          {project.technologies.slice(0, 4).map((tech) => (
            <li key={tech} className="rounded-md bg-white/[0.07] px-2 py-1 font-mono text-xs text-neutral-200">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
}

function ProjectsGrid({ onProjectClick, onViewAll }: ProjectsGridProps) {
  const { projects } = usePortfolioContent();
  const visibleProjects = onViewAll ? projects.slice(0, HOME_PROJECT_COUNT) : projects;

  return (
    <section id="work" className={sectionShell}>
      <SectionHeading
        as={onViewAll ? "h2" : "h1"}
        title={onViewAll ? "Selected work" : "All projects"}
        description="Products, backend systems, experiments, and full-stack applications I have built."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6" id="projects-grid-list">
        {visibleProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            highPriority={!onViewAll && index < 2}
            wide={Boolean(onViewAll) && index === 0}
            onProjectClick={onProjectClick}
          />
        ))}
      </div>

      {onViewAll && projects.length > HOME_PROJECT_COUNT && (
        <button
          type="button"
          onClick={onViewAll}
          className="group mt-8 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 px-6 py-3.5 font-mono text-sm font-semibold text-amber-200 transition-colors hover:border-amber-400/50 hover:bg-amber-400/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:mx-auto sm:w-auto"
        >
          View all {projects.length} projects
          <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </button>
      )}
    </section>
  );
}

export default memo(ProjectsGrid);
