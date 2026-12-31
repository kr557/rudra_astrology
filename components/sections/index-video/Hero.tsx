export default function Hero() {
  return (
    <div className="hero hero-video">
      <div className="hero-bg-video">
        <video playsInline autoPlay muted loop id="myVideo">
          <source src="https://demo.awaikenthemes.com/assets/videos/avenix-video.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-12">
            <div className="hero-content">
              <div className="section-title">
                <h3 className="wow fadeInUp">make a difference today</h3>
                <h1 className="text-anime-style-2" data-cursor="-opaque">
                  Loving god, loving other and serving the world !
                </h1>
                <p className="wow fadeInUp" data-wow-delay="0.25s">
                  Experience God's love and grace in a welcoming community where faith grows, hope thrives, and everyone is cherished.
                </p>
              </div>
              <div className="hero-content-body wow fadeInUp" data-wow-delay="0.5s">
                <a href="#" className="btn-default">
                  <span>join in person</span>
                </a>
                {" "}
                <a href="#" className="btn-default btn-highlighted">
                  <span>donate now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="down-arrow">
        <a href="#home-about">
          <i className="fa-solid fa-arrow-down-long" />
        </a>
      </div>
    </div>
  );
}
