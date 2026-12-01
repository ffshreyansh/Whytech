import Button from "./Button";

export default function CtaBand({ title = "Have a project in mind?", text = "Tell us what you're building and we'll show you how we'd approach it." }) {
  return (
    <section className="cta-band">
      <div className="container cta-inner" data-reveal>
        <h2>{title}</h2>
        <div className="cta-side">
          <p className="lead">{text}</p>
          <Button href="/contact" variant="dark">
            Start a project
          </Button>
        </div>
      </div>
    </section>
  );
}
