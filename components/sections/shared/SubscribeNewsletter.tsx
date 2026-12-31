import StaticForm from "@/components/ui/StaticForm";

export default function SubscribeNewsletter() {
  return (
    <div className="subscribe-newsletter parallaxie">
      <div className="container">
        <div className="row section-row">
          <div className="col-lg-12">
            <div className="section-title">
              <h3 className="wow fadeInUp">subscribe newsletter</h3>
              <h2 className="text-anime-style-2" data-cursor="-opaque">
                Keep Up With Our
                {" "}
                <span>Latest News</span>
              </h2>
              <p className="wow fadeInUp" data-wow-delay="0.25s">
                Subscribe to our newsletter to stay informed about upcoming events, inspiring messages, and the latest news from our church community.
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="subscribe-newsletter-form wow fadeInUp" data-wow-delay="0.5s">
              <StaticForm id="newslettersForm">
                <div className="form-group">
                  <input type="email" name="email" className="form-control" id="mail" placeholder="Your Email..." required />
                  {" "}
                  <button type="submit" className="subscribe-btn">subscribe</button>
                </div>
              </StaticForm>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
