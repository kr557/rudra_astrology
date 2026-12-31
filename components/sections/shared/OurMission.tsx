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
                <h3 className="wow fadeInUp">our mission</h3>
                <h2 className="text-anime-style-2" data-cursor="-opaque">
                  Our Mission to Serve,
                  {" "}
                  <span>Love, and Grow</span>
                </h2>
              </div>
              <div className="mission-content-body">
                <h3 className="wow fadeInUp" data-wow-delay="0.25s">
                  Our mission is to share God's love, foster spiritual growth, and serve our community with compassion and purpose.
                </h3>
                <p className="wow fadeInUp" data-wow-delay="0.5s">
                  Our mission is to share God's love and grace by fostering spiritual growth, serving our community with compassion, and building meaningful relationships. We are dedicated to living out our faith through worship, outreach, and impactful service.
                </p>
              </div>
              <div className="mission-content-footer wow fadeInUp" data-wow-delay="0.75s">
                <a href="#" className="btn-default">contact now</a>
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
