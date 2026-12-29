import Image from "next/image";
import chalk from "@/assets/chalk.jpg";
import SectionHeading from "@/components/ui/SectionHeading";
import { programs } from "@/data/programs";
import { sessions } from "@/data/timetable";
import { trainers } from "@/data/trainers";
import styles from "./Philosophy.module.scss";

const principles = [
  { title: "Discipline over motivation", text: "Motivation changes by the day. A fixed time, a written plan and a coach who expects you do not." },
  { title: "Progress over perfection", text: "One more clean rep, two more kilos, a steadier pace. Small gains, recorded, add up." },
  { title: "Performance over appearance", text: "We measure what your body can do. How it looks follows its own timeline." },
];

const stats = [
  { value: programs.length, label: "Training disciplines" },
  { value: sessions.length, label: "Coached classes a week" },
  { value: trainers.length, label: "Lead coaches" },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="light section" aria-labelledby="philosophy-title">
      <div className="wrap">
        <SectionHeading id="philosophy-title" index="01" label="Philosophy" lines={["Performance", "is a practice."]} />

        <div className={styles.grid}>
          <figure className={styles.figure} data-reveal="image">
            <Image src={chalk} alt="Hands clapping off lifting chalk" fill placeholder="blur" sizes="(min-width: 64rem) 25vw, 70vw" />
          </figure>

          <div className={styles.body}>
            <p className={styles.lead} data-reveal="text">
              We believe strength is built through consistency, movement is developed through intention, and progress comes from showing up.
            </p>
            <p className="muted" data-reveal="text">
              FORMSTATE is a coached performance club. <em>Form</em> is how you move. <em>State</em> is what you become by repeating it.
            </p>
            <ol className={styles.principles}>
              {principles.map((p, i) => (
                <li key={p.title} data-reveal="text">
                  <span aria-hidden="true">0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p className="muted">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <dl className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="label">{s.label}</dt>
              <dd data-count={s.value}>{String(s.value).padStart(2, "0")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
