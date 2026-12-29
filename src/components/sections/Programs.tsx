"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { programs } from "@/data/programs";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { presetEnquiry } from "@/lib/enquiry";
import styles from "./Programs.module.scss";

export default function Programs() {
  const [active, setActive] = useState(programs[0].id);
  const desktop = useMediaQuery("(min-width: 64rem)");

  return (
    <section id="programs" className="section" aria-labelledby="programs-title">
      <div className="wrap">
        <SectionHeading id="programs-title" index="02" label="Training programs" lines={["Six ways", "to get capable."]} intro="Pick one as your main practice and use the others to support it. Your coach will help you set the mix." />

        <ol className={styles.list}>
          {programs.map((p, i) => {
            const on = active === p.id;
            const shown = !desktop || on;
            return (
              <li key={p.id} className={`${styles.item} ${on ? styles.on : ""}`}>
                <h3 className={styles.name}>
                  <button type="button" aria-controls={`program-${p.id}`} aria-expanded={shown} onClick={() => setActive(p.id)} onMouseEnter={() => setActive(p.id)} onFocus={() => setActive(p.id)}>
                    <small aria-hidden="true">0{i + 1}</small>
                    {p.title}
                  </button>
                </h3>
                <motion.div
                  id={`program-${p.id}`}
                  className={styles.panel}
                  initial={false}
                  animate={shown ? { opacity: 1, visibility: "visible" } : { opacity: 0, transitionEnd: { visibility: "hidden" } }}
                  transition={{ duration: 0.45 }}
                >
                  <div className={styles.media}>
                    <Image src={p.image} alt={p.alt} fill placeholder="blur" sizes="(min-width: 64rem) 50vw, 100vw" style={{ objectPosition: p.focus }} />
                  </div>
                  <div className={styles.info}>
                    <p className={styles.line}>{p.line}</p>
                    <p className="muted">{p.description}</p>
                    <p className={`label ${styles.facts}`}><span>{p.format}</span><span>{p.level}</span></p>
                    <a href="#enquiry" className={`label ${styles.link}`} onClick={() => presetEnquiry({ program: p.id })}>
                      Enquire<span className="sr-only"> about {p.title}</span> →
                    </a>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
