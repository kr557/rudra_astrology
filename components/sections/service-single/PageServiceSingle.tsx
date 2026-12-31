import Image from "next/image";
import Slider from "@/components/ui/Slider";
import imgServiceSingleImg from "@/public/images/service-single-img.jpg";

export default function PageServiceSingle() {
  return (
    <div className="page-service-single">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="service-single-content">
              <Slider variant="service-single" className="service-single-slider">
                <div className="swiper">
                  <div className="swiper-wrapper">
                    <div className="swiper-slide">
                      <div className="service-slider-image">
                        <figure>
                          <Image src={imgServiceSingleImg} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                        </figure>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="service-slider-image">
                        <figure>
                          <Image src={imgServiceSingleImg} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                        </figure>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="service-slider-image">
                        <figure>
                          <Image src={imgServiceSingleImg} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                        </figure>
                      </div>
                    </div>
                  </div>
                  <div className="service-single-btn">
                    <div className="service-single-button-prev" />
                    <div className="service-single-button-next" />
                  </div>
                </div>
              </Slider>
              <div className="service-entry">
                <h2 className="text-anime-style-2" data-cursor="-opaque">Christmas Eve Candlelight Service</h2>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  Join us for the Christmas Eve Candlelight Service to celebrate the birth of Jesus Christ. Enjoy an evening of carols, scripture readings, and worship in a avenix, candlelit setting. Bring family and friends to share in this beautiful tradition and experience the true spirit of Christmas together.
                </p>
                <p className="wow fadeInUp" data-wow-delay="0.4s">
                  Celebrate Jesus' birth at our Christmas Eve Candlelight Service with carols, scripture readings, and worship in a avenix, candlelit setting. Bring family and friends.
                </p>
                <ul className="wow fadeInUp" data-wow-delay="0.6s">
                  <li>Uplifting carols and scripture readings</li>
                  <li>Atmosphere avenix, candlelit setting</li>
                  <li>Fellowship Gather with family and friends</li>
                  <li>Reflect Embrace the true spirit of Christmas</li>
                </ul>
              </div>
              <div className="service-single-faqs">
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
            </div>
          </div>
          <div className="col-lg-4">
            <div className="service-sidebar">
              <div className="service-catagery-list wow fadeInUp">
                <h3>our services</h3>
                <ul>
                  <li>
                    <a href="#">support groups</a>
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
                  <li>
                    <a href="#">midweek prayer</a>
                  </li>
                </ul>
              </div>
              <div className="sidebar-cta-box wow fadeInUp" data-wow-delay="0.25s">
                <div className="cta-contact-item">
                  <div className="icon-box">
                    <img src="/images/icon-sidebar-cta.svg" alt="" />
                  </div>
                  <div className="cta-contact-content">
                    <h2>We're Here Help</h2>
                    <p>
                      Need assistance? We're here to help with support, guidance, and resources. Reach out to us anytime.
                    </p>
                  </div>
                  <div className="cta-contact-btn">
                    <a href="#" className="btn-default btn-highlighted">contact now</a>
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
