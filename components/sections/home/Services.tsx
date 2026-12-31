import Image from "next/image";
import Heading from "@/components/ui/Heading";
import type { Dictionary } from "@/lib/i18n/types";
import { site } from "@/lib/site";
import engagement from "@/public/images/banner/s_1.jpg";
import office from "@/public/images/banner/s_2.jpg";
import property from "@/public/images/banner/s_3.jpg";

const sizes = "(max-width: 991px) 100vw, 50vw";

export default function Services({ t }: { t: Dictionary }) {
  const { items, ...heading } = t.services;
  const [first, ...rest] = items;
  const images = [
    <Image key="office" src={office} sizes={sizes} alt="" />,
    <Image key="property" src={property} sizes={sizes} alt="" />,
    <Image key="family" src="/images/banner/s_4.avif" width={1480} height={986} sizes={sizes} alt="" />,
  ];

  return (
    <div className="join-worship" id="home-services">
      <div className="container">
        <div className="row section-row">
          <div className="col-lg-12">
            <Heading {...heading} />
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6">
            <div className="highlighted-worship-item wow fadeInUp">
              <div className="highlighted-worship-image">
                <figure className="image-anime">
                  <Image src={engagement} sizes={sizes} alt="" />
                </figure>
              </div>
              <div className="highlighted-worship-body">
                <div className="highlighted-worship-content">
                  <h3>{first.title}</h3>
                  <p>{first.text}</p>
                </div>
                <div className="highlighted-worship-btn">
                  <a href={site.phoneHref} className="readmore-btn" aria-label={`${t.call}: ${first.title}`}>
                    <img src="/images/arrow-white.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="worship-box">
              {rest.map(({ title, text }, i) => (
                <div className="worship-item wow fadeInUp" data-wow-delay={`${(i + 1) * 0.25}s`} key={title}>
                  <div className="worship-image">
                    <figure className="image-anime">{images[i]}</figure>
                  </div>
                  <div className="worship-body">
                    <div className="worship-content">
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                    <div className="worship-btn">
                      <a href={site.phoneHref} className="readmore-btn" aria-label={`${t.call}: ${title}`}>
                        <img src="/images/arrow-white.svg" alt="" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
