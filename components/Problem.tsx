import styles from "./Problem.module.css";

const problems = [
  {
    icon: "⏰",
    title: "Rushed mornings",
    desc: "Open app, enter pickup, set destination, wait for quote, book. You repeat this every single day while running late.",
  },
  {
    icon: "💸",
    title: "Overpaying silently",
    desc: "Who has time to check Rapido, then Uber, then Ola? You pick the first one and overpay — every day, without noticing.",
  },
  {
    icon: "🧠",
    title: "Daily mental overhead",
    desc: "Did I book? Is the driver coming? Which app today? Small decisions that add real stress across every weekday.",
  },
];

export default function Problem() {
  return (
    <section className={`section ${styles.wrapper}`}>
      <div className="section-label">The Problem</div>
      <h2 className="section-title">
        Every morning,
        <br />
        the same friction.
      </h2>

      <div className={styles.grid}>
        {problems.map((p) => (
          <div key={p.title} className={styles.card}>
            <div className={styles.icon}>{p.icon}</div>
            <div className={styles.cardTitle}>{p.title}</div>
            <p className={styles.cardDesc}>{p.desc}</p>
          </div>
        ))}
      </div>

      <div className={styles.solution}>
        <div className={styles.icon}>🤖</div>
        <div className={styles.cardTitle} style={{ color: "var(--amber)" }}>
          AutoRide handles all of it
        </div>
        <p className={styles.cardDesc} style={{ color: "var(--slate-light)" }}>
          Schedule once. Every morning at your chosen time, AutoRide wakes up, compares all
          platforms, books the cheapest ride, and notifies you — all before you finish your chai.
        </p>
      </div>
    </section>
  );
}
