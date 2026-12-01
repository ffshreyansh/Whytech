import works from "../public/works.json";

export const projects = works.map((work) => ({
  slug: work.slug,
  name: work.title,
  client: work.meta.client,
  category: work.category,
  year: work.meta.year,
  duration: work.meta.timeline,
  services: work.meta.services,
  stack: work.builtWith,
  tagline: work.tagline,
  summary: work.overview,
  liveUrl: work.meta.liveUrl,
  overview: work.overview,
  challenge: work.challenge,
  approach: work.approach.map(({ title, description }) => ({
    title,
    text: description,
  })),
  solution: work.solution.map(({ title, description }) => ({
    title,
    text: description,
  })),
  results: work.outcome,
  nextProject: work.nextProject,
}));

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug) {
  const projectIndex = projects.findIndex((project) => project.slug === slug);
  const project = projects[projectIndex];
  const nextProject = project?.nextProject
    ? getProject(project.nextProject.slug)
    : undefined;

  return nextProject ?? projects[(projectIndex + 1) % projects.length];
}
