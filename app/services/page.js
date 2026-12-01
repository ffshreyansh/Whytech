import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { services } from "@/data/services";

export const metadata = {
  title: "Services",
  description: "SEO, Shopify development, Shopify apps and custom SaaS and MVP development.",
};

export default function Services() {
  return (
    <>
      <section className="page-intro container">
        <h1>Services built around growth.</h1>
        <p className="lead">Pick one discipline or bring us in across all four.</p>
      </section>

      <section className="section container">
        {services.map((service, index) => (
          <article className="detail-row" key={service.title} data-reveal>
            <span className="row-number">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>{service.title}</h2>
              <p className="lead">{service.description}</p>
            </div>
            <ul className="check-list">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <CtaBand title="Not sure where to start?" text="Tell us your goal and we'll recommend the right next step." />
    </>
  );
}
