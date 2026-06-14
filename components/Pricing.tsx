import Link from "next/link";
import styles from "./Pricing.module.css";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "/mo",
    desc: "Try AutoRide with basic scheduling. No card needed.",
    features: [
      "2 active schedules",
      "Compare 2 platforms",
      "Basic notifications",
      "Manual booking confirmation",
    ],
    cta: "Get Started Free",
    featured: false,
  },
  {
    name: "Pro — Most Popular",
    price: "₹99",
    period: "/mo",
    desc: "Full autopilot. Most users save ₹300+ monthly — 3x the cost.",
    features: [
      "Unlimited schedules",
      "All 3 platforms compared",
      "Fully automatic booking",
      "Max fare protection",
      "Family profiles (up to 4)",
      "Monthly savings report",
    ],
    cta: "Start 3 Months Free →",
    featured: true,
  },
];

export default function Pricing() {
  return (
    <div className={styles.wrapper} id="pricing">
      <div className={styles.inner}>
        <div className="section-label">Pricing</div>
        <h2 className="section-title">Simple, honest pricing.</h2>
        <p className="section-sub">
          AutoRide pays for itself in the first week — just from smarter fare selection.
        </p>

        <div className={styles.grid}>
          {plans.map((p) => (
            <div
              key={p.name}
              className={`${styles.card} ${p.featured ? styles.featured : ""}`}
            >
              <div className={styles.planName}>{p.name}</div>
              <div className={styles.planPrice}>
                {p.price}
                <sub>{p.period}</sub>
              </div>
              <p className={styles.planDesc}>{p.desc}</p>
              <ul className={styles.features}>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link href="#waitlist" className={styles.cta}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
