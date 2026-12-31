import Image from "next/image";
import imgPost1 from "@/public/images/post-1.jpg";
import imgPost2 from "@/public/images/post-2.jpg";
import imgPost3 from "@/public/images/post-3.jpg";
import imgPost4 from "@/public/images/post-4.jpg";
import imgPost5 from "@/public/images/post-5.jpg";
import imgPost6 from "@/public/images/post-6.jpg";

export default function PageBlog() {
  return (
    <div className="page-blog">
      <div className="container">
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
                  <a href="#">This Week's Sermon Embracing Forgiveness</a>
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
          <div className="col-lg-4 col-md-6">
            <div className="blog-item wow fadeInUp" data-wow-delay="0.75s">
              <div className="post-featured-image" data-cursor-text="View">
                <figure>
                  <a href="#" className="image-anime">
                    <Image src={imgPost4} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="post-item-body">
                <h2>
                  <a href="#">Role of Worship in Our Spiritual Lives</a>
                </h2>
              </div>
              <div className="post-item-footer">
                <a href="#" className="read-more-btn">read more</a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="blog-item wow fadeInUp" data-wow-delay="1s">
              <div className="post-featured-image" data-cursor-text="View">
                <figure>
                  <a href="#" className="image-anime">
                    <Image src={imgPost5} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="post-item-body">
                <h2>
                  <a href="#">How to Get Involved Joining Church Ministries and Programs</a>
                </h2>
              </div>
              <div className="post-item-footer">
                <a href="#" className="read-more-btn">read more</a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="blog-item wow fadeInUp" data-wow-delay="1.25s">
              <div className="post-featured-image" data-cursor-text="View">
                <figure>
                  <a href="#" className="image-anime">
                    <Image src={imgPost6} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="post-item-body">
                <h2>
                  <a href="#">Inspiring Testimonies from Our Congregation</a>
                </h2>
              </div>
              <div className="post-item-footer">
                <a href="#" className="read-more-btn">read more</a>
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
