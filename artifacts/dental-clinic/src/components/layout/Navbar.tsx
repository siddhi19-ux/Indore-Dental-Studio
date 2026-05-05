import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className={`font-bold text-lg leading-tight tracking-tight ${scrolled ? "text-foreground" : "text-foreground"}`}>
              Dr. Akash Singh
            </span>
            <span className={`text-xs uppercase tracking-wider ${scrolled ? "text-primary" : "text-primary"}`}>
              Dental Clinic
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {["Services", "Why Us", "About", "Testimonials"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase().replace(" ", "-"))}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              {item}
            </button>
          ))}
          <Button onClick={() => scrollToSection("booking")} className="font-semibold shadow-md hover:shadow-lg transition-all">
            Book Appointment
          </Button>
        </nav>
      </div>
    </header>
  );
}
