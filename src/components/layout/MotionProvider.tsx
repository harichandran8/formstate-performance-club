"use client";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { useLenis } from "@/hooks/useLenis";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/animations/gsap";

/**
 * Sets up smooth scrolling and the shared scroll reveals.
 * Sections stay server components and opt in with data attributes.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  useLenis();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const once = (trigger: Element) => ({ trigger, start: "top 86%", once: true });

      gsap.utils.toArray<HTMLElement>("[data-reveal='text']").forEach((el) => {
        gsap.from(el, { y: 40, autoAlpha: 0, duration: 0.9, ease: "power3.out", scrollTrigger: once(el) });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal='lines']").forEach((el) => {
        gsap.from(el.querySelectorAll("[data-line]"), { yPercent: 110, duration: 1, stagger: 0.09, ease: "power4.out", scrollTrigger: once(el) });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal='image']").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.1, ease: "power4.inOut", scrollTrigger: once(el), clearProps: "clipPath" });
      });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const state = { value: 0 };
        gsap.to(state, { value: end, duration: 1.4, ease: "power2.out", scrollTrigger: once(el), onUpdate: () => { el.textContent = String(Math.round(state.value)).padStart(2, "0"); } });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    return () => mm.revert();
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
