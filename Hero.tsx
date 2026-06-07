'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ChevronDown, Star, Wifi, Zap, UtensilsCrossed } from 'lucide-react';

const STAR_COUNT = 60;

function generateStars() {
  return Array.from({ length: STAR_COUNT }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 4,
    duration: Math.random() * 3 + 2,
  }));
}

const USPs = [
  {
    icon: Zap,
    text: 'Doimiy elektr energiyasi',
    desc: '24/7 generator',
  },
  {
    icon: Wifi,
    text: 'Tezkor Wi-Fi',
    desc: '100 Mbps tezlik',
  },
  {
    icon: UtensilsCrossed,
    text: 'Milliy va Yevropa taomlari',
    desc: 'Restoran & Room service',
  },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stars] = useState(() => generateStars());
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const springX = useSpring(mousePos.x, { stiffness: 50, damping: 20 });
  const springY = useSpring(mousePos.y, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15 + 0.3,
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale }}
      >
        {/* Gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-midnight via-midnight-50 to-midnight-100" />

        {/* Radial gold glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20"
          style={{
            background: 'radial-gradient(ellipse, rgba(250,204,21,0.3) 0%, transparent 70%)',
            x: springX,
            y: springY,
          }}
        />

        {/* Silk Road geometric pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, #FACC15 0, #FACC15 1px, transparent 0, transparent 50%),
              repeating-linear-gradient(-45deg, #FACC15 0, #FACC15 1px, transparent 0, transparent 50%)
            `,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Stars */}
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-gold"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
            }}
            animate={{
              opacity: [0.1, 0.8, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Horizontal light beam */}
        <motion.div
          className="absolute h-px w-full top-1/3 opacity-30"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(250,204,21,0.6), transparent)',
          }}
          animate={{ opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-midnight to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto"
        style={{ y, opacity }}
      >
        {/* Crown badge */}
        <motion.div
          custom={0}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 mb-6 sm:mb-8"
        >
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 + 0.6 }}
              >
                <Star className="w-4 h-4 text-gold fill-gold" />
              </motion.div>
            ))}
          </div>
          <span className="text-xs sm:text-sm tracking-[0.3em] text-silk uppercase font-medium">
            Premium Hotel
          </span>
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 + 0.6 }}
              >
                <Star className="w-4 h-4 text-gold fill-gold" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main headline */}
        <div className="mb-4 sm:mb-6 overflow-hidden">
          <motion.h1
            custom={1}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none"
            style={{ fontFamily: 'Cinzel Decorative, serif' }}
          >
            <span className="shimmer-text">SHERDOR</span>
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-4 sm:mb-6">
          <motion.div
            custom={2}
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            <span
              className="text-xl sm:text-2xl md:text-3xl font-semibold text-white tracking-wider"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              HOTEL & SPA
            </span>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          custom={3}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-center gap-4 mb-6 sm:mb-8"
        >
          <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-gold/60" />
          <div className="w-2 h-2 rounded-full bg-gold shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
          <div className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-gold/60" />
        </motion.div>

        {/* Uzbek tagline */}
        <motion.p
          custom={4}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="text-base sm:text-lg md:text-xl text-slate-300 font-light tracking-wide max-w-2xl mx-auto mb-10 sm:mb-14 leading-relaxed"
        >
          Sho&apos;rchi markazidagi{' '}
          <span className="text-gold font-medium">5 yulduzli qulaylik</span>
          {' '}— Sizning hashamatli uying
        </motion.p>

        {/* USP Pills */}
        <motion.div
          custom={5}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap justify-center gap-3 mb-10 sm:mb-14"
        >
          {USPs.map((usp, i) => (
            <motion.div
              key={usp.text}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.15 + 1.2, type: 'spring', stiffness: 200 }}
              className="glass flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-gold/10 hover:border-gold/30 transition-all duration-300 group cursor-default"
            >
              <div className="w-7 h-7 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                <usp.icon className="w-3.5 h-3.5 text-gold" />
              </div>
              <div className="text-left">
                <p className="text-xs sm:text-sm text-white font-medium">{usp.text}</p>
                <p className="text-[10px] text-silk/70">{usp.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          custom={6}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
        >
          <motion.a
            href="#booking"
            className="btn-gold relative px-8 py-4 rounded-xl font-bold text-midnight text-base tracking-wide shadow-gold-sm overflow-hidden group"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <Star className="w-4 h-4 fill-midnight" />
              Xona band qilish
            </span>
          </motion.a>
          <motion.a
            href="#rooms"
            className="relative px-8 py-4 rounded-xl font-semibold text-white text-base tracking-wide glass border border-gold/20 hover:border-gold/50 hover:bg-gold/5 transition-all duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Xonalarni ko&apos;rish
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] text-silk/50 uppercase">Pastga</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-8 h-8 rounded-full glass border border-gold/20 flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4 text-gold" />
        </motion.div>
      </motion.div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  );
}
