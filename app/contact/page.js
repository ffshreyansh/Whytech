import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: "Tell us about your SEO, Shopify or product project.",
};

export default function Contact() {
  return (
    <section className="contact-section container">
      <div>
        <h1>Let&apos;s build something great.</h1>
        <p className="lead">Share a few details and ask for a call if you&apos;d like one.</p>
        {site.email && <p className="notice">You can also email {site.email}.</p>}
      </div>
      <ContactForm />
    </section>
  );
}
