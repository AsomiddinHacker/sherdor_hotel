'use client';

import { motion } from 'framer-motion';
import { Star, Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import { contactAddress, contactEmail, contactEmailHref, contactPhoneHref, contactPhone, contactSocials } from '@/lib/contact';

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

const links = {
  hotel: [
    { label: 'Biz haqimizda', href: '#about' },
    { label: 'Xonalar', href: '#rooms' },
    { label: 'Xizmatlar', href: '#amenities' },
    { label: 'Galereya', href: '#gallery' },
  ],
  services: [
    { label: 'Restoran', href: '#amenities' },
    { label: 'SPA & Hammom', href: '#amenities' },
    { label: 'Konferens zal', href: '#amenities' },
    { label: 'Transfer', href: '#contact' },
  ],
  contact: [
    { icon: Phone, label: contactPhone, href: contactPhoneHref },
    { icon: Mail, label: contactEmail, href: contactEmailHref },
    { icon: MapPin, label: contactAddress, href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer id="contact" className="relative pt-16 pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-50 to-midnight" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center shadow-gold-sm">
                <Star className="w-5 h-5 text-midnight fill-midnight" />
              </div>
              <div>
                <p
                  className="text-lg font-bold text-gold shimmer-text"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  SHERDOR
                </p>
                <p className="text-[9px] tracking-[0.3em] text-silk/50 uppercase">
                  Hotel & Spa
                </p>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-5">
              Sho&apos;rchi markazidagi 5 yulduzli hashamatli mehmonxona. Ipak Yo&apos;li merosidan ilhomlangan zamonaviy qulaylik.
            </p>
            {/* Social */}
            <div className="flex gap-2">
              {contactSocials.map((social) => {
                const Icon = social.label === 'Instagram' ? Instagram : social.label === 'Facebook' ? Facebook : TelegramIcon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl glass border border-gold/10 hover:border-gold/30 flex items-center justify-center text-slate-400 hover:text-gold transition-all duration-200"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Hotel Links */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide">Mehmonxona</h4>
            <ul className="space-y-2.5">
              {links.hotel.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-gold transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/30 group-hover:bg-gold transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide">Xizmatlar</h4>
            <ul className="space-y-2.5">
              {links.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-gold transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/30 group-hover:bg-gold transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide">Aloqa</h4>
            <ul className="space-y-3">
              {links.contact.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="flex items-center gap-3 text-sm text-slate-500 hover:text-gold transition-colors duration-200 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-midnight border border-gold/10 group-hover:border-gold/30 flex items-center justify-center flex-shrink-0 transition-colors">
                      <item.icon className="w-3.5 h-3.5 text-gold/60 group-hover:text-gold transition-colors" />
                    </div>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gold/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-center">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Sherdor Hotel. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 text-gold/40 fill-gold/40" />
            ))}
            <span className="text-xs text-slate-600 ml-1.5">5 yulduzli mehmonxona</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
