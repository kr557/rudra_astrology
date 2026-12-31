import Image from "next/image";
import Heading from "@/components/ui/Heading";
import type { Dictionary } from "@/lib/i18n/types";
import { site } from "@/lib/site";
import couple from "@/public/images/astrology/couple.jpg";
import havan from "@/public/images/astrology/havan.jpg";
import navagraha from "@/public/images/astrology/navagraha.jpg";

const images = [couple, navagraha, havan];

export default function Family({ t }: { t: Dictionary }) {
  const { items, text, ...heading } = t.family;

  return (
    <div className="our-ministries">
      <div className="container">
        <div className="row section-row">
          <Heading {...heading} />
        </div>
        <div className="row">
          {items.map((title, i) => (
            <div className="col-md-4" key={title}>
              <div className="ministries-item wow fadeInUp" data-wow-delay={`${i * 0.25}s`}>
                <div className="ministries-image" data-cursor-text={t.call}>
                  <a href={site.phoneHref} tabIndex={-1} aria-hidden="true">
                    <figure>
                      <Image src={images[i]} sizes="(max-width: 767px) 100vw, 33vw" alt="" />
                    </figure>
                  </a>
                </div>
                <div className="ministries-content">
                  <h3>{title}</h3>
                </div>
                <div className="ministries-btn">
                  <a href={site.phoneHref} className="readmore-btn" aria-label={`${t.call}: ${title}`}>
                    <img src="/images/arrow-white.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>
          ))}
          <div className="col-lg-12">
            <div className="our-ministries-footer wow fadeInUp" data-wow-delay="0.75s">
              <p>
                {text} <a href={site.phoneHref}>{t.callNow}</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
