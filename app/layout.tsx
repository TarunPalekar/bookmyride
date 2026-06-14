import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "AutoRide — Your Daily Commute, On Autopilot",
  description:
    "Schedule your ride the night before. AutoRide compares Rapido, Uber & Ola — then books the cheapest one automatically.",
  keywords: ["autoride", "commute", "rapido", "uber", "ola", "indore", "ride booking"],
  openGraph: {
    title: "AutoRide — Your Daily Commute, On Autopilot",
    description:
      "Schedule your ride the night before. AutoRide compares Rapido, Uber & Ola — then books the cheapest one automatically.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
