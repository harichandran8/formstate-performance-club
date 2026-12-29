"use client";
import { useEffect, useState } from "react";
import { programs } from "@/data/programs";
import { plans, inr } from "@/data/memberships";
import { contact } from "@/data/site";
import { ENQUIRY_EVENT, type EnquiryPreset } from "@/lib/enquiry";
import styles from "./Enquiry.module.scss";

type Field = "name" | "contact" | "program" | "plan";
type Values = Record<Field, string>;
const empty: Values = { name: "", contact: "", program: "", plan: "" };
const order: Field[] = ["name", "contact", "program", "plan"];

function validate(v: Values): Partial<Values> {
  const errors: Partial<Values> = {};
  const c = v.contact.trim();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c);
  const phone = /^\+?[\d\s()-]+$/.test(c) && /^\d{10,15}$/.test(c.replace(/\D/g, ""));
  if (v.name.trim().length < 2) errors.name = "Enter your name (at least 2 characters).";
  if (!email && !phone) errors.contact = "Enter a valid email address or a phone number with at least 10 digits.";
  if (!v.program) errors.program = "Choose a training program.";
  if (!v.plan) errors.plan = "Choose a membership option.";
  return errors;
}

export default function Enquiry() {
  const [values, setValues] = useState<Values>(empty);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<{ name: string; url: string } | null>(null);
  const errors = tried ? validate(values) : {};

  useEffect(() => {
    const onPreset = (e: Event) => {
      const preset = (e as CustomEvent<EnquiryPreset>).detail;
      setSent(null);
      setValues((v) => ({ ...v, ...preset }));
    };
    window.addEventListener(ENQUIRY_EVENT, onPreset);
    return () => window.removeEventListener(ENQUIRY_EVENT, onPreset);
  }, []);

  const set = (field: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues({ ...values, [field]: e.target.value });

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    const found = validate(values);
    const first = order.find((f) => found[f]);
    if (first) {
      (e.currentTarget.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    let url = "";
    if (contact.whatsapp) {
      const program = programs.find((p) => p.id === values.program)?.title ?? "Not sure yet";
      const plan = plans.find((p) => p.id === values.plan)?.name ?? "Not sure yet";
      const text = `Membership enquiry\nName: ${values.name.trim()}\nContact: ${values.contact.trim()}\nProgram: ${program}\nMembership: ${plan}`;
      url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }
    setSent({ name: values.name.trim(), url });
  };

  const field = (name: Field) => ({
    id: name,
    name,
    value: values[name],
    onChange: set(name),
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: Field) => errors[name] && <p className={styles.error} id={`${name}-error`}>{errors[name]}</p>;

  return (
    <section id="enquiry" className="section" aria-labelledby="enquiry-title">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2 id="enquiry-title" className={styles.title} data-reveal="text">Your next chapter <em>starts here.</em></h2>
          <p className={`muted ${styles.intro}`}>Tell us what you want to work on. A coach will suggest where to begin, including if you have never lifted before.</p>
        </div>

        {sent ? (
          <div className={styles.done} role="status">
            <h3>Thank you, {sent.name}.</h3>
            {sent.url ? (
              <p>Your message is ready in WhatsApp. Press send there to reach the club. <a href={sent.url} target="_blank" rel="noopener noreferrer">Open WhatsApp</a></p>
            ) : (
              <p>Your details passed every check. This is a demonstration site, so nothing was sent or stored.</p>
            )}
            <button type="button" className="button button--ghost" onClick={() => { setSent(null); setValues(empty); setTried(false); }}>New enquiry</button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={submit} noValidate>
            <div>
              <label className="label" htmlFor="name">Name</label>
              <input type="text" autoComplete="name" {...field("name")} />
              {error("name")}
            </div>
            <div>
              <label className="label" htmlFor="contact">Email or phone</label>
              <input type="text" autoComplete="email" {...field("contact")} />
              {error("contact")}
            </div>
            <div>
              <label className="label" htmlFor="program">Preferred program</label>
              <select {...field("program")}>
                <option value="">Select a program</option>
                {programs.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                <option value="unsure">Not sure yet</option>
              </select>
              {error("program")}
            </div>
            <div>
              <label className="label" htmlFor="plan">Membership interest</label>
              <select {...field("plan")}>
                <option value="">Select a membership</option>
                {plans.map((p) => <option key={p.id} value={p.id}>{p.name} — {inr(p.price)}</option>)}
                <option value="unsure">Not sure yet</option>
              </select>
              {error("plan")}
            </div>
            <button type="submit" className="button">{contact.whatsapp ? "Continue on WhatsApp" : "Send enquiry"}</button>
          </form>
        )}
      </div>
    </section>
  );
}
