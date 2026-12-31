import Image from "next/image";
import imgAboutUsImg1 from "@/public/images/about-us-img-1.jpg";
import imgAboutUsImg2 from "@/public/images/about-us-img-2.jpg";

export default function AboutUs() {
  return (
    <div className="about-us" id="home-about">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="about-image">
              <div className="about-img-1">
                <figure className="image-anime reveal">
                  <Image src={imgAboutUsImg1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </div>
              <div className="about-img-2">
                <figure className="image-anime reveal">
                  <Image src={imgAboutUsImg2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-content">
              <div className="section-title">
                <h3 className="wow fadeInUp">about us</h3>
                <h2 className="text-anime-style-2" data-cursor="-opaque">
                  Faith, hope, and love in
                  {" "}
                  <span>action every day</span>
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.25s">
                  We are a vibrant community of believers dedicated to worship, fellowship, and service. Our mission is to share God's love, grow in faith, and make a positive impact in the world through compassionate outreach and meaningful connections.
                </p>
                <p className="wow fadeInUp" data-wow-delay="0.5s">
                  Our church is a welcoming place where everyone can find support, inspiration, and a sense of belonging. Together, we strive to live out our faith and make a difference.
                </p>
              </div>
              <div className="about-content-body">
                <div className="about-list-item wow fadeInUp">
                  <div className="icon-box">
                    <img src="/images/icon-about-list-1.svg" alt="" />
                  </div>
                  <div className="about-list-item-content">
                    <h3>share god's love</h3>
                  </div>
                </div>
                <div className="about-list-item wow fadeInUp" data-wow-delay="0.25s">
                  <div className="icon-box">
                    <img src="/images/icon-about-list-2.svg" alt="" />
                  </div>
                  <div className="about-list-item-content">
                    <h3>foster spiritual growth</h3>
                  </div>
                </div>
                <div className="about-list-item wow fadeInUp" data-wow-delay="0.5s">
                  <div className="icon-box">
                    <img src="/images/icon-about-list-3.svg" alt="" />
                  </div>
                  <div className="about-list-item-content">
                    <h3>serve our community</h3>
                  </div>
                </div>
                <div className="about-list-item wow fadeInUp" data-wow-delay="0.75s">
                  <div className="icon-box">
                    <img src="/images/icon-about-list-4.svg" alt="" />
                  </div>
                  <div className="about-list-item-content">
                    <h3>build strong relationships</h3>
                  </div>
                </div>
              </div>
              <div className="about-us-footer wow fadeInUp" data-wow-delay="1s">
                <a href="#" className="btn-default">read more about us</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
