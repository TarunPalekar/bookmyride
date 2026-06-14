import styles from "./HowItWorks.module.css";

const steps = [
  {
    num: 1,
    time: "Night Before",
    title: "Schedule your ride",
    desc: "Set pickup, destination, time, and max fare. Choose daily, weekdays, or specific days.",
  },
  {
    num: 2,
    time: "8:45 AM",
    title: "AI compares all platforms",
    desc: "AutoRide checks Rapido, Uber & Ola simultaneously — fare, ETA, and availability in real time.",
  },
  {
    num: 3,
    time: "8:46 AM",
    title: "Cheapest ride booked",
    desc: "Best fare within your limit is booked instantly. You get a notification with a 2-minute cancel window.",
  },
  {
    num: 4,
    time: "9:00 AM",
    title: "Just walk out",
    desc: "Driver is on the way. Pay directly on Rapido/Uber after your ride. AutoRide never touches your money.",
  },
];

export default function HowItWorks() {
  return (
    <div id="how" className={styles.wrapper}>
      <section className="section">
        <div className="section-label">How It Works</div>
        <h2 className="section-title">
          Set it tonight.
          <br />
          Ride tomorrow.
        </h2>
        <p className="section-sub">
          Four steps. Once setup. Then it runs automatically every day you want it to.
        </p>

        <div className={styles.stepsGrid}>
          {steps.map((s) => (
            <div key={s.num} className={styles.stepItem}>
              <div className={styles.stepNum}>{s.num}</div>
              <div className={styles.stepTime}>{s.time}</div>
              <div className={styles.stepTitle}>{s.title}</div>
              <p className={styles.stepDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
