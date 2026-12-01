import Button from "@/components/Button";
import TextLink from "@/components/TextLink";
import SectionHeading from "@/components/SectionHeading";
import ServiceRow from "@/components/ServiceRow";
import ProjectCard from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import { services } from "@/data/services";
import { projects } from "@/data/projects";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="hero container">
        <h1>Digital products built to perform.</h1>
        <div className="hero-foot">
          <p className="lead">SEO, Shopify and custom software for ambitious businesses.</p>
          <div className="actions">
            <Button href="/contact">Start a project</Button>
            <Button href="/work" variant="ghost">
              View our work
            </Button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className="section container">
        <SectionHeading title="What we do best." text="Four disciplines, one team, built around your growth." />
        <div className="service-list">
          {services.map((service, index) => (
            <ServiceRow key={service.title} service={service} index={index} />
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-split" data-reveal>
          <h2>Selected work.</h2>
          <TextLink href="/work">All projects</TextLink>
        </div>
        <div className="project-grid">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} size={index === 0 ? "large" : "regular"} />
          ))}
        </div>
      </section>

      <section className="statement section container">
        <p data-reveal>We combine strategy, design and engineering so the things we build look sharp and work hard.</p>
      </section>

      <CtaBand />
    </>
  );
}
