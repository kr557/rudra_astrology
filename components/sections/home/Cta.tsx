import type { Dictionary } from "@/lib/i18n/types";
import { site } from "@/lib/site";

export default function Cta({ t }: { t: Dictionary }) {
  return (
    <div className="cta-box">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-9">
            <div className="cta-box-content">
              <div className="section-title">
                <h2 className="text-anime-style-2" data-cursor="-opaque">
                  {t.cta}
                </h2>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="cta-box-btn wow fadeInUp">
              <a href={site.phoneHref} className="btn-default btn-highlighted">
                {t.callNow}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
