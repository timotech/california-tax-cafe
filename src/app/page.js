import Navbar from "./ui/Navbar";
import Hero from "./ui/Hero";
import InfoStrip from "./ui/InfoStrip";
import Section from "./ui/Section";
import WhyChooseUs from "./ui/WhyChooseUs";
import ScrollingServices from "./ui/ScrollingServices";
//import TestimonialsSection from "./ui/TestimonialsSection";
import Testimonials from "./ui/Testimonials";
import Footer from "./ui/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <InfoStrip />
        <Section />
        <WhyChooseUs />
        <ScrollingServices />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
