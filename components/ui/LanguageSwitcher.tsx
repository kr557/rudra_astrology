import Link from "next/link";
import { locales, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({
  current,
  label,
  onSelect,
}: {
  current: Locale;
  label: string;
  onSelect?: () => void;
}) {
  return (
    <div className="language-switcher" role="group" aria-label={label}>
      {locales.map(({ code, label: name, home }) => (
        <Link
          key={code}
          href={home}
          lang={code}
          hrefLang={code}
          aria-current={code === current ? "true" : undefined}
          onClick={onSelect}
        >
          {name}
        </Link>
      ))}
    </div>
  );
}
