import Image from "next/image";
import Slider from "@/components/ui/Slider";
import imgCoreValueImg from "@/public/images/core-value-img.jpg";

export default function CoreValue() {
  return (
    <div className="core-value">
      <div className="container">
        <div className="row align-items-center section-row">
          <div className="col-lg-12">
            <div className="section-title">
              <h3 className="wow fadeInUp">our core value</h3>
              <h2 className="text-anime-style-2" data-cursor="-opaque">
                Foundations of Our Faith and
                {" "}
                <span>Community Life</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="row align-items-center">
          <div className="col-lg-6">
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
          <div className="col-lg-6">
            <Slider variant="core-value" className="core-value-slider">
              <div className="swiper">
                <div className="swiper-wrapper">
                  <div className="swiper-slide">
                    <div className="core-value-slider-img">
                      <figure className="image-anime">
                        <Image src={imgCoreValueImg} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                      </figure>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="core-value-slider-img">
                      <figure className="image-anime">
                        <Image src={imgCoreValueImg} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                      </figure>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="core-value-slider-img">
                      <figure className="image-anime">
                        <Image src={imgCoreValueImg} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                      </figure>
                    </div>
                  </div>
                </div>
                <div className="core-value-btn">
                  <div className="core-value-button-prev" />
                  <div className="core-value-button-next" />
                </div>
              </div>
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
}
