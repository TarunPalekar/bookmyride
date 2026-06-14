"use client";

import { useState } from "react";
import styles from "./Waitlist.module.css";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  function handleSubmit() {
    if (!email || !email.includes("@")) {
      setError(true);
      return;
    }
    setError(false);
    setSubmitted(true);
  }

  return (
    <section id="waitlist" className={styles.section}>
      <div className={styles.bg} aria-hidden />
      <div className={styles.inner}>
        <div className="section-label" style={{ display: "inline-block" }}>
          Early Access · Indore First
        </div>
        <h2 className="section-title" style={{ marginTop: 16 }}>
          Be first to ride
          <br />
          on autopilot.
        </h2>
        <p className={styles.desc}>
          We&apos;re launching in Indore first. Join the waitlist and get 3 months of Pro free when
          we go live.
        </p>

        {!submitted ? (
          <>
            <div className={styles.form}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(false);
                }}
                className={styles.input}
                style={{ borderColor: error ? "var(--red)" : undefined }}
              />
              <button className="btn-primary" onClick={handleSubmit}>
                Join Waitlist
              </button>
            </div>
            <p className={styles.fine}>No spam. No credit card. Just early access.</p>
          </>
        ) : (
          <div className={styles.success}>
            🎉 You&apos;re on the list! We&apos;ll reach out when AutoRide launches in Indore.
          </div>
        )}
      </div>
    </section>
  );
}
