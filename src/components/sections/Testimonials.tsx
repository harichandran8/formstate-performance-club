"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { stories } from "@/data/testimonials";
import styles from "./Testimonials.module.scss";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const story = stories[index];
  const go = (dir: number) => setIndex((index + dir + stories.length) % stories.length);

  return (
    <section className={`section ${styles.section}`} aria-labelledby="stories-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="stories-title" className="label">07 — Member stories</h2>
          <p className="label muted">Fictional demonstration content</p>
        </div>

        <div className={styles.stage} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure key={index} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}>
              <blockquote>“{story.quote}”</blockquote>
              <figcaption>
                <strong>{story.name}</strong>
                <span>Goal: {story.goal}</span>
                <span className="muted">{story.since}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className={styles.controls}>
          <button type="button" onClick={() => go(-1)} aria-label="Previous story">←</button>
          <button type="button" onClick={() => go(1)} aria-label="Next story">→</button>
          <p className="label">{index + 1} / {stories.length}</p>
        </div>
      </div>
    </section>
  );
}
