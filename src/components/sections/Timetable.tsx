"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { sessions } from "@/data/timetable";
import { categories, days, type Category, type Day } from "@/types";
import styles from "./Timetable.module.scss";

export default function Timetable() {
  const [day, setDay] = useState<Day>("Monday");
  const [filter, setFilter] = useState<Category | "All">("All");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const rows = sessions.filter((s) => s.day === day && (filter === "All" || s.category === filter));

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: days.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const target = (next + days.length) % days.length;
    setDay(days[target]);
    tabs.current[target]?.focus();
  };

  return (
    <section id="timetable" className="light section" aria-labelledby="timetable-title">
      <div className="wrap">
        <SectionHeading id="timetable-title" index="05" label="Timetable" lines={["Put it in", "the week."]} intro="Coached classes, Monday to Saturday. The gym floor stays open between them." />

        <div className={styles.days} role="tablist" aria-label="Day of the week">
          {days.map((d, i) => (
            <button key={d} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`tab-${d}`} aria-selected={day === d} aria-controls="day-panel" tabIndex={day === d ? 0 : -1} onClick={() => setDay(d)} onKeyDown={(e) => onKeyDown(e, i)}>
              <span aria-hidden="true">{d.slice(0, 3)}</span>
              <span className="sr-only">{d}</span>
            </button>
          ))}
        </div>

        <div className={styles.filters} role="group" aria-label="Filter by category">
          {(["All", ...categories] as const).map((c) => (
            <button key={c} type="button" className="label" aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>

        <p className="sr-only" role="status">{rows.length} classes shown for {day}</p>
        <div id="day-panel" role="tabpanel" aria-labelledby={`tab-${day}`} className={styles.panel}>
          <ul>
            <AnimatePresence mode="popLayout" initial={false}>
              {rows.map((s) => (
                <motion.li key={`${s.day}-${s.time}`} layout="position" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <time>{s.time}</time>
                  <h3>{s.name}</h3>
                  <p className="label">{s.category}</p>
                  <p>{s.coach}</p>
                  <p className="muted">{s.minutes} min</p>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {rows.length === 0 && (
            <p className={styles.empty}>
              No {filter.toLowerCase()} classes on {day}. <button type="button" onClick={() => setFilter("All")}>Show all classes</button>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
