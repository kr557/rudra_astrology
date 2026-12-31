import Image from "next/image";
import imgCampaignImg1 from "@/public/images/campaign-img-1.jpg";
import imgCampaignImg2 from "@/public/images/campaign-img-2.jpg";
import imgCampaignImg3 from "@/public/images/campaign-img-3.jpg";
import imgCampaignImg4 from "@/public/images/campaign-img-4.jpg";
import imgCampaignImg5 from "@/public/images/campaign-img-5.jpg";
import imgCampaignImg6 from "@/public/images/campaign-img-6.jpg";

export default function PageCampaign() {
  return (
    <div className="page-campaign">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6">
            <div className="campaign-item wow fadeInUp">
              <div className="campaign-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgCampaignImg1} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="campaign-body">
                <div className="campaign-content">
                  <h2>Kids Sports Activity</h2>
                  <p>Find out which items we need for our chur5h's programs and services.</p>
                </div>
                <div className="campaign-btn">
                  <a href="#" className="read-more-btn">donate</a>
                </div>
                <div className="skills-progress-bar">
                  <div className="skillbar" data-percent="40%">
                    <div className="skill-data">
                      <div className="skill-title">
                        <span>$0</span>
                        {" "}
                        of $9,870
                      </div>
                      <div className="skill-no">
                        <span>40%</span>
                        {" "}
                        Donations
                      </div>
                    </div>
                    <div className="skill-progress">
                      <div className="count-bar" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="campaign-item wow fadeInUp" data-wow-delay="0.25s">
              <div className="campaign-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgCampaignImg2} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="campaign-body">
                <div className="campaign-content">
                  <h2>Current Fundraising Campaigns</h2>
                  <p>Find out how you can contribute to our ongoing fundraising efforts.</p>
                </div>
                <div className="campaign-btn">
                  <a href="#" className="read-more-btn">donate</a>
                </div>
                <div className="skills-progress-bar">
                  <div className="skillbar" data-percent="98%">
                    <div className="skill-data">
                      <div className="skill-title">
                        <span>$0</span>
                        {" "}
                        of $9,870
                      </div>
                      <div className="skill-no">
                        <span>98%</span>
                        {" "}
                        Donations
                      </div>
                    </div>
                    <div className="skill-progress">
                      <div className="count-bar" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="campaign-item wow fadeInUp" data-wow-delay="0.5s">
              <div className="campaign-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgCampaignImg3} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="campaign-body">
                <div className="campaign-content">
                  <h2>endowment gifts</h2>
                  <p>Learn about making endowment gifts to secure the future of our church.</p>
                </div>
                <div className="campaign-btn">
                  <a href="#" className="read-more-btn">donate</a>
                </div>
                <div className="skills-progress-bar">
                  <div className="skillbar" data-percent="77%">
                    <div className="skill-data">
                      <div className="skill-title">
                        <span>$0</span>
                        {" "}
                        of $9,870
                      </div>
                      <div className="skill-no">
                        <span>77%</span>
                        {" "}
                        Donations
                      </div>
                    </div>
                    <div className="skill-progress">
                      <div className="count-bar" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="campaign-item wow fadeInUp" data-wow-delay="0.75s">
              <div className="campaign-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgCampaignImg4} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="campaign-body">
                <div className="campaign-content">
                  <h2>tithes and offerings</h2>
                  <p>Understand the significance of regular tithes and offerings in sustaining.</p>
                </div>
                <div className="campaign-btn">
                  <a href="#" className="read-more-btn">donate</a>
                </div>
                <div className="skills-progress-bar">
                  <div className="skillbar" data-percent="93%">
                    <div className="skill-data">
                      <div className="skill-title">
                        <span>$0</span>
                        {" "}
                        of $9,870
                      </div>
                      <div className="skill-no">
                        <span>93%</span>
                        {" "}
                        Donations
                      </div>
                    </div>
                    <div className="skill-progress">
                      <div className="count-bar" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="campaign-item wow fadeInUp" data-wow-delay="1s">
              <div className="campaign-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgCampaignImg5} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="campaign-body">
                <div className="campaign-content">
                  <h2>planned giving</h2>
                  <p>Explore planned giving options to leave a lasting legacy for our church.</p>
                </div>
                <div className="campaign-btn">
                  <a href="#" className="read-more-btn">donate</a>
                </div>
                <div className="skills-progress-bar">
                  <div className="skillbar" data-percent="60%">
                    <div className="skill-data">
                      <div className="skill-title">
                        <span>$0</span>
                        {" "}
                        of $9,870
                      </div>
                      <div className="skill-no">
                        <span>60%</span>
                        {" "}
                        Donations
                      </div>
                    </div>
                    <div className="skill-progress">
                      <div className="count-bar" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="campaign-item wow fadeInUp" data-wow-delay="1.25s">
              <div className="campaign-image">
                <figure>
                  <a href="#" className="image-anime" data-cursor-text="View">
                    <Image src={imgCampaignImg6} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
                  </a>
                </figure>
              </div>
              <div className="campaign-body">
                <div className="campaign-content">
                  <h2>community fundraisers</h2>
                  <p>Join us in community fundraisers to support various church initiatives.</p>
                </div>
                <div className="campaign-btn">
                  <a href="#" className="read-more-btn">donate</a>
                </div>
                <div className="skills-progress-bar">
                  <div className="skillbar" data-percent="80%">
                    <div className="skill-data">
                      <div className="skill-title">
                        <span>$0</span>
                        {" "}
                        of $9,870
                      </div>
                      <div className="skill-no">
                        <span>80%</span>
                        {" "}
                        Donations
                      </div>
                    </div>
                    <div className="skill-progress">
                      <div className="count-bar" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-12">
            <div className="page-pagination wow fadeInUp" data-wow-delay="0.5s">
              <ul className="pagination">
                <li>
                  <a href="#">
                    <i className="fa-solid fa-arrow-left-long" />
                  </a>
                </li>
                <li className="active">
                  <a href="#">1</a>
                </li>
                <li>
                  <a href="#">2</a>
                </li>
                <li>
                  <a href="#">3</a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa-solid fa-arrow-right-long" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
