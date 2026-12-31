import Image from "next/image";
import imgMinistriesImg1 from "@/public/images/ministries-img-1.jpg";
import imgMinistriesImg2 from "@/public/images/ministries-img-2.jpg";
import imgMinistriesImg3 from "@/public/images/ministries-img-3.jpg";

export default function PageMinistries() {
  return (
    <div className="page-ministries">
      <div className="container">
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
          <div className="col-md-4">
            <div className="ministries-item wow fadeInUp" data-wow-delay="0.75s">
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
            <div className="ministries-item wow fadeInUp" data-wow-delay="1s">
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
            <div className="ministries-item wow fadeInUp" data-wow-delay="1.25s">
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
            <div className="page-pagination wow fadeInUp" data-wow-delay="0.5s">
              <ul className="pagination">
                <li>
                  <a href="#">
                    <i className="fa-solid fa-arrow-left-long" />
                  </a>
                </li>
                <li className="active">
                  <a href="#">1</a>
                </li>
                <li>
                  <a href="#">2</a>
                </li>
                <li>
                  <a href="#">3</a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa-solid fa-arrow-right-long" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
