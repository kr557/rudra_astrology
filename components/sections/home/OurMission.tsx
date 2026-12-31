import Image from "next/image";
import imgMissionImage from "@/public/images/mission-image.jpg";
import imgMissionLifeCircleImg from "@/public/images/mission-life-circle-img.png";

export default function OurMission() {
  return (
    <div className="our-mission">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="mission-content">
              <div className="section-title">
                <h3 className="wow fadeInUp">our services</h3>
                <h2 className="text-anime-style-2" data-cursor="-opaque">
                  Astrology & Kundli Solutions for
                  {" "}
                  <span>Life, Love & Success</span>
                </h2>
              </div>
              <div className="mission-content-body">
                <h3 className="wow fadeInUp" data-wow-delay="0.25s">
                  We offer trusted astrology services including accurate Kundli analysis to help you solve personal, relationship, and professional problems.
                </h3>
                <p className="wow fadeInUp" data-wow-delay="0.5s">
                  At Rudra Astrology, our services include detailed Kundli preparation and analysis based on date, time, and place of birth, love and marriage problem solutions, Kundli matching for marriage, career and business guidance, family and relationship support, property and legal issue guidance, and spiritual remedies for peace and positivity. All services are provided with complete confidentiality and care.
                </p>
              </div>
              <div className="mission-content-footer wow fadeInUp" data-wow-delay="0.75s">
                <a href="tel:+919727018775" className="btn-default">Contact Now</a>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="mission-image">
              <div className="mission-img">
                <figure className="image-anime reveal">
                  <Image src={imgMissionImage} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </div>
              <div className="mission-life-circle">
                <Image src={imgMissionLifeCircleImg} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
