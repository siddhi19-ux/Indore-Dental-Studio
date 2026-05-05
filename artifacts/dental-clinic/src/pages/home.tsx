import React from "react";
import Navbar from "@/components/layout/Navbar";
import FloatingFooter from "@/components/layout/FloatingFooter";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import AboutDoctor from "@/components/sections/AboutDoctor";
import Testimonials from "@/components/sections/Testimonials";
import BookingCTA from "@/components/sections/BookingCTA";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative pb-[80px]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyChooseUs />
        <AboutDoctor />
        <Testimonials />
        <BookingCTA />
      </main>
      <Footer />
      <FloatingFooter />
    </div>
  );
}
