import Link from "next/link";
import ArrowIcon from "./ArrowIcon";

export default function TextLink({ href, children }) {
  return (
    <Link href={href} className="text-link">
      <span>{children}</span>
      <ArrowIcon size={16} />
    </Link>
  );
}
