"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Facebook, Linkedin, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary pt-20 pb-10 text-white border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div>
          <div className="mb-6">
            <img
              src="/images/logo.png"
              alt="UNiBUILD Bangladesh"
              className="h-14 w-auto brightness-0 invert"
            />
          </div>
          <p className="text-gray-400 mb-6 text-sm leading-relaxed">
            Building Protection Services, Construction Chemicals &amp; Water Proofing. Quality
            Products, Professional Services. Trusted since 2011.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-accent transition" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-accent transition" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-lg mb-6 uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><Link href="/about" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> About Us</Link></li>
            <li><Link href="/services" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Our Services</Link></li>
            <li><Link href="/projects" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Projects</Link></li>
            <li><Link href="/contact" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Contact Us</Link></li>
            <li><Link href="/terms" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Terms &amp; Conditions</Link></li>
            <li><Link href="/privacy" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-bold text-lg mb-6 uppercase tracking-wider">Services</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><Link href="/services/epoxy-flooring" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Epoxy Flooring</Link></li>
            <li><Link href="/services/polished-concrete" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Polished Concrete</Link></li>
            <li><Link href="/services/waterproofing" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Waterproofing</Link></li>
            <li><Link href="/services/floor-hardener" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Floor Hardener</Link></li>
            <li><Link href="/services/fair-face-plaster" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Fair Face Plaster</Link></li>
            <li><Link href="/services/car-parking" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Car Parking</Link></li>
            <li><Link href="/services/etp-coating" className="hover:text-accent transition flex items-center gap-2"><ArrowRight className="w-3 h-3" /> ETP Coating</Link></li>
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
              <a href="tel:+8801718846364" className="hover:text-accent transition">+88 01718-846364</a>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-accent flex-shrink-0" />
              <a href="mailto:info.unibuildbd@gmail.com" className="hover:text-accent transition">info.unibuildbd@gmail.com</a>
            </li>
          </ul>
          <div className="mt-6">
            <p className="text-gray-400 text-sm">www.unibuildbangladesh.com</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
        <p>&copy; {new Date().getFullYear()} UNiBUILD Bangladesh. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/terms" className="hover:text-accent transition">Terms & Conditions</Link>
          <Link href="/privacy" className="hover:text-accent transition">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
