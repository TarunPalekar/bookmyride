"use client";

import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <Link className={styles.logo} href="/">
       AutoRide
      </Link>
      <div className={styles.links}>
        <Link href="#how">How it works</Link>
        <Link href="#demo">App</Link>
        <Link href="#compare">Compare</Link>
        <Link href="#pricing">Pricing</Link>
        <Link href="#waitlist" className={styles.cta}>
          Join Waitlist
        </Link>
      </div>
    </nav>
  );
}
