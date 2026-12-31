import Image from "next/image";
import imgEventImage from "@/public/images/event-image.jpg";

export default function OurEvent() {
  return (
    <div className="our-event">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="event-image">
              <figure className="image-anime reveal">
                <Image loading="eager" src={imgEventImage} alt="" />
              </figure>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="event-content">
              <div className="section-title">
                <h3 className="wow fadeInUp">up coming event</h3>
                <h2 className="text-anime-style-2" data-cursor="-opaque">
                  Faith and Fellowship
                  {" "}
                  <span>Festival</span>
                </h2>
              </div>
              <div className="event-body">
                <div className="event-item wow fadeInUp">
                  <div className="icon-box">
                    <i className="fa-solid fa-calendar-days" />
                  </div>
                  <div className="event-item-content">
                    <p>Aug 03, 2024 - 8:00 am - 5:00 pm</p>
                  </div>
                </div>
                <div className="event-item wow fadeInUp" data-wow-delay="0.25s">
                  <div className="icon-box">
                    <i className="fa-solid fa-location-dot" />
                  </div>
                  <div className="event-item-content">
                    <p>Bobst Library, 70 Washington Square South, New York</p>
                  </div>
                </div>
              </div>
              <div className="event-footer">
                <p className="wow fadeInUp" data-wow-delay="0.5s">
                  The Faith and Fellowship Festival is a vibrant celebration featuring worship, community activities, and fellowship. Enjoy inspiring sermons, engaging workshops, and fun for all ages, fostering spiritual growth and connection.
                </p>
              </div>
              <div className="event-btn wow fadeInUp" data-wow-delay="0.75s">
                <a href="#" className="btn-default">join in person</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
