import Image from "next/image";
import imgTeam1 from "@/public/images/team-1.jpg";
import imgTeam2 from "@/public/images/team-2.jpg";
import imgTeam3 from "@/public/images/team-3.jpg";
import imgTeam4 from "@/public/images/team-4.jpg";

export default function OurTeam() {
  return (
    <div className="our-team">
      <div className="container">
        <div className="row align-items-center section-row">
          <div className="col-lg-12">
            <div className="section-title">
              <h3 className="wow fadeInUp">our team</h3>
              <h2 className="text-anime-style-2" data-cursor="-opaque">
                Meet Our
                {" "}
                <span>Pastors</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-3 col-md-6">
            <div className="team-member-item wow fadeInUp">
              <div className="team-image">
                <figure className="image-anime">
                  <Image src={imgTeam1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
                <div className="team-social-icon">
                  <ul>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-facebook-f" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-linkedin-in" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-instagram" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-x-twitter" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="team-content">
                <h3>darlene robertson</h3>
                <p>head of worship team</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="team-member-item wow fadeInUp" data-wow-delay="0.25s">
              <div className="team-image">
                <figure className="image-anime">
                  <Image src={imgTeam2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
                <div className="team-social-icon">
                  <ul>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-facebook-f" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-linkedin-in" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-instagram" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-x-twitter" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="team-content">
                <h3>sophia simmons</h3>
                <p>pastor</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="team-member-item wow fadeInUp" data-wow-delay="0.5s">
              <div className="team-image">
                <figure className="image-anime">
                  <Image src={imgTeam3} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
                <div className="team-social-icon">
                  <ul>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-facebook-f" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-linkedin-in" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-instagram" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-x-twitter" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="team-content">
                <h3>savannah nguyen</h3>
                <p>head of worship team</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="team-member-item wow fadeInUp" data-wow-delay="0.75s">
              <div className="team-image">
                <figure className="image-anime">
                  <Image src={imgTeam4} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
                <div className="team-social-icon">
                  <ul>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-facebook-f" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-linkedin-in" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-instagram" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="social-icon">
                        <i className="fa-brands fa-x-twitter" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="team-content">
                <h3>charlotte wilson</h3>
                <p>head of worship team</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
