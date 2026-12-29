import styles from "./SectionHeading.module.scss";

interface Props {
  id: string;
  index: string;
  label: string;
  lines: string[];
  intro?: string;
}

export default function SectionHeading({ id, index, label, lines, intro }: Props) {
  return (
    <header className={styles.heading}>
      <p className={`label ${styles.label}`}><span>{index}</span>{label}</p>
      <h2 id={id} className={styles.title} data-reveal="lines">
        {lines.map((line) => (
          <span className={styles.mask} key={line}><span data-line>{line} </span></span>
        ))}
      </h2>
      {intro && <p className={`muted ${styles.intro}`} data-reveal="text">{intro}</p>}
    </header>
  );
}
