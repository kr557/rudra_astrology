import ContactForm from "@/components/ui/ContactForm";

export default function PageContactUs() {
  return (
    <div className="page-contact-us">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="contact-information">
              <div className="section-title">
                <h3 className="wow fadeInUp">contact us</h3>
                <h2 className="text-anime-style-2" data-cursor="-opaque">
                  Reach Out to Our
                  {" "}
                  <span>Church Support</span>
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.25s">
                  Contact us for support, information, or to get involved. We're here to help and welcome you to our community.
                </p>
              </div>
              <div className="contact-info-list">
                <div className="contact-info-item wow fadeInUp" data-wow-delay="0.25s">
                  <div className="icon-box">
                    <img src="/images/icon-phone.svg" alt="" />
                  </div>
                  <div className="contact-info-content">
                    <p>give us a call</p>
                    <h3>(+01) 789 859 654</h3>
                  </div>
                </div>
                <div className="contact-info-item wow fadeInUp" data-wow-delay="0.5s">
                  <div className="icon-box">
                    <img src="/images/icon-mail.svg" alt="" />
                  </div>
                  <div className="contact-info-content">
                    <p>Send us a message</p>
                    <h3>info@domain.com</h3>
                  </div>
                </div>
                <div className="contact-info-item wow fadeInUp" data-wow-delay="0.75s">
                  <div className="icon-box">
                    <img src="/images/icon-location.svg" alt="" />
                  </div>
                  <div className="contact-info-content">
                    <p>Visit our location</p>
                    <h3>786 Maple Avenue Smalltown, USA 67890</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="contact-us-form wow fadeInUp" data-wow-delay="0.25s">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
