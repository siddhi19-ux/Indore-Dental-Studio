import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-white">
      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-primary text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Accepting New Patients in Indore
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
            Precision Dentistry. <br />
            <span className="text-primary">Perfected Smiles.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
            Step into the future of dental care. We combine ultra-advanced technology with meticulous clinical expertise to deliver world-class treatments.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="h-14 px-8 text-lg font-semibold shadow-lg shadow-primary/20" onClick={() => document.getElementById('booking')?.scrollIntoView({behavior: 'smooth'})}>
              Book Consultation
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold" onClick={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})}>
              Explore Treatments
            </Button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative lg:h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border border-border/50"
        >
          <img 
            src="/images/hero.png" 
            alt="State-of-the-art modern dental chair" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent mix-blend-overlay" />
        </motion.div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-[-200px] w-[600px] h-[600px] bg-cyan-100/30 rounded-full blur-[100px] -z-10" />
    </section>
  );
}
