import Image from "next/image";
import imgGallery1 from "@/public/images/gallery-1.jpg";
import imgGallery2 from "@/public/images/gallery-2.jpg";
import imgGallery3 from "@/public/images/gallery-3.jpg";
import imgGallery4 from "@/public/images/gallery-4.jpg";
import imgGallery5 from "@/public/images/gallery-5.jpg";
import imgGallery6 from "@/public/images/gallery-6.jpg";

export default function PageGallery() {
  return (
    <div className="page-gallery">
      <div className="container">
        <div className="row gallery-items page-gallery-box">
          <div className="col-lg-4 col-6">
            <div className="photo-gallery wow fadeInUp" data-cursor-text="View">
              <a href="/images/gallery-1.jpg">
                <figure className="image-anime">
                  <Image src={imgGallery1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </a>
            </div>
          </div>
          <div className="col-lg-4 col-6">
            <div className="photo-gallery wow fadeInUp" data-wow-delay="0.2s" data-cursor-text="View">
              <a href="/images/gallery-2.jpg">
                <figure className="image-anime">
                  <Image src={imgGallery2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </a>
            </div>
          </div>
          <div className="col-lg-4 col-6">
            <div className="photo-gallery wow fadeInUp" data-wow-delay="0.4s" data-cursor-text="View">
              <a href="/images/gallery-3.jpg">
                <figure className="image-anime">
                  <Image src={imgGallery3} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </a>
            </div>
          </div>
          <div className="col-lg-4 col-6">
            <div className="photo-gallery wow fadeInUp" data-wow-delay="0.6s" data-cursor-text="View">
              <a href="/images/gallery-4.jpg">
                <figure className="image-anime">
                  <Image src={imgGallery4} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </a>
            </div>
          </div>
          <div className="col-lg-4 col-6">
            <div className="photo-gallery wow fadeInUp" data-wow-delay="0.8s" data-cursor-text="View">
              <a href="/images/gallery-5.jpg">
                <figure className="image-anime">
                  <Image src={imgGallery5} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </a>
            </div>
          </div>
          <div className="col-lg-4 col-6">
            <div className="photo-gallery wow fadeInUp" data-wow-delay="1s" data-cursor-text="View">
              <a href="/images/gallery-6.jpg">
                <figure className="image-anime">
                  <Image src={imgGallery6} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
