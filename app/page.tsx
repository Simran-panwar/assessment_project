import Navbar from "@/components/Navbar";
import Hero, { HeroWidgets } from "@/components/Hero"; // Imported the new widget sub-component
import About from "@/components/About";
import Quote from "@/components/Quote";
import KeyFeatures from "@/components/KeyFeatures";
import Programs from "@/components/Programs";
import Marquee from "@/components/Marquee";
import Launching from "@/components/Launching";
import Professionals from "@/components/Professionals";
import Facilities from "@/components/Facilities";
import CoachesEvents from "@/components/CoachesEvents";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar sidebarContent={<HeroWidgets isMobile />} />

      <Hero />
      <About />
      <Quote />
      <KeyFeatures />
      <Programs />
      <Marquee />
      <Launching />
      <Professionals />
      <Facilities />
      <CoachesEvents />
      <Footer />
    </main>
  );
}