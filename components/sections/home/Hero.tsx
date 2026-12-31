import BannerImage from "@/components/ui/BannerImage";
import Slider from "@/components/ui/Slider";
import img12 from "@/public/images/banner/1.2.png";
import img13 from "@/public/images/banner/1.3.png";
import img22 from "@/public/images/banner/2.2.png";
import img23 from "@/public/images/banner/2.3.png";

export default function Hero() {
  return (
    <div className="hero hero-slider">
      <Slider variant="hero" className="hero-slider-layout">
        <div className="swiper">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div className="hero-slide">
                <div className="hero-slider-image">
                  <BannerImage desktop={img12} mobile={img13} priority />
                </div>
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-lg-6">
                      <div className="hero-content text-black text-start">
                        <div className="section-title">
                          <h3 className="wow fadeInUp">अपना भविष्य जानें</h3>
                          <h1 className="text-anime-style-2 text-black" data-cursor="-opaque">
                            Love Problem Specialist
                          </h1>
                          <p className="wow fadeInUp text-black" data-wow-delay="0.25s">
                            We provide genuine astrology-based solutions for love, marriage, and relationship problems with trust and confidentiality.
                          </p>
                        </div>
                        <div className="hero-content-body wow fadeInUp" data-wow-delay="0.5s">
                          <a href="tel:+919727018775" className="btn-default">Call Now : +91 9727018775</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="down-arrow">
                  <a href="#home-about">
                    <i className="fa-solid fa-arrow-down-long" />
                  </a>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="hero-slide">
                <div className="hero-slider-image">
                  <BannerImage desktop={img22} mobile={img23} />
                </div>
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-lg-6">
                      <div className="hero-content text-start">
                        <div className="section-title">
                          <h3 className="wow fadeInUp">Love & Marriage Solutions</h3>
                          <h1 className="text-anime-style-2 text-anime-style-4" data-cursor="-opaque">
                            Love Marriage Problem Specialist
                          </h1>
                          <p className="wow fadeInUp" data-wow-delay="0.25s">
                            We provide trusted astrology-based solutions for love and marriage problems, including relationship conflicts, delays in marriage, and family issues.
                          </p>
                        </div>
                        <div className="hero-content-body wow fadeInUp" data-wow-delay="0.5s">
                          <a href="tel:+919727018775" className="btn-default">Call Now : +91 9727018775</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="down-arrow">
                  <a href="#home-about">
                    <i className="fa-solid fa-arrow-down-long" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-pagination" />
        </div>
      </Slider>
    </div>
  );
}
