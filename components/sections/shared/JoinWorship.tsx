import Image from "next/image";
import imgJoinWorshipImg1 from "@/public/images/join-worship-img-1.jpg";
import imgJoinWorshipImg2 from "@/public/images/join-worship-img-2.jpg";
import imgJoinWorshipImg3 from "@/public/images/join-worship-img-3.jpg";
import imgJoinWorshipImg4 from "@/public/images/join-worship-img-4.jpg";

export default function JoinWorship() {
  return (
    <div className="join-worship">
      <div className="container">
        <div className="row section-row">
          <div className="col-lg-12">
            <div className="section-title">
              <h3 className="wow fadeInUp">worship with us</h3>
              <h2 className="text-anime-style-2" data-cursor="-opaque">
                Join us on Sunday at
                {" "}
                <span>8:00 & 9:00 AM</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6">
            <div className="highlighted-worship-item wow fadeInUp">
              <div className="highlighted-worship-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgJoinWorshipImg1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="highlighted-worship-body">
                <div className="highlighted-worship-content">
                  <h3>youth worship</h3>
                  <p>Engaging teens in faith, fellowship, growth.</p>
                </div>
                <div className="highlighted-worship-btn">
                  <a href="#" className="readmore-btn">
                    <img src="/images/arrow-white.svg" alt="" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="worship-box">
              <div className="worship-item wow fadeInUp" data-wow-delay="0.25s">
                <div className="worship-image">
                  <figure>
                    <a href="#" className="image-anime" data-cursor-text="View">
                      <Image src={imgJoinWorshipImg2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                    </a>
                  </figure>
                </div>
                <div className="worship-body">
                  <div className="worship-content">
                    <h3>children's worship</h3>
                    <p>Fun, faith-filled worship for kids ages 4-12.</p>
                  </div>
                  <div className="worship-btn">
                    <a href="#" className="readmore-btn">
                      <img src="/images/arrow-white.svg" alt="" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="worship-item wow fadeInUp" data-wow-delay="0.5s">
                <div className="worship-image">
                  <figure>
                    <a href="#" className="image-anime" data-cursor-text="View">
                      <Image src={imgJoinWorshipImg3} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                    </a>
                  </figure>
                </div>
                <div className="worship-body">
                  <div className="worship-content">
                    <h3>sunday school worship</h3>
                    <p>Learning and worship for all ages.</p>
                  </div>
                  <div className="worship-btn">
                    <a href="#" className="readmore-btn">
                      <img src="/images/arrow-white.svg" alt="" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="worship-item wow fadeInUp" data-wow-delay="0.75s">
                <div className="worship-image">
                  <figure>
                    <a href="#" className="image-anime" data-cursor-text="View">
                      <Image src={imgJoinWorshipImg4} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                    </a>
                  </figure>
                </div>
                <div className="worship-body">
                  <div className="worship-content">
                    <h3>children's worship</h3>
                    <p>Fun, faith-filled worship for kids ages 4-12.</p>
                  </div>
                  <div className="worship-btn">
                    <a href="#" className="readmore-btn">
                      <img src="/images/arrow-white.svg" alt="" />
                    </a>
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
