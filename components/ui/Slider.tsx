"use client";

import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";

type Variant = "hero" | "core-value" | "service-single" | "ministry-single";

const variants: Record<Variant, SwiperOptions> = {
  hero: {
    spaceBetween: 0,
    autoplay: { delay: 4000 },
    pagination: { el: ".hero-pagination", clickable: true },
  },
  "core-value": {
    navigation: {
      nextEl: ".core-value-button-next",
      prevEl: ".core-value-button-prev",
      addIcons: false,
    },
  },
  "service-single": {
    navigation: {
      nextEl: ".service-single-button-next",
      prevEl: ".service-single-button-prev",
      addIcons: false,
    },
  },
  "ministry-single": {
    pagination: { el: ".swiper-pagination", clickable: true },
  },
};

export default function Slider({
  variant,
  className,
  children,
}: {
  variant: Variant;
  className: string;
  children: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current?.querySelector<HTMLElement>(".swiper");
    if (!el) return;
    const swiper = new Swiper(el, {
      modules: [Autoplay, Navigation, Pagination],
      slidesPerView: 1,
      speed: 1000,
      spaceBetween: 10,
      loop: true,
      autoplay: { delay: 5000 },
      ...variants[variant],
    });
    return () => {
      swiper.destroy();
    };
  }, [variant]);

  return (
    <div className={className} ref={root}>
      {children}
    </div>
  );
}
