import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap, Users } from "lucide-react";

export default function AboutDoctor() {
  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-border/40 p-8 md:p-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:col-span-5 relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative z-10">
                <img 
                  src="/images/doctor.png" 
                  alt="Dr. Akash Singh" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Abstract shape behind image */}
              <div className="absolute -inset-4 bg-primary/10 rounded-3xl -z-10 transform rotate-3"></div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Meet Your Doctor</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Dr. Akash Singh</h3>
              <p className="text-xl text-muted-foreground mb-6 font-medium">BDS, MDS (Prosthodontics & Implantology)</p>
              
              <div className="space-y-6 text-muted-foreground leading-relaxed mb-8">
                <p>
                  With over 12 years of clinical excellence, Dr. Akash Singh is a recognized expert in advanced prosthodontics and oral implantology. His approach blends meticulous clinical precision with a gentle, patient-first philosophy.
                </p>
                <p>
                  Trained at premier international institutes, Dr. Singh brings world-class dental protocols to Indore, ensuring every patient receives treatments that are aesthetic, functional, and long-lasting.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-border">
                <div>
                  <GraduationCap className="w-8 h-8 text-primary mb-3" />
                  <div className="font-bold text-xl text-foreground">12+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div>
                  <Users className="w-8 h-8 text-primary mb-3" />
                  <div className="font-bold text-xl text-foreground">5000+</div>
                  <div className="text-sm text-muted-foreground">Happy Patients</div>
                </div>
                <div>
                  <Award className="w-8 h-8 text-primary mb-3" />
                  <div className="font-bold text-xl text-foreground">1000+</div>
                  <div className="text-sm text-muted-foreground">Implants Placed</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
