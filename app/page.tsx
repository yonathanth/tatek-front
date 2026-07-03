import Header from "@/components/muscle/Header";
import Footer from "@/components/muscle/Footer";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css"; // Import the CSS
config.autoAddCss = false;
import OurServices from "@/components/muscle/OurServices";
import Contact from "@/components/muscle/Contact";
import Hero from "@/components/muscle/Hero";
import About from "@/components/muscle/About";
import { Metadata } from "next";
import Testimonials from "@/components/muscle/Testimonials";

export const metadata: Metadata = {
  title: "Tatek Gym - Premier Fitness Center in Hawassa",
  description:
    "Transform your body and life at Tatek Gym. Professional trainers, state-of-the-art equipment, and personalized programs for all fitness levels.",
};

export default function Home() {
  return (
    <div className="bg-black text-white">
      <main>
        <Header />
        <Hero />
        <About />
        <OurServices />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
