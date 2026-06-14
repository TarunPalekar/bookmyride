"use client";

import { useState } from "react";
import styles from "./AppDemo.module.css";

const schedules = [
  {
    time: "9:00 AM",
    badge: "Live",
    badgeClass: "active",
    route: "Vijay Nagar → Palasia Office",
    platform: "Rapido · Weekdays",
    fare: "₹118",
    isActive: true,
  },
  {
    time: "6:30 PM",
    badge: "Scheduled",
    badgeClass: "scheduled",
    route: "Palasia Office → Vijay Nagar",
    platform: "Best platform · Weekdays",
    fare: "~₹130",
  },
  {
    time: "8:00 AM",
    badge: "Done ✓",
    badgeClass: "done",
    route: "Home → Daly College",
    platform: "Uber · Daily",
    fare: "₹94",
  },
];

const features = [
  {
    icon: "📅",
    title: "Recurring schedules",
    desc: "Set daily, weekdays only, or specific days. Edit anytime.",
  },
  {
    icon: "💰",
    title: "Max fare protection",
    desc: "Set a limit. Surge above it? You get alerted, not auto-charged.",
  },
  {
    icon: "🔔",
    title: "2-minute cancel window",
    desc: "Plans changed? Tap cancel right after the booking notification. Simple.",
  },
];

export default function AppDemo() {
  const [activeTab, setActiveTab] = useState<"schedules" | "alerts">("schedules");
  const [addLabel, setAddLabel] = useState("+ Add New Schedule");
  const [addStyle, setAddStyle] = useState({});
  const [cancelledAlert, setCancelledAlert] = useState(false);

  function handleAdd() {
    setAddLabel("✓ Schedule added!");
    setAddStyle({
      background: "rgba(34,197,94,0.1)",
      borderColor: "rgba(34,197,94,0.4)",
      color: "var(--green)",
    });
    setTimeout(() => {
      setAddLabel("+ Add New Schedule");
      setAddStyle({});
    }, 2000);
  }

  return (
    <section className={styles.section} id="demo">
      <div className={styles.inner}>
        {/* Left: feature list */}
        <div>
          <div className="section-label">The App</div>
          <h2 className="section-title" style={{ maxWidth: 400 }}>
            Your commute, fully managed.
          </h2>
          <p className="section-sub">
            See all your scheduled rides, get booking alerts, and stay in control — from one clean
            dashboard.
          </p>
          <div className={styles.features}>
            {features.map((f) => (
              <div key={f.title} className={styles.featureItem}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <div>
                  <div className={styles.featureTitle}>{f.title}</div>
                  <div className={styles.featureDesc}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: phone mockup */}
        <div>
          <div className={styles.phone}>
            <div className={styles.notch} />
            <div className={styles.appHeader}>
              <div className={styles.appTitle}>
                Auto<span>Ride</span>
              </div>
              <div className={styles.appDate}>Mon, 9 Jun</div>
            </div>

            <div className={styles.tabs}>
              <button
                className={`${styles.tab} ${activeTab === "schedules" ? styles.tabActive : ""}`}
                onClick={() => setActiveTab("schedules")}
              >
                Schedules
              </button>
              <button
                className={`${styles.tab} ${activeTab === "alerts" ? styles.tabActive : ""}`}
                onClick={() => setActiveTab("alerts")}
              >
                Alerts
              </button>
            </div>

            {activeTab === "schedules" && (
              <div>
                {schedules.map((s) => (
                  <div
                    key={s.time + s.route}
                    className={`${styles.scheduleCard} ${s.isActive ? styles.scheduleActive : ""}`}
                  >
                    <div className={styles.cardTop}>
                      <div className={styles.cardTime}>{s.time}</div>
                      <div
                        className={`${styles.badge} ${
                          s.badgeClass === "active"
                            ? styles.badgeActive
                            : s.badgeClass === "scheduled"
                            ? styles.badgeScheduled
                            : styles.badgeDone
                        }`}
                      >
                        {s.badge}
                      </div>
                    </div>
                    <div className={styles.cardRoute}>{s.route}</div>
                    <div className={styles.cardBottom}>
                      <div className={styles.cardPlatform}>{s.platform}</div>
                      <div className={styles.cardFare}>{s.fare}</div>
                    </div>
                  </div>
                ))}
                <button className={styles.addBtn} style={addStyle} onClick={handleAdd}>
                  {addLabel}
                </button>
              </div>
            )}

            {activeTab === "alerts" && (
              <div>
                <div
                  className={styles.notifBar}
                  style={{ opacity: cancelledAlert ? 0.4 : 1, transition: "opacity 0.3s" }}
                >
                  <div className={styles.notifIcon}>🚗</div>
                  <div style={{ flex: 1 }}>
                    <div className={styles.notifTitle}>Ride booked on Rapido — ₹118</div>
                    <div className={styles.notifSub}>Driver arriving in 4 min</div>
                    <div className={styles.notifActions}>
                      <button className={`${styles.notifBtn} ${styles.notifConfirm}`}>
                        View Ride
                      </button>
                      <button
                        className={`${styles.notifBtn} ${styles.notifCancel}`}
                        onClick={() => setCancelledAlert(true)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
                <div className={styles.notifBar} style={{ opacity: 0.65 }}>
                  <div className={styles.notifIcon}>⚡</div>
                  <div>
                    <div className={styles.notifTitle}>Surge alert — ₹210 on all platforms</div>
                    <div className={styles.notifSub}>Above your ₹150 limit · Ride skipped</div>
                  </div>
                </div>
                <div className={styles.notifBar} style={{ opacity: 0.4 }}>
                  <div className={styles.notifIcon}>✅</div>
                  <div>
                    <div className={styles.notifTitle}>Daly College drop completed</div>
                    <div className={styles.notifSub}>₹94 · You saved ₹38 vs Uber · 8:07 AM</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
