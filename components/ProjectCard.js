import Link from "next/link";
import ArrowIcon from "./ArrowIcon";

// Typographic cover that stands in until a real project image exists.
// Add `image` to a project and swap this for next/image when ready.
export function ProjectCover({ project, index = 0 }) {
  return (
    <div className="cover" data-variant={index % 3} aria-hidden="true">
      <span className="cover-category">{project.category}</span>
      <span className="cover-name">{project.name}</span>
    </div>
  );
}

export default function ProjectCard({ project, index = 0, size = "regular" }) {
  return (
    <article className={`project-card project-card-${size}`} data-reveal>
      <Link href={`/work/${project.slug}`} className="project-link">
        <ProjectCover project={project} index={index} />
        <div className="project-body">
          <div>
            <h3>{project.name}</h3>
            <p>{project.tagline}</p>
          </div>
          <span className="project-year">
            {project.year}
            <ArrowIcon size={20} />
          </span>
        </div>
      </Link>
    </article>
  );
}
