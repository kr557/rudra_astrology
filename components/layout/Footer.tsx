import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className="about-footer">
              <div className="footer-logo">
                <img src="/images/logo/logo-white-2.svg" style={{ width: "120px" }} alt="" />
              </div>
              <div className="about-footer-content">
                <p>
                  Lorem Ipsum is simply dummy text of printing and typesetting industry. Lorem Ipsum has been the industry's.
                </p>
              </div>
              <div className="footer-social-links">
                <ul>
                  <li>
                    <a href="#">
                      <i className="fa-brands fa-facebook-f" />
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="fa-brands fa-x-twitter" />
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
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-2 col-md-3 col-6">
            <div className="footer-links">
              <h3>quick links</h3>
              <ul>
                <li>
                  <a href="#">home</a>
                </li>
                <li>
                  <a href="#">our chruch</a>
                </li>
                <li>
                  <a href="#">services</a>
                </li>
                <li>
                  <a href="#">event</a>
                </li>
                <li>
                  <a href="#">news</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-4 col-6">
            <div className="footer-links">
              <h3>our services</h3>
              <ul>
                <li>
                  <a href="#">support groups</a>
                </li>
                <li>
                  <a href="#">special events</a>
                </li>
                <li>
                  <a href="#">online services</a>
                </li>
                <li>
                  <a href="#">pastoral care</a>
                </li>
                <li>
                  <a href="#">sunday worship</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-5">
            <div className="footer-contact">
              <h3>contact</h3>
              <div className="footer-contact-details">
                <div className="footer-info-box">
                  <div className="icon-box">
                    <img src="/images/icon-phone.svg" alt="" />
                  </div>
                  <div className="footer-info-box-content">
                    <p>{site.phoneDisplay}</p>
                  </div>
                </div>
                <div className="footer-info-box">
                  <div className="icon-box">
                    <img src="/images/icon-mail.svg" alt="" />
                  </div>
                  <div className="footer-info-box-content">
                    <p>{site.email}</p>
                  </div>
                </div>
                <div className="footer-info-box">
                  <div className="icon-box">
                    <img src="/images/icon-location.svg" alt="" />
                  </div>
                  <div className="footer-info-box-content">
                    <p>{site.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-copyright">
          <div className="row align-items-center">
            <div className="col-lg-12 col-md-12">
              <div className="footer-copyright-text text-center">
                <p>Copyright 2025 Rudra Astrology. All Rights Reserved.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
