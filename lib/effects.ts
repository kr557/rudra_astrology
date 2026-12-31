import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);

/** Calls `run` once, the first time each element enters the viewport. */
function onceVisible(
  elements: HTMLElement[],
  run: (el: HTMLElement) => void,
  options?: IntersectionObserverInit,
) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      run(entry.target as HTMLElement);
    }
  }, options);
  elements.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

/** .wow elements: play their animate.css animation on scroll. */
function wow() {
  const elements = all(".wow");
  elements.forEach((el) => {
    el.style.visibility = "hidden";
    el.style.animationName = "none";
  });
  return onceVisible(elements, (el) => {
    el.style.animationDelay = el.dataset.wowDelay ?? "";
    el.style.animationName = "";
    el.style.visibility = "visible";
    el.classList.add("animated");
  });
}

/** .reveal figures: slide the image in from the left. */
function reveal() {
  all(".reveal").forEach((container) => {
    const image = container.querySelector("img");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: container, toggleActions: "play none none none" },
    });
    tl.set(container, { autoAlpha: 1 });
    tl.from(container, { xPercent: -100, duration: 1, ease: "power2.out" });
    if (image) {
      tl.from(image, { xPercent: 100, scale: 1, duration: 1, delay: -1, ease: "power2.out" });
    }
  });
}

/** Headings that animate in letter by letter. */
function headings() {
  all(".text-anime-style-2").forEach((el) => {
    // Hindi and Gujarati letters join together, so those animate word by word.
    const indic = /[\u0900-\u0aff]/.test(el.textContent ?? "");
    const split = new SplitText(el, { type: indic ? "words" : "chars,words" });
    gsap.from(indic ? split.words : split.chars, {
      duration: 1,
      delay: 0.1,
      x: 20,
      autoAlpha: 0,
      stagger: indic ? 0.1 : 0.03,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  all(".text-anime-style-3").forEach((el) => {
    const { chars } = new SplitText(el, { type: "lines,words,chars", linesClass: "split-line" });
    gsap.set(el, { perspective: 400 });
    gsap.from(chars, {
      opacity: 0,
      x: 50,
      duration: 1,
      ease: "back.out",
      stagger: 0.02,
      scrollTrigger: { trigger: el, start: "top 90%" },
    });
  });
}

/** .counter numbers: count up from zero. */
function counters() {
  return onceVisible(all(".counter"), (el) => {
    const text = el.textContent ?? "";
    const target = Number(text.replace(/,/g, ""));
    if (!target) return;
    const state = { value: 0 };
    gsap.to(state, {
      value: target,
      duration: 3,
      ease: "none",
      onUpdate: () => {
        const n = Math.round(state.value);
        el.textContent = text.includes(",") ? n.toLocaleString("en-US") : String(n);
      },
      onComplete: () => {
        el.textContent = text;
      },
    });
  });
}

/** .skillbar progress bars: grow to their data-percent width. */
function skillBars() {
  return onceVisible(
    all(".skillbar"),
    (el) => {
      gsap.to(el.querySelectorAll(".count-bar"), { width: el.dataset.percent, duration: 2 });
    },
    { rootMargin: "0px 0px -20% 0px" },
  );
}

/** .parallaxie sections: background scrolls slower than the page (desktop). */
function parallax() {
  if (window.innerWidth <= 991) return () => {};
  const elements = all(".parallaxie");
  const update = () => {
    elements.forEach((el) => {
      el.style.backgroundPosition = `center ${el.getBoundingClientRect().top * 0.45}px`;
    });
  };
  elements.forEach((el) => {
    el.style.backgroundSize = "cover";
    el.style.backgroundRepeat = "no-repeat";
    el.style.backgroundAttachment = "fixed";
  });
  update();
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
}

export function startPageEffects() {
  const context = gsap.context(() => {
    reveal();
    headings();
  });
  const cleanups = [wow(), counters(), skillBars(), parallax()];

  return () => {
    cleanups.forEach((cleanup) => cleanup());
    context.revert();
  };
}
