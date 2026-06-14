import Link from "next/link";
import styles from "./Hero.module.css";

const stats = [
  { num: "₹340", label: "Avg monthly savings" },
  { num: "8 min", label: "Saved every morning" },
  { num: "3", label: "Platforms compared" },
  { num: "100%", label: "Automatic booking" },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg} aria-hidden />
      <div className={styles.grid} aria-hidden />

      <div className={styles.eyebrow}>
        <div className={styles.eyebrowDot} />
        AI-Powered Commute Automation
      </div>

      <h1 className={styles.heading}>
        Your daily commute,
        <br />
        <em>completely on autopilot.</em>
      </h1>

      <p className={styles.sub}>
        Schedule your ride the night before. AutoRide compares Rapido, Uber &amp; Ola — then books
        the cheapest one automatically. You just walk out the door.
      </p>

      <div className={styles.actions}>
        <Link href="#waitlist" className="btn-primary">
          Join the Waitlist →
        </Link>
        <Link href="#how" className="btn-secondary">
          See how it works
        </Link>
      </div>

      <div className={styles.stats}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <div className={styles.statNum}>{s.num}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
