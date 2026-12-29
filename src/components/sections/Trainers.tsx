"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { trainers } from "@/data/trainers";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import styles from "./Trainers.module.scss";

export default function Trainers() {
  const [open, setOpen] = useState<string | null>(null);
  const hoverable = useMediaQuery("(min-width: 64rem)");

  return (
    <section id="coaches" className="section" aria-labelledby="coaches-title">
      <div className="wrap">
        <SectionHeading id="coaches-title" index="04" label="Coaches" lines={["Coached,", "not just counted."]} intro="Four leads who write the programmes and teach them on the floor." />

        <ul className={styles.grid}>
          {trainers.map((t) => {
            const shown = !hoverable || open === t.id;
            return (
              <li key={t.id} className={styles.coach} onMouseEnter={() => setOpen(t.id)} onMouseLeave={() => setOpen(null)}>
                <div className={styles.media} data-reveal="image">
                  <Image src={t.image} alt={`Portrait of coach ${t.name}`} fill placeholder="blur" sizes="(min-width: 64rem) 25vw, 50vw" style={{ objectPosition: t.focus }} className={t.id === "elena" ? styles.lift : undefined} />
                  {hoverable && (
                    <button type="button" className={styles.more} aria-expanded={shown} aria-controls={`bio-${t.id}`} onClick={() => setOpen(shown ? null : t.id)} onFocus={() => setOpen(t.id)} onBlur={() => setOpen(null)}>
                      <span className="sr-only">About {t.name}</span>
                    </button>
                  )}
                  <motion.p id={`bio-${t.id}`} className={styles.bio} initial={false} animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 24 }} transition={{ duration: 0.4 }}>
                    {t.bio}
                  </motion.p>
                </div>
                <h3>{t.name}</h3>
                <p className={styles.role}>{t.role}</p>
                <p className="label muted">{t.years} years coaching</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
