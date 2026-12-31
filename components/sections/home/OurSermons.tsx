import Image from "next/image";
import imgSermonsImg1 from "@/public/images/sermons-img-1.jpg";
import imgSermonsImg2 from "@/public/images/sermons-img-2.jpg";
import imgSermonsImg3 from "@/public/images/sermons-img-3.jpg";

export default function OurSermons() {
  return (
    <div className="our-sermons">
      <div className="container">
        <div className="row section-row">
          <div className="section-title">
            <h3 className="wow fadeInUp">our sermons</h3>
            <h2 className="text-anime-style-2" data-cursor="-opaque">
              Our Latest
              {" "}
              <span>Sermons</span>
            </h2>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-4 col-md-6">
            <div className="sermons-item wow fadeInUp">
              <div className="sermons-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgSermonsImg1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
                <div className="sermons-audio-icon">
                  <a href="#">
                    <img src="/images/audio-play-icon.svg" alt="" />
                  </a>
                </div>
              </div>
              <div className="sermons-body">
                <div className="sermons-title">
                  <h2>Breakup & Emotional Healing</h2>
                  <p>
                    Astrology guidance to overcome breakup pain, emotional stress, and regain confidence, peace, and mental balance in life.
                  </p>
                </div>
                <a href="#" className="image-anime" data-cursor-text="View">Read more</a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="sermons-item wow fadeInUp" data-wow-delay="0.25s">
              <div className="sermons-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgSermonsImg2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
                <div className="sermons-audio-icon">
                  <a href="#">
                    <img src="/images/audio-play-icon.svg" alt="" />
                  </a>
                </div>
              </div>
              <div className="sermons-body">
                <div className="sermons-title">
                  <h2>Love Marriage Obstacles</h2>
                  <p>
                    Solutions for family opposition, delays, and problems in love marriage through proper astrological guidance.
                  </p>
                </div>
                <a href="#" className="image-anime" data-cursor-text="View">Read more</a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="sermons-item wow fadeInUp" data-wow-delay="0.5s">
              <div className="sermons-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgSermonsImg3} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
                <div className="sermons-audio-icon">
                  <a href="#">
                    <img src="/images/audio-play-icon.svg" alt="" />
                  </a>
                </div>
              </div>
              <div className="sermons-body">
                <div className="sermons-title">
                  <h2>Career & Job Problems</h2>
                  <p>
                    Astrology support for job instability, career confusion, growth delays, and professional stress.
                  </p>
                </div>
                <a href="#" className="image-anime" data-cursor-text="View">Read more</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
