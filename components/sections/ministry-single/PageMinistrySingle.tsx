import Image from "next/image";
import Slider from "@/components/ui/Slider";
import imgMinistriesImg1 from "@/public/images/ministries-img-1.jpg";
import imgMinistriesImg2 from "@/public/images/ministries-img-2.jpg";
import imgMinistriesImg3 from "@/public/images/ministries-img-3.jpg";
import imgMinistryEntryImg1 from "@/public/images/ministry-entry-img-1.jpg";
import imgMinistryEntryImg2 from "@/public/images/ministry-entry-img-2.jpg";

export default function PageMinistrySingle() {
  return (
    <div className="page-ministry-single">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="ministry-single-content">
              <Slider variant="ministry-single" className="ministry-single-slider">
                <div className="swiper">
                  <div className="swiper-wrapper">
                    <div className="swiper-slide">
                      <div className="ministry-slider-image">
                        <figure className="image-anime">
                          <Image src={imgMinistriesImg1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                        </figure>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="ministry-slider-image">
                        <figure className="image-anime">
                          <Image src={imgMinistriesImg2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                        </figure>
                      </div>
                    </div>
                    <div className="swiper-slide">
                      <div className="ministry-slider-image">
                        <figure className="image-anime">
                          <Image src={imgMinistriesImg3} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                        </figure>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-pagination" />
                </div>
              </Slider>
              <div className="ministry-entry">
                <h2 className="text-anime-style-2" data-cursor="-opaque">Welcome to Children's Ministry!</h2>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  Welcome to our Children's Ministry, where we nurture the spiritual growth of our youngest members in a fun and engaging environment. Our programs are designed to teach children about the love of Jesus through interactive Bible stories, worship, crafts, and games. We aim to create a safe and welcoming space where children can develop their faith, make new friends, and build a strong foundation in Christian values. Our dedicated team of volunteers is passionate about guiding each child on their spiritual journey. Join us and let your child experience the joy and excitement of learning about God's love!
                </p>
                <p className="wow fadeInUp" data-wow-delay="0.4s">
                  Kids learn about Jesus through interactive Bible stories, worship, crafts, and games. Our dedicated volunteers provide a safe space for children to grow in faith, make friends, and build a foundation in Christian values.
                </p>
                <p className="wow fadeInUp" data-wow-delay="0.6s">
                  Whether it's through Sunday School, Vacation Bible School, or special events throughout the year, our goal is to support and inspire each child to grow closer to God and to understand His immense love for them. Join us and watch your child thrive in a community that celebrates their unique gifts and encourages their spiritual growth.
                </p>
                <h2 className="text-anime-style-2" data-cursor="-opaque">Children's Ministry Features</h2>
                <p className="wow fadeInUp" data-wow-delay="0.8s">
                  Our Children's Ministry offers interactive Bible stories, spirited worship, creative crafts, and fun games in a safe, faith-building environment.
                </p>
                <ul className="wow fadeInUp" data-wow-delay="1s">
                  <li>Interactive Stories</li>
                  <li>Spirited Worship</li>
                  <li>Creative Crafts</li>
                  <li>Exciting Games</li>
                  <li>Dedicated Volunters</li>
                  <li>Safe Environment</li>
                  <li>Faith Development</li>
                  <li>Friendship Building</li>
                </ul>
                <div className="ministry-entry-image">
                  <div className="row">
                    <div className="col-md-6 col-12">
                      <div className="ministry-entry-img-1">
                        <figure className="image-anime reveal">
                          <Image src={imgMinistryEntryImg1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                        </figure>
                      </div>
                    </div>
                    <div className="col-md-6 col-12">
                      <div className="ministry-entry-img-2">
                        <figure className="image-anime reveal">
                          <Image src={imgMinistryEntryImg2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                        </figure>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ministry-single-faqs">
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
                          We demonstrate love through compassionate ministry, supportive relationships, and inclusive community practices.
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
                          We demonstrate love through compassionate ministry, supportive relationships, and inclusive community practices.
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
                          We demonstrate love through compassionate ministry, supportive relationships, and inclusive community practices.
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
                          We demonstrate love through compassionate ministry, supportive relationships, and inclusive community practices.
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
                          We demonstrate love through compassionate ministry, supportive relationships, and inclusive community practices.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="ministry-single-sidebar wow fadeInUp" data-wow-delay="0.25s">
              <div className="ministry-single-box">
                <div className="ministry-single-info">
                  <div className="icon-box">
                    <i className="fa-regular fa-clock" />
                  </div>
                  <div className="ministry-single-info-content">
                    <h3>meeting times</h3>
                  </div>
                </div>
                <div className="ministry-single-info-list">
                  <ul>
                    <li>Tuesdays, 12:30pm - 3:00pm</li>
                    <li>Thursdays, 9:00am - 11:00am</li>
                  </ul>
                </div>
              </div>
              <div className="ministry-single-box">
                <div className="ministry-single-info">
                  <div className="icon-box">
                    <i className="fa-solid fa-calendar-days" />
                  </div>
                  <div className="ministry-single-info-content">
                    <h3>schedule</h3>
                  </div>
                </div>
                <div className="ministry-single-info-list">
                  <ul>
                    <li>10:00 AM - Welcome kids and playtime</li>
                    <li>10:20 AM - Worship</li>
                    <li>10:35 AM - Large group lesson</li>
                    <li>11:00 AM - Age group split off</li>
                    <li>11:45 AM - Closing time</li>
                  </ul>
                </div>
              </div>
              <div className="ministry-single-box">
                <div className="ministry-single-info">
                  <div className="icon-box">
                    <i className="fa-solid fa-location-dot" />
                  </div>
                  <div className="ministry-single-info-content">
                    <h3>location</h3>
                  </div>
                </div>
                <div className="ministry-single-info-list">
                  <ul>
                    <li>Lorem ipsum is a placeholder text commonly used to demonstrate</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
