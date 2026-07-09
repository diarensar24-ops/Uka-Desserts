import React from 'react';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  return (
    <footer className="border-t border-cream-200 bg-cream-950 text-cream-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Brand Message */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-wide text-white">
                Uka Desserts
              </span>
            </div>
            <p className="text-sm text-cream-300 font-sans leading-relaxed">
              We bake memories into every slice. Hand-crafted, artisanal luxury pastries, cheesecakes, and custom dessert experiences designed to elevate your moments.
            </p>
            <p className="font-mono text-[10px] text-gold-400 tracking-wider">
              EST. 2024 • UKA DESSERTS LTD.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-md font-semibold text-white tracking-wide">
              Explore Our Store
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-cream-300">
              <li>
                <button onClick={() => setCurrentTab('home')} className="hover:text-gold-400 transition-smooth">
                  Home Storefront
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('about')} className="hover:text-gold-400 transition-smooth">
                  Our Story
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('services')} className="hover:text-gold-400 transition-smooth">
                  Catering & Tastings
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('contact')} className="hover:text-gold-400 transition-smooth">
                  Contact & Inquiries
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('admin')} className="hover:text-gold-400 transition-smooth text-red-400">
                  Staff Administrator Login
                </button>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-serif text-md font-semibold text-white tracking-wide">
              Baking Hours
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-cream-300 font-sans">
              <li className="flex justify-between border-b border-cream-900 pb-1">
                <span>Tuesday – Friday</span>
                <span className="font-mono text-xs">8:00 AM – 7:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-cream-900 pb-1">
                <span>Saturday</span>
                <span className="font-mono text-xs">9:00 AM – 8:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-cream-900 pb-1">
                <span>Sunday</span>
                <span className="font-mono text-xs">10:00 AM – 5:00 PM</span>
              </li>
              <li className="flex justify-between text-gold-400">
                <span>Monday</span>
                <span className="font-mono text-xs uppercase font-medium">Bakers' Day Off</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h3 className="font-serif text-md font-semibold text-white tracking-wide">
              Contact & Location
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-cream-300">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-gold-400 flex-shrink-0" />
                <span>102 Bakery Boulevard, Suite A, Gourmet District, NY 10013</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold-400 flex-shrink-0" />
                <span className="font-mono">+1 (555) 852-2253</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold-400 flex-shrink-0" />
                <span className="hover:text-gold-400 transition-smooth">hello@ukadesserts.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 border-t border-cream-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-400 font-sans">
          <p>© 2026 Uka Desserts. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-gold-500 fill-gold-500" /> for dessert lovers worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
