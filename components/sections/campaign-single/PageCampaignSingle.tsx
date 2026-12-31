import Image from "next/image";
import StaticForm from "@/components/ui/StaticForm";
import imgCampaignGallery1 from "@/public/images/campaign-gallery-1.jpg";
import imgCampaignGallery2 from "@/public/images/campaign-gallery-2.jpg";
import imgCampaignGallery3 from "@/public/images/campaign-gallery-3.jpg";
import imgCampaignGallery4 from "@/public/images/campaign-gallery-4.jpg";
import imgCampaignImg1 from "@/public/images/campaign-img-1.jpg";

export default function PageCampaignSingle() {
  return (
    <div className="page-campaign-single">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="campaign-single-content">
              <div className="campaign-featured-image">
                <figure className="image-anime reveal">
                  <Image src={imgCampaignImg1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                </figure>
              </div>
              <div className="campaign-donate-box">
                <div className="skills-progress-bar">
                  <div className="skillbar" data-percent="68%">
                    <div className="skill-progress">
                      <div className="count-bar" />
                    </div>
                  </div>
                </div>
                <div className="campaign-donate-content">
                  <div className="campaign-donate-item campaign-raised">
                    <h3>
                      $
                      <span className="counter">9,870</span>
                    </h3>
                    <p>raised</p>
                  </div>
                  <div className="campaign-donate-item campaign-donations">
                    <h3>
                      $
                      <span className="counter">00</span>
                    </h3>
                    <p>donations</p>
                  </div>
                  <div className="campaign-donate-item campaign-goal">
                    <h3>
                      $
                      <span className="counter">3000</span>
                    </h3>
                    <p>goal</p>
                  </div>
                </div>
              </div>
              <div className="campaign-entry">
                <h2 className="text-anime-style-2" data-cursor="-opaque">
                  Donate for Kid's Sports Activities Today!
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  Support our kids by donating to our church's sports activities program. Your contributions provide equipment, uniforms, and opportunities for children to participate in healthy, fun, and team-building activities. Help us promote fitness, teamwork, and community spirit among our youth. Every donation makes a difference. Thank you for your generosity!
                </p>
                <p className="wow fadeInUp" data-wow-delay="0.4s">
                  we can ensure every child has the chance to participate and grow. Every donation, big or small, makes a significant impact. Thank you for helping us nurture the physical and spiritual well-being of our children!
                </p>
                <ul className="wow fadeInUp" data-wow-delay="0.6s">
                  <li>Help kids participate in fun, healthy activities.</li>
                  <li>Teach kids valuable skills in cooperation.</li>
                  <li>Your donations fund essential sports gear.</li>
                  <li>Strengthen the bonds within our church.</li>
                  <li>Encourage physical activity and a healthy lifestyle.</li>
                  <li>Ensure all children have the opportunity to join.</li>
                </ul>
                <div className="campaign-entry-gallery">
                  <div className="row gallery-items">
                    <div className="col-lg-3 col-6">
                      <div className="campaign-gallery wow fadeInUp" data-wow-delay="0.2s" data-cursor-text="View">
                        <a href="/images/campaign-gallery-1.jpg">
                          <figure className="image-anime">
                            <Image src={imgCampaignGallery1} sizes="(max-width: 991px) 100vw, 50vw" alt="img" />
                          </figure>
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="campaign-gallery wow fadeInUp" data-wow-delay="0.4s" data-cursor-text="View">
                        <a href="/images/campaign-gallery-2.jpg">
                          <figure className="image-anime">
                            <Image src={imgCampaignGallery2} sizes="(max-width: 991px) 100vw, 50vw" alt="img" />
                          </figure>
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="campaign-gallery wow fadeInUp" data-wow-delay="0.6s" data-cursor-text="View">
                        <a href="/images/campaign-gallery-3.jpg">
                          <figure className="image-anime">
                            <Image src={imgCampaignGallery3} sizes="(max-width: 991px) 100vw, 50vw" alt="img" />
                          </figure>
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="campaign-gallery wow fadeInUp" data-wow-delay="0.8s" data-cursor-text="View">
                        <a href="/images/campaign-gallery-4.jpg">
                          <figure className="image-anime">
                            <Image src={imgCampaignGallery4} sizes="(max-width: 991px) 100vw, 50vw" alt="img" />
                          </figure>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="campaign-single-faqs">
                <div className="section-title">
                  <h2 className="text-anime-style-2" data-cursor="-opaque">Our Core Value</h2>
                </div>
                <div className="core-value-faqs-accordion" id="accordion">
                  <div className="accordion-item wow fadeInUp">
                    <h2 className="accordion-header" id="headingOne">
                      <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                        Why is faith a core value?
                      </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordion">
                      <div className="accordion-body">
                        <p>
                          We demonstrate love through compassionate service, supportive relationships, and inclusive community practices.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item wow fadeInUp" data-wow-delay="0.25s">
                    <h2 className="accordion-header" id="headingTwo">
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                        How does the church demonstrate love?
                      </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordion">
                      <div className="accordion-body">
                        <p>
                          We demonstrate love through compassionate service, supportive relationships, and inclusive community practices.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item wow fadeInUp" data-wow-delay="0.5s">
                    <h2 className="accordion-header" id="headingThree">
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                        How is community fostered within the church?
                      </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordion">
                      <div className="accordion-body">
                        <p>
                          We demonstrate love through compassionate service, supportive relationships, and inclusive community practices.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item wow fadeInUp" data-wow-delay="0.75s">
                    <h2 className="accordion-header" id="headingfour">
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapsefour" aria-expanded="false" aria-controls="collapsefour">
                        What is the importance of spiritual growth?
                      </button>
                    </h2>
                    <div id="collapsefour" className="accordion-collapse collapse" aria-labelledby="headingfour" data-bs-parent="#accordion">
                      <div className="accordion-body">
                        <p>
                          We demonstrate love through compassionate service, supportive relationships, and inclusive community practices.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item wow fadeInUp" data-wow-delay="1s">
                    <h2 className="accordion-header" id="headingfive">
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapsefive" aria-expanded="false" aria-controls="collapsefive">
                        How do these values shape church activities?
                      </button>
                    </h2>
                    <div id="collapsefive" className="accordion-collapse collapse" aria-labelledby="headingfive" data-bs-parent="#accordion">
                      <div className="accordion-body">
                        <p>
                          We demonstrate love through compassionate service, supportive relationships, and inclusive community practices.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="sermons-social-sharing wow fadeInUp" data-wow-delay="0.5s">
                <div className="sermons-social-sharing-title">
                  <h3>Share This Sermon :</h3>
                </div>
                <div className="sermons-social-sharing-list">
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
          <div className="col-lg-4">
            <div className="campaign-single-sidebar">
              <div className="campaign-sidebar-title">
                <h3 className="wow fadeInUp">
                  <span>give</span>
                  {" "}
                  today
                </h3>
                <p className="wow fadeInUp" data-wow-delay="0.25s">
                  Every time you give to find Faith Church, you're helping fulfill the mission.
                </p>
              </div>
              <div className="campaign-donate-form">
                <StaticForm id="donateForm">
                  <div className="campaign-donate-value">
                    <div className="form-group mb-4">
                      <input type="text" name="text" className="form-control" id="text" placeholder="donate now ..." required />
                      <div className="help-block with-errors" />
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
                        <input type="radio" id="value4" name="value" value="value4" defaultChecked />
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
                  </div>
                  <div className="donate-payment-method">
                    <div className="payment-method-title">
                      <h3>select payment method</h3>
                    </div>
                    <div className="donate-payment-type">
                      <div className="payment-method">
                        <input type="radio" id="test" name="payment" value="Test" defaultChecked />
                        {" "}
                        <label htmlFor="test">test donation</label>
                      </div>
                      <div className="payment-method">
                        <input type="radio" id="Offline" name="payment" value="Offline" />
                        {" "}
                        <label htmlFor="Offline">offline donation</label>
                      </div>
                    </div>
                  </div>
                  <div className="donar-personal-info">
                    <div className="row">
                      <div className="form-group col-6 mb-3">
                        <input type="text" name="name" className="form-control" id="fname" placeholder="First Name" required />
                      </div>
                      <div className="form-group col-6 mb-3">
                        <input type="text" name="name" className="form-control" id="lname" placeholder="Last Name" required />
                      </div>
                      <div className="form-group mb-3">
                        <input type="email" name="email" className="form-control" id="email" placeholder="Email Address" required />
                      </div>
                      <div className="donar-personal-form-account">
                        <div className="donar-personal-create-account">
                          <input type="checkbox" id="vehicle1" name="vehicle1" value="Bike" />
                          {" "}
                          <label htmlFor="vehicle1">create account</label>
                        </div>
                        <div className="donar-personal-login-account">
                          <p>
                            Already Have Account?
                            {" "}
                            <a href="#">login</a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group-btn">
                    <button type="submit" className="btn-default">donate now</button>
                    <div id="msgSubmit" className="h3 hidden" />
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
