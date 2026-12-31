import Link from "next/link";

export default function PageHeader({
  title,
  crumb,
  parent,
}: {
  title: React.ReactNode;
  crumb: string;
  parent?: { label: string; href: string };
}) {
  return (
    <div className="page-header">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-12">
            <div className="page-header-box">
              <h1 className="text-anime-style-2" data-cursor="-opaque">
                {title}
              </h1>
              <nav className="wow fadeInUp">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href="/">home</Link>
                  </li>
                  {parent && (
                    <li className="breadcrumb-item">
                      <Link href={parent.href}>{parent.label}</Link>
                    </li>
                  )}
                  <li className="breadcrumb-item active" aria-current="page">
                    {crumb}
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
