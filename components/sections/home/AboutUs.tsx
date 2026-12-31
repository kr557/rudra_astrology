import Image from "next/image";
import CallButton from "@/components/ui/CallButton";
import Heading from "@/components/ui/Heading";
import type { Dictionary } from "@/lib/i18n/types";
import wedding from "@/public/images/logo/about-us-img-1 1.png";
import zodiac from "@/public/images/logo/about-us-img-1 2.png";

const icons = ["fa-heart", "fa-briefcase", "fa-scroll", "fa-shield-halved"];

export default function AboutUs({ t }: { t: Dictionary }) {
  const { text, points, ...heading } = t.about;

  return (
    <div className="about-us" id="home-about">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="about-image">
              <div className="about-img-1">
                <figure className="image-anime reveal">
                  <Image src={wedding} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </div>
              <div className="about-img-2">
                <figure className="image-anime reveal">
                  <Image src={zodiac} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-content">
              <Heading {...heading}>
                {text.map((paragraph) => (
                  <p className="wow fadeInUp" data-wow-delay="0.25s" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </Heading>
              <div className="about-content-body">
                {points.map((point, i) => (
                  <div className="about-list-item" key={point}>
                    <div className="icon-box">
                      <i className={`fa-solid ${icons[i]}`} />
                    </div>
                    <div className="about-list-item-content">
                      <h3>{point}</h3>
                    </div>
                  </div>
                ))}
              </div>
              <div className="about-us-footer wow fadeInUp" data-wow-delay="0.5s">
                <CallButton label={t.callNow} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
