interface SectionHeadingProps {
  id: string;
  label: string;
  title: string;
}

export default function SectionHeading({ id, label, title }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="kicker">{label}</p>
      <h2 id={`${id}-heading`}>{title}<span>.</span></h2>
    </div>
  );
}
