import Image from "next/image";
import Heading from "@/components/ui/Heading";
import type { Dictionary } from "@/lib/i18n/types";
import { site } from "@/lib/site";
import abroad from "@/public/images/astrology/abroad.jpg";
import diyas from "@/public/images/astrology/diyas.jpg";
import study from "@/public/images/astrology/study.jpg";

const images = [diyas, abroad, study];

export default function MoreServices({ t }: { t: Dictionary }) {
  const { items, ...heading } = t.more;

  return (
    <div className="our-sermons">
      <div className="container">
        <div className="row section-row">
          <Heading {...heading} />
        </div>
        <div className="row">
          {items.map(({ title, text }, i) => (
            <div className="col-lg-4 col-md-6" key={title}>
              <div className="sermons-item wow fadeInUp" data-wow-delay={`${i * 0.25}s`}>
                <div className="sermons-image">
                  <figure className="image-anime">
                    <Image src={images[i]} sizes="(max-width: 767px) 100vw, 33vw" alt="" />
                  </figure>
                </div>
                <div className="sermons-body">
                  <div className="sermons-title">
                    <h2>{title}</h2>
                    <p>{text}</p>
                  </div>
                  <a href={site.phoneHref} aria-label={`${t.callNow}: ${title}`}>
                    {t.callNow}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
