import Image from "next/image";
import imgTeam1 from "@/public/images/team-1.jpg";
import imgTeam2 from "@/public/images/team-2.jpg";
import imgTeam3 from "@/public/images/team-3.jpg";
import imgTeam4 from "@/public/images/team-4.jpg";
import imgTeam5 from "@/public/images/team-5.jpg";
import imgTeam6 from "@/public/images/team-6.jpg";
import imgTeam7 from "@/public/images/team-7.jpg";
import imgTeam8 from "@/public/images/team-8.jpg";

export default function PageTeam() {
  return (
    <div className="page-team">
      <div className="container">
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
            <div className="team-member-item wow fadeInUp" data-wow-delay="0.2s">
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
            <div className="team-member-item wow fadeInUp" data-wow-delay="0.4s">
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
            <div className="team-member-item wow fadeInUp" data-wow-delay="0.6s">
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
          <div className="col-lg-3 col-md-6">
            <div className="team-member-item wow fadeInUp" data-wow-delay="0.8s">
              <div className="team-image">
                <figure className="image-anime">
                  <Image src={imgTeam5} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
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
                <h3>guy hawkins</h3>
                <p>head of worship team</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="team-member-item wow fadeInUp" data-wow-delay="1s">
              <div className="team-image">
                <figure className="image-anime">
                  <Image src={imgTeam6} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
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
                <h3>eleanor pena</h3>
                <p>pastor</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="team-member-item wow fadeInUp" data-wow-delay="1.2s">
              <div className="team-image">
                <figure className="image-anime">
                  <Image src={imgTeam7} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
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
                <h3>robert fox</h3>
                <p>head of worship team</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="team-member-item wow fadeInUp" data-wow-delay="1.4s">
              <div className="team-image">
                <figure className="image-anime">
                  <Image src={imgTeam8} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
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
                <h3>arlene mcCoy</h3>
                <p>head of worship team</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
