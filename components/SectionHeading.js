export default function SectionHeading({ title, text, as: Tag = "h2", className = "" }) {
  return (
    <div className={`section-heading ${className}`.trim()} data-reveal>
      <Tag>{title}</Tag>
      {text && <p className="lead">{text}</p>}
    </div>
  );
}
