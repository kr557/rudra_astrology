import Image from "next/image";
import imgMinistriesImg1 from "@/public/images/ministries-img-1.jpg";
import imgMinistriesImg2 from "@/public/images/ministries-img-2.jpg";
import imgMinistriesImg3 from "@/public/images/ministries-img-3.jpg";

export default function OurMinistries() {
  return (
    <div className="our-ministries">
      <div className="container">
        <div className="row section-row">
          <div className="section-title">
            <h3 className="wow fadeInUp">ministries</h3>
            <h2 className="text-anime-style-2" data-cursor="-opaque">
              Our Latest
              {" "}
              <span>Ministries</span>
            </h2>
          </div>
        </div>
        <div className="row">
          <div className="col-md-4">
            <div className="ministries-item wow fadeInUp">
              <div className="ministries-image" data-cursor-text="View">
                <a href="#">
                  <figure>
                    <Image src={imgMinistriesImg1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </figure>
                </a>
              </div>
              <div className="ministries-content">
                <h3>Children's</h3>
              </div>
              <div className="ministries-btn">
                <a href="#" className="readmore-btn">
                  <img src="/images/arrow-white.svg" alt="" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="ministries-item wow fadeInUp" data-wow-delay="0.25s">
              <div className="ministries-image" data-cursor-text="View">
                <a href="#">
                  <figure>
                    <Image src={imgMinistriesImg2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </figure>
                </a>
              </div>
              <div className="ministries-content">
                <h3>youth</h3>
              </div>
              <div className="ministries-btn">
                <a href="#" className="readmore-btn">
                  <img src="/images/arrow-white.svg" alt="" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="ministries-item wow fadeInUp" data-wow-delay="0.5s">
              <div className="ministries-image" data-cursor-text="View">
                <a href="#">
                  <figure>
                    <Image src={imgMinistriesImg3} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </figure>
                </a>
              </div>
              <div className="ministries-content">
                <h3>prayer</h3>
              </div>
              <div className="ministries-btn">
                <a href="#" className="readmore-btn">
                  <img src="/images/arrow-white.svg" alt="" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-12">
            <div className="our-ministries-footer wow fadeInUp" data-wow-delay="0.75s">
              <p>
                Explore the exciting new ways we are serving our community and growing together in faith with our latest ministry initiatives.
                {" "}
                <a href="#">View All Ministries</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
