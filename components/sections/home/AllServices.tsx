import Image from "next/image";
import Heading from "@/components/ui/Heading";
import type { Dictionary } from "@/lib/i18n/types";
import { site } from "@/lib/site";
import court from "@/public/images/astrology/court.jpg";
import face from "@/public/images/astrology/face.jpg";
import gemstones from "@/public/images/astrology/gemstones.jpg";
import health from "@/public/images/astrology/health.jpg";
import heartbreak from "@/public/images/astrology/heartbreak.jpg";
import kundli from "@/public/images/astrology/kundli.jpg";
import money from "@/public/images/astrology/money.jpg";
import online from "@/public/images/astrology/online.jpg";
import palm from "@/public/images/astrology/palm.jpg";
import peace from "@/public/images/astrology/peace.jpg";
import rainbow from "@/public/images/astrology/rainbow.jpg";
import rings from "@/public/images/astrology/rings.jpg";

// Same order as `all.items` in the language files.
const looks = [
  { icon: "fa-scroll", image: kundli },
  { icon: "fa-heart-crack", image: heartbreak },
  { icon: "fa-user-group", image: rings },
  { icon: "fa-indian-rupee-sign", image: money },
  { icon: "fa-gavel", image: court },
  { icon: "fa-heart-pulse", image: health },
  { icon: "fa-hand", image: palm },
  { icon: "fa-face-smile", image: face },
  { icon: "fa-gem", image: gemstones },
  { icon: "fa-spa", image: peace },
  { icon: "fa-rainbow", image: rainbow },
  { icon: "fa-headset", image: online },
];

export default function AllServices({ t }: { t: Dictionary }) {
  const { items, ...heading } = t.all;

  return (
    <div className="our-services">
      <div className="container">
        <div className="row section-row">
          <Heading {...heading} />
        </div>
        <div className="row">
          {items.map(({ title, text }, i) => (
            <div className="col-lg-3 col-md-6" key={title}>
              <div className="service-item wow fadeInUp" data-wow-delay={`${(i % 4) * 0.15}s`}>
                {/* Slides up behind the text on hover; loaded early so it is ready. */}
                <div className="service-image">
                  <Image
                    src={looks[i].image}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 25vw"
                    loading="eager"
                    fetchPriority="low"
                    alt=""
                  />
                </div>
                <div className="icon-box">
                  <i className={`fa-solid ${looks[i].icon}`} />
                </div>
                <div className="service-body">
                  <p>{text}</p>
                </div>
                <div className="service-footer">
                  <div className="service-content">
                    <h3>{title}</h3>
                  </div>
                  <div className="service-btn">
                    <a href={site.phoneHref} className="readmore-btn" aria-label={`${t.call}: ${title}`}>
                      <img src="/images/arrow-white.svg" alt="" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
