import Image from "next/image";
import imgS1 from "@/public/images/banner/s_1.jpg";
import imgS2 from "@/public/images/banner/s_2.jpg";
import imgS3 from "@/public/images/banner/s_3.jpg";

export default function JoinWorship() {
  return (
    <div className="join-worship">
      <div className="container">
        <div className="row section-row">
          <div className="col-lg-12">
            <div className="section-title">
              <h3 className="wow fadeInUp">our services</h3>
              <h2 className="text-anime-style-2" data-cursor="-opaque">
                Astrology Solutions for
                {" "}
                <span>Life, Love & Career</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6">
            <div className="highlighted-worship-item wow fadeInUp">
              <div className="highlighted-worship-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgS1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="highlighted-worship-body">
                <div className="highlighted-worship-content">
                  <h3>Love & Marriage Solutions</h3>
                  <p>
                    Trusted astrology guidance to solve love problems, marriage delays, relationship conflicts, and family issues.
                  </p>
                </div>
                <div className="highlighted-worship-btn">
                  <a href="#" className="readmore-btn">
                    <img src="/images/arrow-white.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="worship-box">
              <div className="worship-item wow fadeInUp" data-wow-delay="0.25s">
                <div className="worship-image">
                  <figure>
                    <a href="#" className="image-anime" data-cursor-text="View">
                      <Image src={imgS2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                    </a>
                  </figure>
                </div>
                <div className="worship-body">
                  <div className="worship-content">
                    <h3>Career & Business Guidance</h3>
                    <p>
                      Astrology-based solutions to overcome career confusion, job issues, business losses, and financial problems.
                    </p>
                  </div>
                  <div className="worship-btn">
                    <a href="#" className="readmore-btn">
                      <img src="/images/arrow-white.svg" alt="" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="worship-item wow fadeInUp" data-wow-delay="0.5s">
                <div className="worship-image">
                  <figure>
                    <a href="#" className="image-anime" data-cursor-text="View">
                      <Image src={imgS3} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                    </a>
                  </figure>
                </div>
                <div className="worship-body">
                  <div className="worship-content">
                    <h3>Property & Legal Issue Guidance</h3>
                    <p>
                      Astrology-based guidance to help resolve property disputes, legal issues, and ongoing conflicts with clarity and confidence.
                    </p>
                  </div>
                  <div className="worship-btn">
                    <a href="#" className="readmore-btn">
                      <img src="/images/arrow-white.svg" alt="" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="worship-item wow fadeInUp" data-wow-delay="0.75s">
                <div className="worship-image">
                  <figure>
                    <a href="#" className="image-anime" data-cursor-text="View">
                      <Image src="/images/banner/s_4.avif" width={1480} height={986} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                    </a>
                  </figure>
                </div>
                <div className="worship-body">
                  <div className="worship-content">
                    <h3>Childless Couple Guidance</h3>
                    <p>
                      Astrology-based guidance for couples facing child-related concerns with care and confidentiality.
                    </p>
                  </div>
                  <div className="worship-btn">
                    <a href="#" className="readmore-btn">
                      <img src="/images/arrow-white.svg" alt="" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
