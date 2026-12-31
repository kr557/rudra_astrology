import Image from "next/image";
import imgPost1 from "@/public/images/post-1.jpg";

export default function PageSinglePost() {
  return (
    <div className="page-single-post">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="post-image">
              <figure className="image-anime reveal">
                <Image src={imgPost1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
              </figure>
            </div>
            <div className="post-content">
              <div className="post-entry">
                <p className="wow fadeInUp">
                  Join us for the Christmas Eve Candlelight Service, a Avenix evening of carols, scripture readings, and heartfelt worship. Illuminate the night with candlelight as we celebrate the birth of Jesus Christ. Bring your family and friends to share in the warmth, joy, and peace of this special tradition.
                </p>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  Magical evening that brings our community together to celebrate the birth of Jesus Christ. The service features beautiful carols, inspiring scripture readings, and heartfelt worship, all illuminated by the gentle glow of candlelight. This avenix and reflective experience offers a moment of peace and joy in the midst of the holiday season. Bring your family and friends to share in this cherished tradition, creating lasting memories and a deeper connection to the true meaning of Christmas. We look forward to welcoming you to this special night of worship and fellowship.
                </p>
                <blockquote className="wow fadeInUp" data-wow-delay="0.4s">
                  <p>
                    Join us for the Christmas Eve Candlelight Service, a avenix evening of carols, scripture readings, and worship. Celebrate the birth of Jesus Christ in the warm glow of candlelight. This special service offers a peaceful and reflective atmosphere, perfect for bringing family and friends together to honor the true meaning of Christmas.
                  </p>
                </blockquote>
                <p className="wow fadeInUp" data-wow-delay="0.6s">
                  Magical evening that brings our community together to celebrate the birth of Jesus Christ. The service features beautiful carols, inspiring scripture readings, and heartfelt worship, all illuminated by the gentle glow of candlelight. This avenix and reflective experience offers a moment of peace and joy in the midst of the holiday season. Bring your family and friends to share in this cherished tradition, creating lasting memories and a deeper connection to the true meaning of Christmas. We look forward to welcoming you to this special night of worship and fellowship.
                </p>
                <h2 className="text-anime-style-3" data-cursor="-opaque">
                  Christmas Eve Candlelight Service Celebrate with Us
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.8s">
                  Celebrate with us at the Christmas Eve Candlelight Service. Experience a night of uplifting carols, meaningful scripture readings, and heartfelt worship, all in a avenix, candlelit atmosphere. Gather with family and friends to honor the birth of Jesus Christ and embrace the true spirit of Christmas in a warm, reflective setting.
                </p>
                <ul className="wow fadeInUp" data-wow-delay="1s">
                  <li>Uplifting carols and scripture readings</li>
                  <li>Atmosphere avenix, candlelit setting</li>
                  <li>Fellowship Gather with family and friends</li>
                  <li>Reflect Embrace the true spirit of Christmas</li>
                </ul>
                <p className="wow fadeInUp" data-wow-delay="1.2s">
                  Join us for the Christmas Eve Candlelight Service as we celebrate the birth of Jesus Christ. Enjoy a avenix evening of beautiful carols, meaningful scripture readings, and heartfelt worship in a warm, candlelit setting. This special service is a perfect opportunity to gather with family and friends, reflecting on the true spirit of Christmas together.
                </p>
              </div>
              <div className="post-tag-links">
                <div className="row align-items-center">
                  <div className="col-lg-8">
                    <div className="post-tags wow fadeInUp" data-wow-delay="0.5s">
                      <span className="tag-links">
                        Tags:
                        {" "}
                        <a href="#">worship</a>
                        {" "}
                        <a href="#">prayer</a>
                        {" "}
                        <a href="#">jesus</a>
                        {" "}
                        <a href="#">sermon</a>
                      </span>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="post-social-sharing wow fadeInUp" data-wow-delay="0.5s">
                      <ul>
                        <li>
                          <a href="#">
                            <i className="fa-brands fa-facebook-f" />
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fa-brands fa-linkedin-in" />
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fa-brands fa-instagram" />
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fa-brands fa-x-twitter" />
                          </a>
                        </li>
                      </ul>
                    </div>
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
