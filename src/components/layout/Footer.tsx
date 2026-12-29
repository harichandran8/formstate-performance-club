import { contact, hours, nav, socials } from "@/data/site";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.grid}>
          <div>
            <p className={styles.tagline}>Built through discipline.</p>
            <p className="muted">Performance is a practice, not a destination.</p>
          </div>
          <nav aria-label="Footer">
            <h2 className="label muted">Explore</h2>
            <ul>
              {nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
              <li><a href="#enquiry">Join the club</a></li>
            </ul>
          </nav>
          <div>
            <h2 className="label muted">Opening hours</h2>
            <dl>
              {hours.map((h) => (
                <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="label muted">Contact</h2>
            <address>{contact.location}<br />{contact.email}<br />{contact.phone}</address>
            <ul className={styles.socials}>
              {socials.map((s) => <li key={s.label}>{s.href ? <a href={s.href}>{s.label}</a> : <span>{s.label}</span>}</li>)}
            </ul>
          </div>
        </div>

        <div className={styles.mark} data-reveal="lines" aria-hidden="true">
          <svg viewBox="0 0 1000 150" data-line>
            <text x="0" y="145" textLength="1000" lengthAdjust="spacingAndGlyphs">FORMSTATE</text>
          </svg>
        </div>

        <div className={`label muted ${styles.base}`}>
          <p>© 2026 FORMSTATE Performance Club</p>
          <p>Concept project: brand, people and prices are fictional</p>
        </div>
      </div>
    </footer>
  );
}
