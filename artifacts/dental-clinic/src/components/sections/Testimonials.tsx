import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    treatment: "Dental Implants",
    text: "The clinic looks like a 5-star hotel. Dr. Akash explained every step of my implant procedure clearly. Completely painless and professional.",
    rating: 5
  },
  {
    name: "Priya Desai",
    treatment: "Smile Makeover",
    text: "I was extremely self-conscious about my teeth. The veneers they did completely changed my confidence. The hygiene standards here are mind-blowing.",
    rating: 5
  },
  {
    name: "Amit Patel",
    treatment: "Root Canal",
    text: "I was dreading the root canal, but it was done in a single sitting with zero pain. The technology they use is definitely top-tier.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Patient Trust</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Smiles We've Transformed</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full bg-secondary border-none">
                <CardContent className="p-8 relative">
                  <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
                  <div className="flex gap-1 mb-4 text-yellow-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground italic mb-6 leading-relaxed">
                    "{t.text}"
                  </p>
                  <div className="mt-auto">
                    <div className="font-bold text-foreground">{t.name}</div>
                    <div className="text-sm text-primary font-medium">{t.treatment}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
