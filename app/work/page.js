import ProjectCard from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Work",
  description: "Case studies from our recent projects.",
};

export default function Work() {
  return (
    <>
      <section className="page-intro container">
        <h1>Work that moves the needle.</h1>
        <p className="lead">Case studies showing how we approach each project.</p>
      </section>

      <section className="section container">
        <div className="project-grid project-grid-even">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
