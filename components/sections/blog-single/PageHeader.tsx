export default function PageHeader() {
  return (
    <div className="page-header parallaxie">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="page-header-box">
              <h1 className="text-anime-style-2" data-cursor="-opaque">
                This Week's Sermon Embracing Forgiveness
              </h1>
              <div className="post-single-meta wow fadeInUp">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <i className="fa-regular fa-user" />
                    {" "}
                    admin
                  </li>
                  <li className="breadcrumb-item">
                    <i className="fa-regular fa-clock" />
                    {" "}
                    26 july 2024
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
