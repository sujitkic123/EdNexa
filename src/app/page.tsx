
import Footer from "@/components/home/Footer";
import Hero from "@/components/home/Hero";
import Navbar from "@/components/home/Navbar";

import PricingSection from "@/components/home/Plan";
import ServicesSection from "@/components/home/Service";
import Testimonials from "@/components/home/Testimonials";


export default function Home() {
  return (
    <>
   <Navbar />
    <Hero/>
    <ServicesSection/>
    <PricingSection/>
    <Testimonials/>
     <Footer />
    </>
  );
}
