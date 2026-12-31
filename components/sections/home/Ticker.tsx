import type { Dictionary } from "@/lib/i18n/types";

export default function Ticker({ t }: { t: Dictionary }) {
  // The list is repeated so the scrolling loop has no gap.
  return (
    <div className="our-scrolling-ticker">
      <div className="scrolling-ticker-box">
        {[false, true].map((copy) => (
          <div className="scrolling-content" key={String(copy)} aria-hidden={copy}>
            {t.ticker.map((item) => (
              <span key={item}>
                <img src="/images/icon-sparkles.svg" alt="" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
