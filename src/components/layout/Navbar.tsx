"use client";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/data/site";
import { ScrollTrigger } from "@/lib/animations/gsap";
import styles from "./Navbar.module.scss";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const triggers = nav.map(({ href }) =>
      ScrollTrigger.create({
        trigger: href,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => setActive((current) => (self.isActive ? href : current === href ? "" : current)),
      }),
    );
    return () => {
      window.removeEventListener("scroll", onScroll);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    behind.forEach((el) => (el.inert = true));
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className={`${styles.header} ${solid || open ? styles.solid : ""}`}>
      <a href="#top" className={styles.logo} onClick={() => setOpen(false)}>
        <strong>Formstate</strong>
        <span>Performance Club</span>
      </a>

      <button ref={toggle} type="button" className={styles.toggle} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
        <i aria-hidden="true" />
      </button>

      <nav id="menu" aria-label="Main" className={`${styles.menu} ${open ? styles.open : ""}`} data-lenis-prevent>
        <ul>
          {nav.map((item, i) => (
            <li key={item.href}>
              <a href={item.href} aria-current={active === item.href ? "location" : undefined} onClick={() => setOpen(false)}>
                <small aria-hidden="true">0{i + 1}</small>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#enquiry" className={`button ${styles.cta}`} onClick={() => setOpen(false)}>Join the club</a>
      </nav>
    </header>
  );
}
