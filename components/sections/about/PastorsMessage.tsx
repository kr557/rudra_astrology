import Image from "next/image";
import imgPastorsImage from "@/public/images/pastors-image.jpg";

export default function PastorsMessage() {
  return (
    <div className="pastors-message">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="pastors-image">
              <figure className="image-anime reveal">
                <Image loading="eager" src={imgPastorsImage} alt="" />
              </figure>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="pastors-content">
              <div className="section-title">
                <h3 className="wow fadeInUp">pastors message</h3>
                <h2 className="text-anime-style-2" data-cursor="-opaque">
                  Your generosity makes a
                  {" "}
                  <span>profound impact</span>
                </h2>
              </div>
              <div className="pastors-content-body">
                <h3 className="wow fadeInUp" data-wow-delay="0.25s">
                  Our mission is to share God's love, foster spiritual growth, and serve our community with compassion and purpose.
                </h3>
                <p className="wow fadeInUp" data-wow-delay="0.5s">
                  We would love to get to know you better. Feel free to reach out to us through our Contact Us page, or join us for one of our upcoming services or events. Our doors are always open, and we look forward to welcoming you into our church family.
                </p>
              </div>
              <div className="pastors-signature">
                <div className="pastors-signature-img">
                  <img src="/images/pastors-signature.svg" alt="" />
                </div>
                <div className="pastors-signature-content">
                  <p>senior pastor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
