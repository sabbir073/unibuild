"use client";

import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary pt-20 pb-10 text-white border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-accent rounded flex items-center justify-center text-white font-bold text-xl">
              U
            </div>
            <span className="font-bold text-2xl tracking-tight">UNiBUILD</span>
          </div>
          <p className="text-gray-400 mb-6 text-sm leading-relaxed">
            Building Protection Services, Construction Chemicals &amp; Water Proofing. Quality
            Products, Professional Services.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-lg mb-6 uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-accent transition">Company Profile</a></li>
            <li><a href="#" className="hover:text-accent transition">Our Services</a></li>
            <li><a href="#" className="hover:text-accent transition">Recent Projects</a></li>
            <li><a href="#" className="hover:text-accent transition">Testimonials</a></li>
            <li><a href="#" className="hover:text-accent transition">Terms &amp; Condition</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-bold text-lg mb-6 uppercase tracking-wider">Services</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-accent transition">Epoxy Flooring</a></li>
            <li><a href="#" className="hover:text-accent transition">Polished Concrete</a></li>
            <li><a href="#" className="hover:text-accent transition">Waterproofing</a></li>
            <li><a href="#" className="hover:text-accent transition">Fair Face Plaster</a></li>
            <li><a href="#" className="hover:text-accent transition">Rooftop Solutions</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-lg mb-6 uppercase tracking-wider">Contact</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <span>Ripon Tower, House: 2049, Road: Faydabad Transmitter, Dakshin Khan, Dhaka -1230</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-accent flex-shrink-0" />
              <span>+88 01718-846364</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-accent flex-shrink-0" />
              <span>info.unibuildbd@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>&copy; 2024 UNiBUILD Bangladesh. All rights reserved.</p>
        <p>Designed by Antigravity</p>
      </div>
    </footer>
  );
}
