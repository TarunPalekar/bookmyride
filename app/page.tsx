import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import AppDemo from "@/components/AppDemo";
import Compare from "@/components/Compare";
import Pricing from "@/components/Pricing";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <AppDemo />
        <Compare />
        <Pricing />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
