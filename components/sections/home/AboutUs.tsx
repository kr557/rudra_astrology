import Image from "next/image";
import imgAboutUsImg11 from "@/public/images/logo/about-us-img-1 1.png";
import imgAboutUsImg12 from "@/public/images/logo/about-us-img-1 2.png";

export default function AboutUs() {
  return (
    <div className="about-us" id="home-about">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="about-image">
              <div className="about-img-1">
                <figure className="image-anime reveal">
                  <Image src={imgAboutUsImg11} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </div>
              <div className="about-img-2">
                <figure className="image-anime reveal">
                  <Image src={imgAboutUsImg12} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-content">
              <div className="section-title">
                <h3 className="wow fadeInUp">About Us</h3>
                <h2 className="text-anime-style-2" data-cursor="-opaque">
                  Trusted Astrology Guidance for
                  {" "}
                  <span>Life, Love & Marriage</span>
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.25s">
                  Rudra Astrology is a trusted astrology guidance platform dedicated to helping people overcome life challenges through genuine and effective astrological remedies. We focus on love, marriage, relationship, career, and family-related problems with complete trust and confidentiality.
                </p>
                <p className="wow fadeInUp" data-wow-delay="0.5s">
                  Our mission is to provide simple, practical, and result-oriented astrology solutions that bring clarity, peace, and balance to personal and professional life. We believe in guiding people toward positive decisions and a better future.
                </p>
              </div>
              <div className="about-content-body">
                <div className="about-list-item">
                  <div className="icon-box">
                    <i className="fa-solid fa-heart" />
                  </div>
                  <div className="about-list-item-content">
                    <h3>Love & Marriage Solutions</h3>
                  </div>
                </div>
                <div className="about-list-item">
                  <div className="icon-box">
                    <i className="fa-solid fa-briefcase" />
                  </div>
                  <div className="about-list-item-content">
                    <h3>Career & Business Guidance</h3>
                  </div>
                </div>
                <div className="about-list-item">
                  <div className="icon-box">
                    <i className="fa-solid fa-scroll" />
                  </div>
                  <div className="about-list-item-content">
                    <h3>Accurate Kundli Analysis</h3>
                  </div>
                </div>
                <div className="about-list-item">
                  <div className="icon-box">
                    <i className="fa-solid fa-shield-halved" />
                  </div>
                  <div className="about-list-item-content">
                    <h3>Confidential & Trusted Support</h3>
                  </div>
                </div>
              </div>
              <div className="about-us-footer wow fadeInUp" data-wow-delay="1s">
                <a href="tel:+919727018775" className="btn-default">Call Now : +91 9727018775</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
