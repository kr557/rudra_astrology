import Image from "next/image";
import imgSermonsImg1 from "@/public/images/sermons-img-1.jpg";
import imgSermonsImg2 from "@/public/images/sermons-img-2.jpg";
import imgSermonsImg3 from "@/public/images/sermons-img-3.jpg";
import imgSermonsImg4 from "@/public/images/sermons-img-4.jpg";
import imgSermonsImg5 from "@/public/images/sermons-img-5.jpg";
import imgSermonsImg6 from "@/public/images/sermons-img-6.jpg";

export default function PageSermons() {
  return (
    <div className="page-sermons">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6">
            <div className="sermons-item wow fadeInUp">
              <div className="sermons-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgSermonsImg1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
                <div className="sermons-meta">
                  <h3>03</h3>
                  <p>aug</p>
                </div>
                <div className="sermons-audio-icon">
                  <a href="#">
                    <img src="/images/audio-play-icon.svg" alt="" />
                  </a>
                </div>
              </div>
              <div className="sermons-body">
                <div className="sermons-title">
                  <h2>Start a New Way of Living</h2>
                </div>
                <div className="sermons-list">
                  <ul>
                    <li>
                      <i className="fa-solid fa-user" />
                      Sermon From :
                      {" "}
                      <span>John Due</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-tag" />
                      Categories :
                      {" "}
                      <span>Pray</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-calendar-days" />
                      Date & Time :
                      {" "}
                      <span>Aug 03 - on 7:00 am - 11:00 am</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="sermons-item wow fadeInUp" data-wow-delay="0.25s">
              <div className="sermons-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgSermonsImg2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
                <div className="sermons-meta">
                  <h3>03</h3>
                  <p>aug</p>
                </div>
                <div className="sermons-audio-icon">
                  <a href="#">
                    <img src="/images/audio-play-icon.svg" alt="" />
                  </a>
                </div>
              </div>
              <div className="sermons-body">
                <div className="sermons-title">
                  <h2>overcoming life's challenges</h2>
                </div>
                <div className="sermons-list">
                  <ul>
                    <li>
                      <i className="fa-solid fa-user" />
                      Sermon From :
                      {" "}
                      <span>John Due</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-tag" />
                      Categories :
                      {" "}
                      <span>Pray</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-calendar-days" />
                      Date & Time :
                      {" "}
                      <span>Aug 03 - on 7:00 am - 11:00 am</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="sermons-item wow fadeInUp" data-wow-delay="0.5s">
              <div className="sermons-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgSermonsImg3} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
                <div className="sermons-meta">
                  <h3>03</h3>
                  <p>aug</p>
                </div>
                <div className="sermons-audio-icon">
                  <a href="#">
                    <img src="/images/audio-play-icon.svg" alt="" />
                  </a>
                </div>
              </div>
              <div className="sermons-body">
                <div className="sermons-title">
                  <h2>hope in times of trouble</h2>
                </div>
                <div className="sermons-list">
                  <ul>
                    <li>
                      <i className="fa-solid fa-user" />
                      Sermon From :
                      {" "}
                      <span>John Due</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-tag" />
                      Categories :
                      {" "}
                      <span>Pray</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-calendar-days" />
                      Date & Time :
                      {" "}
                      <span>Aug 03 - on 7:00 am - 11:00 am</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="sermons-item wow fadeInUp" data-wow-delay="0.75s">
              <div className="sermons-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgSermonsImg4} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
                <div className="sermons-meta">
                  <h3>03</h3>
                  <p>aug</p>
                </div>
                <div className="sermons-audio-icon">
                  <a href="#">
                    <img src="/images/audio-play-icon.svg" alt="" />
                  </a>
                </div>
              </div>
              <div className="sermons-body">
                <div className="sermons-title">
                  <h2>building stronger faith</h2>
                </div>
                <div className="sermons-list">
                  <ul>
                    <li>
                      <i className="fa-solid fa-user" />
                      Sermon From :
                      {" "}
                      <span>John Due</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-tag" />
                      Categories :
                      {" "}
                      <span>Pray</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-calendar-days" />
                      Date & Time :
                      {" "}
                      <span>Aug 03 - on 7:00 am - 11:00 am</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="sermons-item wow fadeInUp" data-wow-delay="1s">
              <div className="sermons-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgSermonsImg5} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
                <div className="sermons-meta">
                  <h3>03</h3>
                  <p>aug</p>
                </div>
                <div className="sermons-audio-icon">
                  <a href="#">
                    <img src="/images/audio-play-icon.svg" alt="" />
                  </a>
                </div>
              </div>
              <div className="sermons-body">
                <div className="sermons-title">
                  <h2>embracing god's plan</h2>
                </div>
                <div className="sermons-list">
                  <ul>
                    <li>
                      <i className="fa-solid fa-user" />
                      Sermon From :
                      {" "}
                      <span>John Due</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-tag" />
                      Categories :
                      {" "}
                      <span>Pray</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-calendar-days" />
                      Date & Time :
                      {" "}
                      <span>Aug 03 - on 7:00 am - 11:00 am</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="sermons-item wow fadeInUp" data-wow-delay="1.25s">
              <div className="sermons-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgSermonsImg6} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
                <div className="sermons-meta">
                  <h3>03</h3>
                  <p>aug</p>
                </div>
                <div className="sermons-audio-icon">
                  <a href="#">
                    <img src="/images/audio-play-icon.svg" alt="" />
                  </a>
                </div>
              </div>
              <div className="sermons-body">
                <div className="sermons-title">
                  <h2>the call to discipleship</h2>
                </div>
                <div className="sermons-list">
                  <ul>
                    <li>
                      <i className="fa-solid fa-user" />
                      Sermon From :
                      {" "}
                      <span>John Due</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-tag" />
                      Categories :
                      {" "}
                      <span>Pray</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-calendar-days" />
                      Date & Time :
                      {" "}
                      <span>Aug 03 - on 7:00 am - 11:00 am</span>
                    </li>
                  </ul>
                </div>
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
