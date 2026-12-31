"use client";

import { useEffect, useState } from "react";

type Content =
  | { type: "video"; src: string }
  | { type: "gallery"; images: string[]; index: number };

/** Opens `.gallery-items a` images and `.popup-video` links in an overlay. */
export default function Lightbox() {
  const [content, setContent] = useState<Content | null>(null);

  useEffect(() => {
    // Capture phase, so this runs before any other link handling.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>(
        ".popup-video, .gallery-items a",
      );
      if (!link) return;
      e.preventDefault();

      if (link.matches(".popup-video")) {
        const id = new URL(link.href).searchParams.get("v");
        setContent({ type: "video", src: `https://www.youtube.com/embed/${id}?autoplay=1` });
        return;
      }
      const links = Array.from(
        link.closest(".gallery-items")!.querySelectorAll<HTMLAnchorElement>("a"),
      );
      setContent({ type: "gallery", images: links.map((a) => a.href), index: links.indexOf(link) });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const close = () => setContent(null);
  const step = (by: number) =>
    setContent((c) =>
      c?.type === "gallery"
        ? { ...c, index: (c.index + by + c.images.length) % c.images.length }
        : c,
    );

  const isOpen = content !== null;
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  if (!content) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label={content.type === "video" ? "Video" : "Gallery"}>
      <div className="mfp-bg mfp-ready" />
      <div
        className="mfp-wrap mfp-ready"
        style={{ position: "fixed", overflow: "hidden auto" }}
        onClick={close}
      >
        <div
          className={`mfp-container ${content.type === "video" ? "mfp-iframe-holder" : "mfp-image-holder"}`}
        >
          <div className="mfp-content" onClick={(e) => e.stopPropagation()}>
            {content.type === "video" ? (
              <div className="mfp-iframe-scaler">
                <iframe
                  className="mfp-iframe"
                  src={content.src}
                  title="Video"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              </div>
            ) : (
              <figure className="mfp-figure">
                <img
                  className="mfp-img"
                  src={content.images[content.index]}
                  alt=""
                  style={{ maxHeight: "100vh" }}
                />
                <figcaption className="mfp-bottom-bar">
                  <div className="mfp-counter">
                    {content.index + 1} of {content.images.length}
                  </div>
                </figcaption>
              </figure>
            )}
          </div>
          {content.type === "gallery" && (
            <>
              <button
                type="button"
                className="mfp-arrow mfp-arrow-left"
                aria-label="Previous"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
              />
              <button
                type="button"
                className="mfp-arrow mfp-arrow-right"
                aria-label="Next"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
              />
            </>
          )}
        </div>
        <button type="button" className="mfp-close" aria-label="Close" onClick={close}>
          ×
        </button>
      </div>
    </div>
  );
}
