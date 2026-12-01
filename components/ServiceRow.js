import Link from "next/link";
import ArrowIcon from "./ArrowIcon";

export default function ServiceRow({ service, index }) {
  return (
    <Link href="/services" className="service-row" data-reveal>
      <span className="row-number">{String(index + 1).padStart(2, "0")}</span>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <ArrowIcon size={24} />
    </Link>
  );
}
