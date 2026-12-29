"use client";
import SectionHeading from "@/components/ui/SectionHeading";
import { inr, perMonth, planRows, plans, saving } from "@/data/memberships";
import { presetEnquiry } from "@/lib/enquiry";
import styles from "./Membership.module.scss";

export default function Membership() {
  return (
    <section id="membership" className="section" aria-labelledby="membership-title">
      <div className="wrap">
        <SectionHeading id="membership-title" index="06" label="Membership" lines={["Commit to", "the practice."]} intro="Longer terms cost less per month and add more coaching. Demonstration prices in Indian rupees." />

        <ul className={styles.plans}>
          {plans.map((plan) => (
            <li key={plan.id} className={`${styles.plan} ${plan.featured ? `light ${styles.featured}` : ""}`} data-reveal="text">
              <div className={styles.top}>
                <h3>{plan.name}</h3>
                {plan.featured && <span className={`label ${styles.tag}`}>Best value</span>}
              </div>
              <p className={styles.price}>{inr(plan.price)}</p>
              <p className="label muted">{plan.months === 1 ? "per month" : plan.months === 12 ? "per year" : "every 3 months"}</p>
              <p className={styles.compare}>
                {plan.months === 1 ? "No long commitment" : <>About {inr(perMonth(plan))} a month<br /><strong>Save {inr(saving(plan))}</strong></>}
              </p>
              <dl>
                {planRows.map((row, i) => (
                  <div key={row}>
                    <dt>{row}</dt>
                    <dd>{plan.features[i] === "—" ? <><span aria-hidden="true">—</span><span className="sr-only">Not included</span></> : plan.features[i]}</dd>
                  </div>
                ))}
              </dl>
              <a href="#enquiry" className={`button ${plan.featured ? "button--dark" : "button--ghost"}`} onClick={() => presetEnquiry({ plan: plan.id })}>
                Enquire<span className="sr-only"> about the {plan.name} plan</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
