import Image from "next/image";
import imgPost1 from "@/public/images/post-1.jpg";
import imgPost2 from "@/public/images/post-2.jpg";
import imgPost3 from "@/public/images/post-3.jpg";

export default function OurBlog() {
  return (
    <div className="our-blog">
      <div className="container">
        <div className="row section-row">
          <div className="col-lg-12">
            <div className="section-title">
              <h3 className="wow fadeInUp">latest post</h3>
              <h2 className="text-anime-style-2" data-cursor="-opaque">
                Read Our
                {" "}
                <span>Latest Articles</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-4 col-md-6">
            <div className="blog-item wow fadeInUp">
              <div className="post-featured-image" data-cursor-text="View">
                <figure>
                  <a href="#" className="image-anime">
                    <Image src={imgPost1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="post-item-body">
                <h2>
                  <a href="#">This Week's Sermon: Embracing Forgiveness</a>
                </h2>
              </div>
              <div className="post-item-footer">
                <a href="#" className="read-more-btn">read more</a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="blog-item wow fadeInUp" data-wow-delay="0.25s">
              <div className="post-featured-image" data-cursor-text="View">
                <figure>
                  <a href="#" className="image-anime">
                    <Image src={imgPost2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="post-item-body">
                <h2>
                  <a href="#">Join Us for the Christmas Eve Candlelight Service</a>
                </h2>
              </div>
              <div className="post-item-footer">
                <a href="#" className="read-more-btn">read more</a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="blog-item wow fadeInUp" data-wow-delay="0.5s">
              <div className="post-featured-image" data-cursor-text="View">
                <figure>
                  <a href="#" className="image-anime">
                    <Image src={imgPost3} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="post-item-body">
                <h2>
                  <a href="#">New Bible Study Series Starts This Sunday</a>
                </h2>
              </div>
              <div className="post-item-footer">
                <a href="#" className="read-more-btn">read more</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
