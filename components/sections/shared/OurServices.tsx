export default function OurServices() {
  return (
    <div className="our-services">
      <div className="container">
        <div className="row section-row">
          <div className="section-title">
            <h3 className="wow fadeInUp">services</h3>
            <h2 className="text-anime-style-2" data-cursor="-opaque">
              Loving god, helping others and serving the
              {" "}
              <span>world together</span>
            </h2>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-3 col-md-6">
            <div className="service-item wow fadeInUp">
              <div className="icon-box">
                <img src="/images/icon-service-1.svg" alt="" />
              </div>
              <div className="service-body">
                <p>
                  Compassionate support for grief, relationships, and personal struggles. Join our monthly groups or schedule counseling.
                </p>
              </div>
              <div className="service-footer">
                <div className="service-content">
                  <h3>support groups</h3>
                </div>
                <div className="service-btn">
                  <a href="#" className="readmore-btn">
                    <img src="/images/arrow-white.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="service-item wow fadeInUp" data-wow-delay="0.25s">
              <div className="icon-box">
                <img src="/images/icon-service-2.svg" alt="" />
              </div>
              <div className="service-body">
                <p>
                  Join us for special events, including holiday services, picnics, and community fundraisers throughout the year.
                </p>
              </div>
              <div className="service-footer">
                <div className="service-content">
                  <h3>special events</h3>
                </div>
                <div className="service-btn">
                  <a href="#" className="readmore-btn">
                    <img src="/images/arrow-white.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="service-item wow fadeInUp" data-wow-delay="0.5s">
              <div className="icon-box">
                <img src="/images/icon-service-3.svg" alt="" />
              </div>
              <div className="service-body">
                <p>
                  Join our online services for live streams of Sunday worship, virtual Bible studies, and interactive prayer meetings from anywhere.
                </p>
              </div>
              <div className="service-footer">
                <div className="service-content">
                  <h3>online services</h3>
                </div>
                <div className="service-btn">
                  <a href="#" className="readmore-btn">
                    <img src="/images/arrow-white.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="service-item wow fadeInUp" data-wow-delay="0.75s">
              <div className="icon-box">
                <img src="/images/icon-service-4.svg" alt="" />
              </div>
              <div className="service-body">
                <p>
                  Receive compassionate pastoral care through one-on-one counseling and visits, addressing spiritual needs and personal challenges with care.
                </p>
              </div>
              <div className="service-footer">
                <div className="service-content">
                  <h3>pastoral care</h3>
                </div>
                <div className="service-btn">
                  <a href="#" className="readmore-btn">
                    <img src="/images/arrow-white.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
