import React from "react";
import { motion } from "framer-motion";
import { 
  Smile, Shield, Sparkles, Activity, 
  Baby, Syringe, Crown, Fingerprint 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  { icon: Shield, title: "Dental Implants", desc: "Permanent, natural-looking tooth replacements with state-of-the-art titanium fixtures." },
  { icon: Activity, title: "Orthodontics / Braces", desc: "Precision alignment solutions for all ages, from traditional braces to advanced systems." },
  { icon: Sparkles, title: "Teeth Whitening", desc: "Laser-accelerated professional whitening for a brilliant, flawless smile in one visit." },
  { icon: Syringe, title: "Root Canal Treatment", desc: "Painless, single-sitting endodontic therapy using advanced rotary instruments." },
  { icon: Crown, title: "Veneers", desc: "Custom-crafted porcelain veneers to perfectly reshape and transform your smile." },
  { icon: Fingerprint, title: "Invisible Aligners", desc: "Clear, comfortable, and discreet orthodontic treatment using 3D scanning." },
  { icon: Baby, title: "Pediatric Dentistry", desc: "Gentle, specialized care designed specifically for children in a comforting environment." },
  { icon: Smile, title: "Cosmetic Dentistry", desc: "Comprehensive smile makeovers combining multiple aesthetic treatments." },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">World-Class Treatments</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Comprehensive Dental Care</h3>
          <p className="text-muted-foreground">
            We employ the latest advancements in dental technology to provide pain-free, precise, and highly effective treatments.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Card className="h-full border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-white">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 text-primary">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold mb-3 text-foreground">{service.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
