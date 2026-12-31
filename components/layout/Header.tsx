"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CallButton from "@/components/ui/CallButton";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { dictionaries, homePath, localeFromPath } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const locale = localeFromPath(usePathname());
  const t = dictionaries[locale];
  const home = homePath(locale);
  const close = () => setOpen(false);

  const links = [
    { label: t.nav.home, href: home },
    { label: t.nav.about, href: `${home}#home-about` },
    { label: t.nav.services, href: `${home}#home-services` },
    { label: t.nav.contact, href: `${home}#home-contact` },
  ];

  return (
    <header className="main-header" lang={locale}>
      <div className="header-sticky">
        <nav className="navbar navbar-expand-lg">
          <div className="container">
            <Link className="navbar-brand" href={home}>
              <img src="/images/logo/logo-white.svg" style={{ width: 50 }} alt={site.name} />
            </Link>

            <div className="collapse navbar-collapse main-menu">
              <div className="nav-menu-wrapper">
                <ul className="navbar-nav mr-auto" id="menu">
                  {links.map(({ label, href }) => (
                    <li key={href} className="nav-item">
                      <Link className="nav-link" href={href}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <LanguageSwitcher current={locale} label={t.languageLabel} />
              <div className="header-btn d-inline-flex">
                <CallButton label={t.call} />
              </div>
            </div>

            <div className="navbar-toggle">
              <a
                href="#"
                role="button"
                aria-label={t.menuLabel}
                aria-expanded={open}
                className={`slicknav_btn ${open ? "slicknav_open" : "slicknav_collapsed"}`}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(!open);
                }}
              >
                <span className="slicknav_icon slicknav_no-text">
                  <span className="slicknav_icon-bar" />
                  <span className="slicknav_icon-bar" />
                  <span className="slicknav_icon-bar" />
                </span>
              </a>
            </div>
          </div>
        </nav>

        <div className="mobile-languages">
          <LanguageSwitcher current={locale} label={t.languageLabel} onSelect={close} />
        </div>

        <div className="responsive-menu">
          <div className="slicknav_menu">
            <nav className="slicknav_nav" hidden={!open} aria-label={t.menuLabel}>
              <ul>
                {links.map(({ label, href }) => (
                  <li key={href} className="nav-item">
                    <Link className="nav-link" href={href} onClick={close}>
                      {label}
                    </Link>
                  </li>
                ))}
                <li className="nav-item">
                  <a className="nav-link" href={site.phoneHref} onClick={close}>
                    {t.callNow}
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
