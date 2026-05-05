import React from "react";
import { Star, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FloatingFooter() {
  const scrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-40 py-3 px-4 md:px-6 flex items-center justify-between">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-1 md:gap-4">
        <div className="flex items-center gap-1 text-sm font-semibold">
          <span className="text-yellow-500 flex items-center">
            ★ 4.9
          </span>
          <span className="text-foreground ml-1">Google Rating</span>
        </div>
        <div className="hidden md:block w-1 h-1 bg-border rounded-full" />
        <span className="text-xs md:text-sm text-muted-foreground">Trusted by 5000+ patients</span>
      </div>
      
      <div className="flex gap-3">
        <Button variant="outline" className="hidden md:flex gap-2">
          <Phone className="w-4 h-4" />
          +91 98765 43210
        </Button>
        <Button onClick={scrollToBooking} className="shadow-md">
          Call Now
        </Button>
      </div>
    </div>
  );
}
