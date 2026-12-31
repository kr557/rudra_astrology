import Image from "next/image";
import imgOurApproachImg from "@/public/images/our-approach-img.jpg";
import imgOurMissionImg from "@/public/images/our-mission-img.jpg";
import imgOurVisionImg from "@/public/images/our-vision-img.jpg";

export default function VisionMission() {
  return (
    <div className="vision-mission">
      <div className="container">
        <div className="row section-row">
          <div className="col-lg-12">
            <div className="section-title">
              <h3 className="wow fadeInUp">vision mission</h3>
              <h2 className="text-anime-style-2" data-cursor="-opaque">
                Building Faithful Community Through Love, Service,
                {" "}
                <span>Worship, and Fellowship.</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="vision-mission-nav wow fadeInUp" data-wow-delay="0.25s">
              <ul className="nav nav-tabs" id="myTab" role="tablist">
                <li className="nav-item" role="presentation">
                  <button className="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#vision" type="button" role="tab" aria-selected="true">
                    our vision
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button className="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#mission" type="button" role="tab" aria-selected="false">
                    our mission
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button className="nav-link" id="contact-tab" data-bs-toggle="tab" data-bs-target="#approach" type="button" role="tab" aria-selected="false">
                    our approach
                  </button>
                </li>
              </ul>
            </div>
            <div className="vision-mission-box tab-content" id="myTabContent">
              <div className="our-vision-item tab-pane fade show active" id="vision" role="tabpanel">
                <div className="row align-items-center">
                  <div className="col-lg-6">
                    <div className="vision-mission-content">
                      <div className="section-title">
                        <h3 className="wow fadeInUp">our vision</h3>
                        <h2 className="text-anime-style-2" data-cursor="-opaque">
                          Our Vision to Serve,
                          {" "}
                          <span>Love, and Grow</span>
                        </h2>
                      </div>
                      <div className="vision-mission-body">
                        <h3 className="wow fadeInUp" data-wow-delay="0.25s">
                          Our vision is to share God's love, foster spiritual growth, and serve our community with compassion and purpose.
                        </h3>
                        <p className="wow fadeInUp" data-wow-delay="0.5s">
                          Our vision is to serve our community with compassion, love unconditionally, and foster spiritual growth. Through dedicated service, heartfelt worship, and supportive fellowship, we strive to create a nurturing environment where individuals can deepen their faith, connect with others, and make a positive impact. Join us as we live out our commitment to serve, love, and grow together.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="vision-mission-image">
                      <figure className="image-anime reveal">
                        <Image src={imgOurVisionImg} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                      </figure>
                    </div>
                  </div>
                </div>
              </div>
              <div className="our-vision-item tab-pane fade" id="mission" role="tabpanel">
                <div className="row align-items-center">
                  <div className="col-lg-6">
                    <div className="vision-mission-content">
                      <div className="section-title">
                        <h3>our mission</h3>
                        <h2 className="text-anime-style-2" data-cursor="-opaque">
                          Our Vision to Serve,
                          {" "}
                          <span>Love, and Grow</span>
                        </h2>
                      </div>
                      <div className="vision-mission-body">
                        <h3>
                          Our mission is to share God's love, foster spiritual growth, and serve our community with compassion and purpose.
                        </h3>
                        <p>
                          Our vision is to serve our community with compassion, love unconditionally, and foster spiritual growth. Through dedicated service, heartfelt worship, and supportive fellowship, we strive to create a nurturing environment where individuals can deepen their faith, connect with others, and make a positive impact. Join us as we live out our commitment to serve, love, and grow together.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="vision-mission-image">
                      <figure className="image-anime reveal">
                        <Image src={imgOurMissionImg} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                      </figure>
                    </div>
                  </div>
                </div>
              </div>
              <div className="our-mission-item tab-pane fade" id="approach" role="tabpanel">
                <div className="row align-items-center">
                  <div className="col-lg-6">
                    <div className="vision-mission-content">
                      <div className="section-title">
                        <h3>our approach</h3>
                        <h2 className="text-anime-style-2" data-cursor="-opaque">
                          Our Vision to Serve,
                          {" "}
                          <span>Love, and Grow</span>
                        </h2>
                      </div>
                      <div className="vision-mission-body">
                        <h3>
                          Our approach is to share God's love, foster spiritual growth, and serve our community with compassion and purpose.
                        </h3>
                        <p>
                          Our approach is to serve our community with compassion, love unconditionally, and foster spiritual growth. Through dedicated service, heartfelt worship, and supportive fellowship, we strive to create a nurturing environment where individuals can deepen their faith, connect with others, and make a positive impact. Join us as we live out our commitment to serve, love, and grow together.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="vision-mission-image">
                      <figure className="image-anime reveal">
                        <Image src={imgOurApproachImg} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                      </figure>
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
