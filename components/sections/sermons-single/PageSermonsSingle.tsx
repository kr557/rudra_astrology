import Image from "next/image";
import AudioPlayer from "@/components/ui/AudioPlayer";
import imgSermonsImg1 from "@/public/images/sermons-img-1.jpg";

export default function PageSermonsSingle() {
  return (
    <div className="page-sermons-single">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="sermons-single-content">
              <div className="sermons-audio-player">
                <AudioPlayer src="https://demo.awaikenthemes.com/assets/videos/avenix-audio.mp3" />
              </div>
              <div className="sermons-featured-image">
                <figure className="image-anime reveal">
                  <Image src={imgSermonsImg1} alt="" />
                </figure>
              </div>
              <div className="sermons-entry">
                <h2 className="text-anime-style-2" data-cursor="-opaque">Sermon Notes:-</h2>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  Join us for an inspiring sermon on "Start a New Way of Living." Discover how embracing faith can transform your life, guiding you towards a path of purpose, fulfillment, and joy. Through powerful scripture, heartfelt worship, and practical teachings, we will explore how to let go of past burdens, adopt a Christ-centered mindset, and live in alignment with God's plan. Whether you're seeking a fresh start or deeper spiritual growth, this sermon will provide the encouragement and tools you need to embark on a transformative journey. Come and experience the blessings of a renewed life in Christ.
                </p>
                <p className="wow fadeInUp" data-wow-delay="0.4s">
                  Discover how faith can transform your life. Learn to let go of past burdens, embrace a Christ-centered mindset, and live in alignment with God's plan. Experience the blessings of a renewed life in Christ.
                </p>
                <p className="wow fadeInUp" data-wow-delay="0.6s">
                  where we explore the profound impact of embracing faith in Christ. This sermon is designed to guide you through the process of letting go of past burdens and adopting a Christ-centered mindset, helping you to align your life with God's divine plan. Through engaging scripture, heartfelt worship, and practical teachings, you'll learn how to navigate life's challenges with a renewed sense of purpose and joy. Whether you're seeking a fresh start, deeper spiritual growth, or simply a more fulfilling path, this message will provide the tools and inspiration you need. Our community is dedicated to supporting each other on this journey, fostering an environment of love, support, and spiritual enrichment. Experience the peace, joy, and fulfillment that come from living a life renewed in faith. Don't miss this opportunity to start anew and discover the incredible blessings that await you in a Christ-centered life. Come and be a part of this life-changing experience. Are you feeling weighed down by the burdens of your past? Do you yearn for a fresh start and a new direction in life? Join us for an enlightening and transformative sermon titled "Start a New Way of Living," where we delve into the remarkable journey of spiritual renewal and rediscovery through faith in Christ. This sermon will provide you with the tools and insights needed to embrace a new way of living, centered on the teachings and love of Jesus Christ.
                </p>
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
            <div className="sermons-sidebar wow fadeInUp" data-wow-delay="0.25s">
              <div className="about-sermons-sidebar">
                <div className="about-sermons-title">
                  <h3>about the sermons</h3>
                </div>
                <div className="about-sermons-item">
                  <div className="icon-box">
                    <i className="fa-solid fa-user" />
                  </div>
                  <div className="about-sermons-content">
                    <h3>sermon from</h3>
                    <p>john due</p>
                  </div>
                </div>
                <div className="about-sermons-item">
                  <div className="icon-box">
                    <i className="fa-solid fa-tag" />
                  </div>
                  <div className="about-sermons-content">
                    <h3>categories</h3>
                    <p>pray</p>
                  </div>
                </div>
                <div className="about-sermons-item">
                  <div className="icon-box">
                    <i className="fa-solid fa-calendar-days" />
                  </div>
                  <div className="about-sermons-content">
                    <h3>date & time</h3>
                    <p>aug 03 - on 7:00 am - 11:00 am</p>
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
