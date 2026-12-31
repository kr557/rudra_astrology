"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="main-header">
      <div className="header-sticky">
        <nav className="navbar navbar-expand-lg">
          <div className="container">
            <Link className="navbar-brand" href="/">
              <img src="/images/logo/logo-white.svg" style={{ width: 50 }} alt={site.name} />
            </Link>

            <div className="collapse navbar-collapse main-menu">
              <div className="nav-menu-wrapper">
                <ul className="navbar-nav mr-auto" id="menu">
                  {navLinks.map(({ label, href, highlighted }) => (
                    <li key={label} className={`nav-item${highlighted ? " highlighted-menu" : ""}`}>
                      <Link className="nav-link" href={href}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="header-btn d-inline-flex">
                <a href={site.phoneHref} className="btn-default">
                  Call Now : {site.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="navbar-toggle">
              <a
                href="#"
                role="button"
                aria-label="Menu"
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

        <div className="responsive-menu">
          <div className="slicknav_menu">
            <nav className="slicknav_nav" hidden={!open} aria-label="Mobile">
              <ul>
                {navLinks.map(({ label, href }) => (
                  <li key={label} className="nav-item">
                    <Link className="nav-link" href={href} onClick={() => setOpen(false)}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
