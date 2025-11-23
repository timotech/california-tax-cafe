import Navbar from "../../ui/Navbar";
import Header from "../../ui/Header";
import Footer from "../../ui/Footer";
import GeneralSection from "../../ui/GeneralSection";
import ScrollingServices from "@/app/ui/ScrollingServices";
import TestimonialsSection from "@/app/ui/TestimonialsSection";

export default function About() {
  return (
    <div>
      <Navbar />
      <Header
        title="About Us"
        breadcrumb="About"
        image="/images/hero3.jpg"
        animateOnMount
      />
      <GeneralSection />
      <ScrollingServices />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}
