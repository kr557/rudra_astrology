import Image from "next/image";
import Link from "next/link";
import img404ErrorImg from "@/public/images/404-error-img.png";

export default function ErrorPage() {
  return (
    <div className="error-page">
      <div className="container">
        <div className="row">
          <div className="error-page-image wow fadeInUp" data-wow-delay="0.25s">
            <Image src={img404ErrorImg} sizes="(max-width: 991px) 100vw, 50vw" alt="" />
          </div>
          <div className="error-page-content">
            <div className="error-page-content-heading">
              <h2 className="text-anime-style-2" data-cursor="-opaque">
                <span>Oops!</span>
                {" "}
                Page Not Found
              </h2>
            </div>
            <div className="error-page-content-body">
              <p className="wow fadeInUp" data-wow-delay="0.25s">The page you are looking for does not exist</p>
              <Link className="btn-default wow fadeInUp" data-wow-delay="0.5s" href="/">Back To Home</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
