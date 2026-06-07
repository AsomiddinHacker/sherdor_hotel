'use client';

import { motion } from 'framer-motion';
import {
  Zap,
  Wifi,
  UtensilsCrossed,
  Car,
  Shield,
  Waves,
  Coffee,
  Clock,
  MapPin,
  Star,
} from 'lucide-react';

const amenities = [
  {
    icon: Zap,
    title: 'Doimiy Elektr',
    description: 'Kuchli generator bilan 24/7 uzluksiz elektr ta\'minoti',
    color: 'from-yellow-500/20 to-yellow-600/5',
    iconColor: 'text-yellow-400',
    border: 'border-yellow-500/20',
  },
  {
    icon: Wifi,
    title: 'Tezkor Wi-Fi',
    description: '100 Mbps tezlikdagi fiber-optik internet har bir xonada',
    color: 'from-blue-500/20 to-blue-600/5',
    iconColor: 'text-blue-400',
    border: 'border-blue-500/20',
  },
  {
    icon: UtensilsCrossed,
    title: 'Premium Restoran',
    description: 'Milliy o\'zbek va Yevropa taomlari. Ertalabki nonushta bepul',
    color: 'from-orange-500/20 to-orange-600/5',
    iconColor: 'text-orange-400',
    border: 'border-orange-500/20',
  },
  {
    icon: Car,
    title: 'Bepul Parking',
    description: 'Keng, yopiq va xavfsiz avtoturargoh barcha mehmonlar uchun',
    color: 'from-emerald-500/20 to-emerald-600/5',
    iconColor: 'text-emerald-400',
    border: 'border-emerald-500/20',
  },
  {
    icon: Shield,
    title: 'Xavfsizlik',
    description: '24/7 qo\'riqchi va video kuzatuv tizimi. Sizning xavfsizligingiz bizning burchimiz',
    color: 'from-purple-500/20 to-purple-600/5',
    iconColor: 'text-purple-400',
    border: 'border-purple-500/20',
  },
  {
    icon: Waves,
    title: 'SPA & Hammom',
    description: 'An\'anaviy hammom, jacuzzi va relaksatsiya xonalari',
    color: 'from-cyan-500/20 to-cyan-600/5',
    iconColor: 'text-cyan-400',
    border: 'border-cyan-500/20',
  },
  {
    icon: Coffee,
    title: 'Lounge Bar',
    description: 'Qulay lounge bar va konferens xona. Biznes uchun ideal',
    color: 'from-amber-500/20 to-amber-600/5',
    iconColor: 'text-amber-400',
    border: 'border-amber-500/20',
  },
  {
    icon: Clock,
    title: '24/7 Xizmat',
    description: 'Round-the-clock room service va reception xizmati',
    color: 'from-gold/20 to-gold/5',
    iconColor: 'text-gold',
    border: 'border-gold/20',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Amenities() {
  return (
    <section id="amenities" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-50 to-midnight" />
      
      {/* Decorative large circle */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full opacity-5 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #FACC15 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold/20 mb-5">
            <Star className="w-3.5 h-3.5 text-gold fill-gold" />
            <span className="text-xs tracking-widest text-silk uppercase font-medium">
              Xizmatlarimiz
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Nima uchun{' '}
            <span className="shimmer-text">Sherdor?</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Sho&apos;rchi shahridagi yagona 5 yulduzli mehmonxona sifatida, biz sizga unutilmas qoniqish va qulaylik taklif etamiz.
          </p>
        </motion.div>

        {/* Amenities Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {amenities.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className={`relative group p-5 sm:p-6 rounded-2xl bg-gradient-to-br ${item.color} border ${item.border} backdrop-blur-sm hover:border-opacity-60 transition-all duration-400 cursor-default`}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
            >
              {/* Icon */}
              <div className={`w-11 h-11 rounded-xl bg-midnight/40 flex items-center justify-center mb-4 ${item.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-5 h-5" />
              </div>

              {/* Content */}
              <h3 className="font-bold text-white text-sm sm:text-base mb-2 leading-tight">
                {item.title}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                {item.description}
              </p>

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at 50% 0%, rgba(250,204,21,0.06), transparent 70%)',
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Location Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 glass rounded-2xl border border-gold/15 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left"
        >
          <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0 animate-float">
            <MapPin className="w-7 h-7 text-gold" />
          </div>
          <div className="flex-1">
            <h3
              className="text-lg font-bold text-white mb-1"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Markaziy joylashuv
            </h3>
            <p className="text-slate-400 text-sm">
              Sho&apos;rchi shahri markazida, bozor va davlat idoralari yaqinida.{' '}
              <span className="text-gold">Surxondaryo viloyati</span>, O&apos;zbekiston.
            </p>
          </div>
          <motion.a
            href={`https://maps.google.com/?q=Sho'rchi,+Surxondaryo,+Uzbekistan`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-5 py-2.5 rounded-xl font-semibold text-sm text-midnight flex items-center gap-2 flex-shrink-0"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <MapPin className="w-4 h-4" />
            Xaritada ko&apos;rish
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
