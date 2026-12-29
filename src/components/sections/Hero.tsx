"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import hero from "@/assets/hero.jpg";
import { gsap, MOTION_OK } from "@/lib/animations/gsap";
import styles from "./Hero.module.scss";

const lines = ["Built", "Through", "Discipline."];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION_OK, () => {
      gsap.set("[data-hero]", { opacity: 1, animation: "none" });
      gsap.timeline({ defaults: { ease: "power4.out" } })
        .fromTo("[data-line]", { yPercent: 105, fontStretch: "125%" }, { yPercent: 0, fontStretch: () => (window.innerWidth < 768 ? "62%" : "75%"), duration: 1.1, stagger: 0.1 }, 0.2)
        .fromTo("[data-hero='item']", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 }, 0.7);

      gsap.to("[data-parallax]", { yPercent: 12, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.media}>
        <div className={styles.parallax} data-parallax>
          <Image src={hero} alt="Athlete in profile, braced under a barbell" fill preload fetchPriority="high" placeholder="blur" sizes="(min-width: 64rem) 60vw, 100vw" />
        </div>
      </div>

      <div className={styles.content}>
        <p className={`label ${styles.kicker}`} data-hero="item">Performance is a practice, not a destination</p>
        <h1 id="hero-title" className={styles.title} data-hero="title">
          {lines.map((line) => (
            <span className={styles.mask} key={line}><span data-line>{line} </span></span>
          ))}
        </h1>
        <div className={styles.foot}>
          <p className={styles.copy}>Train with purpose. Move with intention. Become more capable than yesterday.</p>
          <div className={styles.actions} data-hero="item">
            <a href="#enquiry" className="button">Join the club</a>
            <a href="#programs" className="button button--ghost">Explore programs</a>
          </div>
        </div>
      </div>

      <div className={`label ${styles.meta}`} data-hero="item">
        <span>Strength · Conditioning · Coaching</span>
        <span>[Your city]</span>
        <a href="#philosophy">Scroll <i aria-hidden="true" /></a>
      </div>
    </section>
  );
}
