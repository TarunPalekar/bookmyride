"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Compare.module.css";

const platforms = [
  { name: "Uber", type: "Cab", fare: 152, eta: "ETA 6 min · 4.5★", fill: 92, isWinner: false },
  {
    name: "Rapido",
    type: "Saved ₹34 vs Uber",
    fare: 118,
    eta: "ETA 3 min · 4.7★",
    fill: 72,
    isWinner: true,
    winnerLabel: "✓ Best Price — Auto Booked",
  },
  { name: "Ola", type: "Cab & Auto", fare: 138, eta: "ETA 8 min · 4.3★", fill: 84, isWinner: false },
];

export default function Compare() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimated(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (gridRef.current) obs.observe(gridRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section" id="compare">
      <div className="section-label">Price Comparison</div>
      <h2 className="section-title">
        Checks every platform.
        <br />
        Books the cheapest.
      </h2>
      <p className="section-sub">
        Real-time fare comparison runs 15 minutes before every ride, automatically.
      </p>

      <div className={styles.grid} ref={gridRef}>
        {platforms.map((p, i) => (
          <div
            key={p.name}
            className={`${styles.card} ${p.isWinner ? styles.winner : ""}`}
          >
            {p.isWinner && <div className={styles.winnerTag}>{p.winnerLabel}</div>}
            <div className={styles.platformName}>{p.name}</div>
            <div className={styles.platformType}>{p.type}</div>
            <div className={`${styles.fareDisplay} ${p.isWinner ? styles.winnerFare : ""}`}>
              <span className={styles.currency}>₹</span>
              {p.fare}
            </div>
            <div
              className={styles.fareEta}
              style={p.isWinner ? { color: "var(--amber-dark)" } : undefined}
            >
              {p.eta}
            </div>
            <div className={styles.fareBar}>
              <div
                className={`${styles.fareFill} ${p.isWinner ? styles.winnerFill : ""}`}
                style={{
                  width: animated ? `${p.fill}%` : "0%",
                  transitionDelay: `${i * 0.1}s`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
