"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dictionaries, homePath, localeFromPath } from "@/lib/i18n";
import { site } from "@/lib/site";

const socials = ["facebook-f", "x-twitter", "linkedin-in", "instagram"];

export default function Footer() {
  const locale = localeFromPath(usePathname());
  const t = dictionaries[locale];
  const home = homePath(locale);

  return (
    <footer className="main-footer" lang={locale}>
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className="about-footer">
              <div className="footer-logo">
                <img src="/images/logo/logo-white-2.svg" style={{ width: 120 }} alt={site.name} />
              </div>
              <div className="about-footer-content">
                <p>{t.footer.about}</p>
              </div>
              <div className="footer-social-links">
                <ul>
                  {socials.map((name) => (
                    <li key={name}>
                      <a href="#" aria-label={name}>
                        <i className={`fa-brands fa-${name}`} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="col-lg-2 col-md-3 col-6">
            <div className="footer-links">
              <h3>{t.footer.links}</h3>
              <ul>
                <li>
                  <Link href={home}>{t.nav.home}</Link>
                </li>
                <li>
                  <Link href={`${home}#home-about`}>{t.nav.about}</Link>
                </li>
                <li>
                  <Link href={`${home}#home-services`}>{t.nav.services}</Link>
                </li>
                <li>
                  <Link href={`${home}#home-contact`}>{t.nav.contact}</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-3 col-md-4 col-6">
            <div className="footer-links">
              <h3>{t.footer.services}</h3>
              <ul>
                {t.services.items.map(({ title }) => (
                  <li key={title}>
                    <Link href={`${home}#home-services`}>{title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-lg-3 col-md-5">
            <div className="footer-contact">
              <h3>{t.footer.contact}</h3>
              <div className="footer-contact-details">
                <div className="footer-info-box">
                  <div className="icon-box">
                    <img src="/images/icon-phone.svg" alt="" />
                  </div>
                  <div className="footer-info-box-content">
                    <p>
                      <a href={site.phoneHref}>{site.phoneDisplay}</a>
                      <br />
                      <a href={site.phone2Href}>{site.phone2Display}</a>
                    </p>
                  </div>
                </div>
                <div className="footer-info-box">
                  <div className="icon-box">
                    <img src="/images/icon-mail.svg" alt="" />
                  </div>
                  <div className="footer-info-box-content">
                    <p>
                      <a href={`mailto:${site.email}`}>{site.email}</a>
                    </p>
                  </div>
                </div>
                <div className="footer-info-box">
                  <div className="icon-box">
                    <img src="/images/icon-location.svg" alt="" />
                  </div>
                  <div className="footer-info-box-content">
                    <p>{t.visit.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-copyright">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="footer-copyright-text text-center">
                <p>© {t.footer.rights}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
