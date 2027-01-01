import { reveal } from "../lib/reveal";

interface SectionHeadingProps {
  id: string;
  label: string;
  title: string;
  animate?: boolean;
}

export default function SectionHeading({ id, label, title, animate }: SectionHeadingProps) {
  return (
    <div ref={animate ? reveal : undefined} className="section-heading">
      <p className="kicker">{label}</p>
      <h2 id={`${id}-heading`}>{title}<span>.</span></h2>
    </div>
  );
}
