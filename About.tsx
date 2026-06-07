'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star, Award, Heart, TrendingUp } from 'lucide-react';

const stats = [
  { value: '500+', label: 'Mamnun mehmon', icon: Heart },
  { value: '20+', label: 'Premium xona', icon: Star },
  { value: '5★', label: 'Reyting', icon: Award },
  { value: '3+', label: 'Yil tajriba', icon: TrendingUp },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-midnight to-midnight-50" />

      {/* Silk Road pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23FACC15' fill-rule='evenodd'%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3Ccircle cx='0' cy='0' r='3'/%3E%3Ccircle cx='80' cy='0' r='3'/%3E%3Ccircle cx='0' cy='80' r='3'/%3E%3Ccircle cx='80' cy='80' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-gold/10">
              <Image
                src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80"
                alt="Sherdor Hotel"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-midnight/40 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-5 -right-4 sm:-right-6 glass border border-gold/20 rounded-2xl p-4 shadow-glass"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center">
                  <Award className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">5 Yulduz</p>
                  <div className="flex gap-0.5 mt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 text-gold fill-gold" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Corner accent */}
            <div className="absolute -top-3 -left-3 w-16 h-16 opacity-40">
              <div className="w-full h-full border-t-2 border-l-2 border-gold rounded-tl-xl" />
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold/20 mb-5">
              <Star className="w-3.5 h-3.5 text-gold fill-gold" />
              <span className="text-xs tracking-widest text-silk uppercase font-medium">
                Biz haqimizda
              </span>
            </div>

            <h2
              className="text-3xl sm:text-4xl font-bold text-white mb-5 leading-tight"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Ipak Yo&apos;li{' '}
              <span className="shimmer-text">Hashamati</span>
            </h2>

            <p className="text-slate-400 mb-4 leading-relaxed text-sm sm:text-base">
              Sherdor Hotel — Sho&apos;rchi shahrining qalbida joylashgan, zamonaviy texnologiya va milliy an&apos;analarni uyg&apos;unlashtirgan premium mehmonxona.
            </p>

            <p className="text-slate-400 mb-8 leading-relaxed text-sm sm:text-base">
              Buyuk Ipak Yo&apos;li savdogarlari bir paytlar bu yerlarda to&apos;xtagan. Biz esa shu tariximizdan ilhomlangan holda, hozirgi zamon mehmonlarimizga o&apos;sha buyuklik va qulaylikni qayta taqdim etamiz.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="glass rounded-xl p-4 border border-gold/10 flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <stat.icon className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p
                      className="text-xl font-black text-gold leading-none"
                      style={{ fontFamily: 'Cinzel, serif' }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#booking"
              className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-midnight text-sm"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Star className="w-4 h-4 fill-midnight" />
              Xona band qilish
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
