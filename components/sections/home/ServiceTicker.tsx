import type { Dictionary } from "@/lib/i18n/types";

export default function ServiceTicker({ t }: { t: Dictionary }) {
  return (
    <div className="service-ticker" aria-hidden="true">
      <div className="scrolling-ticker">
        <div className="scrolling-ticker-box">
          {[0, 1].map((copy) => (
            <div className="scrolling-content" key={copy}>
              {t.serviceTicker.map((item) => (
                <span key={item}>
                  <img src="/images/icon-asterisk.svg" alt="" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
