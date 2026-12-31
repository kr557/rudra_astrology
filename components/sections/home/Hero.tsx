import BannerImage from "@/components/ui/BannerImage";
import CallButton from "@/components/ui/CallButton";
import Slider from "@/components/ui/Slider";
import type { Dictionary } from "@/lib/i18n/types";
import coupleWide from "@/public/images/banner/1.2.png";
import coupleTall from "@/public/images/banner/1.3.png";
import weddingWide from "@/public/images/banner/2.2.png";
import weddingTall from "@/public/images/banner/2.3.png";

export default function Hero({ t }: { t: Dictionary }) {
  const slides = [
    { ...t.hero[0], desktop: coupleWide, mobile: coupleTall, dark: true },
    { ...t.hero[1], desktop: weddingWide, mobile: weddingTall, dark: false },
  ];

  return (
    <div className="hero hero-slider">
      <Slider variant="hero" className="hero-slider-layout">
        <div className="swiper">
          <div className="swiper-wrapper">
            {slides.map(({ eyebrow, title, text, desktop, mobile, dark }, i) => (
              <div className="swiper-slide" key={title}>
                <div className="hero-slide">
                  <div className="hero-slider-image">
                    <BannerImage desktop={desktop} mobile={mobile} priority={i === 0} />
                  </div>
                  <div className="container">
                    <div className="row align-items-center">
                      <div className="col-lg-6">
                        <div className={`hero-content text-start${dark ? " text-black" : ""}`}>
                          <div className="section-title">
                            <h3 className="wow fadeInUp">{eyebrow}</h3>
                            <h1
                              className={`text-anime-style-2 ${dark ? "text-black" : "text-anime-style-4"}`}
                              data-cursor="-opaque"
                            >
                              {title}
                            </h1>
                            <p
                              className={`wow fadeInUp${dark ? " text-black" : ""}`}
                              data-wow-delay="0.25s"
                            >
                              {text}
                            </p>
                          </div>
                          <div className="hero-content-body wow fadeInUp" data-wow-delay="0.5s">
                            <CallButton label={t.callNow} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="down-arrow">
                    <a href="#home-about" aria-label={t.nav.about}>
                      <i className="fa-solid fa-arrow-down-long" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="hero-pagination" />
        </div>
      </Slider>
    </div>
  );
}
