import React from "react";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-16">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">Dr. Akash Singh's Dental Clinic</h3>
          <p className="text-gray-400 mb-6 text-sm leading-relaxed">
            A premium dental practice in Indore blending cutting-edge technology with clinical precision. World-class smiles created daily.
          </p>
          <div className="flex gap-4">
            {/* Social links could go here */}
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Contact Info</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-gray-400 text-sm">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span>123 Medical Hub Avenue, Scheme 54, Indore, Madhya Pradesh 452010</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400 text-sm">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400 text-sm">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <span>appointments@drakashdental.in</span>
            </li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Clinic Hours</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between text-gray-400 pb-2 border-b border-gray-800">
              <span>Monday - Friday</span>
              <span>9:00 AM - 8:00 PM</span>
            </li>
            <li className="flex justify-between text-gray-400 pb-2 border-b border-gray-800">
              <span>Saturday</span>
              <span>9:00 AM - 5:00 PM</span>
            </li>
            <li className="flex justify-between text-primary font-medium pb-2 border-b border-gray-800">
              <span>Sunday</span>
              <span>Closed / Emergencies</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 mt-12 pt-6 border-t border-gray-800 text-center text-gray-500 text-xs">
        <p>&copy; {new Date().getFullYear()} Dr. Akash Singh's Dental Clinic. All rights reserved.</p>
      </div>
    </footer>
  );
}
