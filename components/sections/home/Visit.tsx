import Image from "next/image";
import CallButton from "@/components/ui/CallButton";
import Heading from "@/components/ui/Heading";
import type { Dictionary } from "@/lib/i18n/types";
import { site } from "@/lib/site";
import shiva from "@/public/images/astrology/shiva.jpg";

export default function Visit({ t }: { t: Dictionary }) {
  const { hours, address, text, ...heading } = t.visit;
  const rows = [
    { icon: "fa-clock", content: hours },
    {
      icon: "fa-location-dot",
      content: (
        <a href={site.mapHref} target="_blank" rel="noopener noreferrer">
          {address}
        </a>
      ),
    },
    {
      icon: "fa-phone",
      content: (
        <>
          <a href={site.phoneHref}>{site.phoneDisplay}</a> /{" "}
          <a href={site.phone2Href}>{site.phone2Display}</a>
        </>
      ),
    },
  ];

  return (
    <div className="our-event" id="home-contact">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="event-image">
              <figure className="image-anime reveal">
                <Image loading="eager" src={shiva} alt="" />
              </figure>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="event-content">
              <Heading {...heading} />
              <div className="event-body">
                {rows.map(({ icon, content }) => (
                  <div className="event-item wow fadeInUp" key={icon}>
                    <div className="icon-box">
                      <i className={`fa-solid ${icon}`} />
                    </div>
                    <div className="event-item-content">
                      <p>{content}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="event-footer">
                <p className="wow fadeInUp" data-wow-delay="0.25s">
                  {text}
                </p>
              </div>
              <div className="event-btn wow fadeInUp" data-wow-delay="0.5s">
                <CallButton label={t.callNow} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
