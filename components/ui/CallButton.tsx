import { site } from "@/lib/site";

export default function CallButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a href={site.phoneHref} className={`btn-default ${className}`.trim()}>
      {label} : {site.phoneDisplay}
    </a>
  );
}
