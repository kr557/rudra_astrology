import Image from "next/image";
import CallButton from "@/components/ui/CallButton";
import Heading from "@/components/ui/Heading";
import type { Dictionary } from "@/lib/i18n/types";
import kundli from "@/public/images/astrology/kundli.jpg";

export default function Kundli({ t }: { t: Dictionary }) {
  const { lead, text, ...heading } = t.kundli;

  return (
    <div className="our-mission">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="mission-content">
              <Heading {...heading} />
              <div className="mission-content-body">
                <h3 className="wow fadeInUp" data-wow-delay="0.25s">
                  {lead}
                </h3>
                <p className="wow fadeInUp" data-wow-delay="0.5s">
                  {text}
                </p>
              </div>
              <div className="mission-content-footer wow fadeInUp" data-wow-delay="0.75s">
                <CallButton label={t.callNow} />
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="mission-image">
              <div className="mission-img">
                <figure className="image-anime reveal">
                  <Image src={kundli} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </div>
              <div className="mission-life-circle">
                <img src="/images/astrology/zodiac-badge.svg" width={160} height={160} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
