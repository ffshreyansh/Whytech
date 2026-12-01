import Link from "next/link";
import ArrowIcon from "./ArrowIcon";

// One button for the whole site. Pass `href` for a link, or omit it for a <button>.
// variant: "primary" | "ghost" | "light"
export default function Button({ href, variant = "primary", icon = true, children, className = "", ...props }) {
  const classes = `btn btn-${variant} ${className}`.trim();
  const content = (
    <>
      <span className="btn-label">{children}</span>
      {icon && <ArrowIcon />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
