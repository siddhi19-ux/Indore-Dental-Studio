import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    "Class B Autoclave Sterilization",
    "Digital 3D Scans & X-Rays",
    "Painless Treatment Protocols",
    "Internationally Trained Team",
    "Premium Materials Only",
    "Transparent Pricing"
  ];

  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="/images/clinic.png" 
              alt="Modern clinic interior" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl">
                <div className="text-4xl font-bold text-primary mb-1">100%</div>
                <div className="text-sm font-semibold text-foreground">Sterilization Standards Maintained</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">The Gold Standard</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Uncompromising Quality & Precision</h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We don't just treat teeth; we engineer smiles using the world's most advanced dental technologies in a completely hygienic, zero-compromise environment.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">{reason}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
