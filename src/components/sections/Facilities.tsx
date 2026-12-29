"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { zones } from "@/data/facilities";
import styles from "./Facilities.module.scss";

export default function Facilities() {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const offsets = () => {
    const el = track.current!;
    const items = Array.from(el.children) as HTMLElement[];
    return items.map((item) => Math.min(item.offsetLeft - items[0].offsetLeft, el.scrollWidth - el.clientWidth));
  };

  const onScroll = () => {
    const left = track.current!.scrollLeft;
    const all = offsets();
    const atEnd = left >= all[all.length - 1] - 2;
    const nearest = all.reduce((best, o, i) => (Math.abs(o - left) < Math.abs(all[best] - left) ? i : best), 0);
    setIndex(atEnd ? zones.length - 1 : nearest);
  };

  const step = (dir: 1 | -1) => {
    const left = track.current!.scrollLeft;
    const all = offsets();
    const target = dir === 1 ? all.find((o) => o > left + 2) : [...all].reverse().find((o) => o < left - 2);
    if (target !== undefined) track.current!.scrollTo({ left: target, behavior: "smooth" });
  };

  return (
    <section id="club" className={`section ${styles.section}`} aria-labelledby="club-title">
      <div className="wrap">
        <SectionHeading id="club-title" index="03" label="The club" lines={["Built for", "the work."]} intro="Five zones, each with one job. Move between them without crossing someone else’s set." />
        <div className={styles.controls}>
          <p className="label" aria-live="polite">{String(index + 1).padStart(2, "0")} / {String(zones.length).padStart(2, "0")}</p>
          <button type="button" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous zone">←</button>
          <button type="button" onClick={() => step(1)} disabled={index === zones.length - 1} aria-label="Next zone">→</button>
        </div>
      </div>

      <ul ref={track} className={styles.track} onScroll={onScroll} tabIndex={0} aria-label="Facility zones">
        {zones.map((zone, i) => (
          <li key={zone.id} className={styles.zone}>
            <div className={styles.media} data-reveal="image">
              {zone.image ? (
                <Image src={zone.image} alt={zone.alt!} fill placeholder="blur" sizes="(min-width: 64rem) 58vw, 85vw" />
              ) : (
                <p className={styles.type} aria-hidden="true">Rest is<br />part of<br />the plan.</p>
              )}
            </div>
            <div className={styles.caption}>
              <h3><small aria-hidden="true">0{i + 1}</small>{zone.title}</h3>
              <p className="muted">{zone.description}</p>
              <ul>
                {zone.equipment.map((e) => <li key={e}>{e}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
