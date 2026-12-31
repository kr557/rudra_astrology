import StaticForm from "@/components/ui/StaticForm";

export default function DonateNow() {
  return (
    <div className="donate-now parallaxie">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-4">
            <div className="intro-video-box">
              <div className="video-play-button">
                <a href="https://www.youtube.com/watch?v=Y-x0efG1seA" className="popup-video" data-cursor-text="Play">
                  <i className="fa-solid fa-play" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-8">
            <div className="donate-box">
              <div className="section-title">
                <h3 className="wow fadeInUp">donate now</h3>
                <h2 className="text-anime-style-2" data-cursor="-opaque">
                  Support
                  {" "}
                  <span>Our Mission</span>
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.25s">
                  Your generous support enables to continue its mission of spreading God's love and serving our community.
                </p>
              </div>
              <div className="donate-form wow fadeInUp" data-wow-delay="0.5s">
                <StaticForm id="donateForm">
                  <div className="form-group mb-4">
                    <input type="text" name="text" className="form-control" placeholder="donate now ..." required />
                  </div>
                  <fieldset className="donate-value-box">
                    <div className="donate-value">
                      <input type="radio" id="value1" name="value" value="value1" defaultChecked />
                      {" "}
                      <label htmlFor="value1">$ 100.00</label>
                    </div>
                    <div className="donate-value">
                      <input type="radio" id="value2" name="value" value="value2" />
                      {" "}
                      <label htmlFor="value2">$ 200.00</label>
                    </div>
                    <div className="donate-value">
                      <input type="radio" id="value3" name="value" value="value3" />
                      {" "}
                      <label htmlFor="value3">$ 300.00</label>
                    </div>
                    <div className="donate-value">
                      <input type="radio" id="value4" name="value" value="value4" />
                      {" "}
                      <label htmlFor="value4">$ 400.00</label>
                    </div>
                    <div className="donate-value">
                      <input type="radio" id="value5" name="value" value="value5" />
                      {" "}
                      <label htmlFor="value5">$ 500.00</label>
                    </div>
                    <div className="donate-value">
                      <input type="radio" id="value6" name="value" value="value6" />
                      {" "}
                      <label htmlFor="value6">$ 600.00</label>
                    </div>
                  </fieldset>
                  <div className="form-group-btn">
                    <button type="submit" className="btn-default">donate now</button>
                  </div>
                </StaticForm>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
