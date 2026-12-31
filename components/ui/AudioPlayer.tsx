"use client";

import { useEffect, useRef } from "react";

export default function AudioPlayer({ src }: { src: string }) {
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Plyr replaces the <audio> node, so it gets one React does not manage.
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.src = src;
    wrapper.current?.append(audio);

    let cancelled = false;
    let player: { destroy: () => void } | undefined;
    import("plyr").then(({ default: Plyr }) => {
      if (!cancelled) player = new Plyr(audio);
    });
    const container = wrapper.current;
    return () => {
      cancelled = true;
      player?.destroy();
      container?.replaceChildren();
    };
  }, [src]);

  return <div ref={wrapper} />;
}
