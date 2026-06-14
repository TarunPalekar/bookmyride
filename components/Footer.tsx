import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>
        Auto<span>Ride</span>
      </div>
      <div className={styles.text}>© 2025 AutoRide. Built for India&apos;s daily commuters.</div>
      <div className={styles.text}>Launching in Indore · MVP 2025</div>
    </footer>
  );
}
