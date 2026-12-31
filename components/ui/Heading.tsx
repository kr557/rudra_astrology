/** Section heading: small label, title, and an optional highlighted part. */
export default function Heading({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-title">
      <h3 className="wow fadeInUp">{eyebrow}</h3>
      <h2 className="text-anime-style-2" data-cursor="-opaque">
        {title} {accent && <span>{accent}</span>}
      </h2>
      {children}
    </div>
  );
}
