"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const done = () => setLoaded(true);
    if (document.readyState === "complete") {
      done();
      return;
    }
    window.addEventListener("load", done);
    return () => window.removeEventListener("load", done);
  }, []);

  return (
    <div className={`preloader${loaded ? " loaded" : ""}`}>
      <div className="loading-container">
        <div className="loading" />
        <div id="loading-icon">
          <img src="/images/logo/logo-white.svg" alt="" />
        </div>
      </div>
    </div>
  );
}
