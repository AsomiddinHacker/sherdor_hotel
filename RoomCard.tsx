'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  Users,
  Layers,
  Star,
  Wifi,
  Zap,
  Wind,
  Tv,
  Coffee,
  Check,
  Lock,
} from 'lucide-react';
import type { Room } from '@/lib/supabase';

const featureIcons: Record<string, ReactNode> = {
  'Wi-Fi': <Wifi className="w-3 h-3" />,
  'Wi-Fi 1Gbps': <Wifi className="w-3 h-3" />,
  'Konditsioner': <Wind className="w-3 h-3" />,
  'TV': <Tv className="w-3 h-3" />,
  'Smart TV': <Tv className="w-3 h-3" />,
  'Smart TV 55"': <Tv className="w-3 h-3" />,
  'Smart TV 65"': <Tv className="w-3 h-3" />,
  'Minibar': <Coffee className="w-3 h-3" />,
  'default': <Check className="w-3 h-3" />,
};

const typeLabels: Record<string, { label: string; color: string }> = {
  standard: { label: 'Standard', color: 'text-slate-300 border-slate-600' },
  deluxe: { label: 'Deluxe', color: 'text-blue-300 border-blue-700' },
  suite: { label: 'Suite', color: 'text-gold border-gold/50' },
  presidential: { label: 'Presidential', color: 'text-gold border-gold/70' },
};

interface RoomCardProps {
  room: Room;
  index: number;
  onBook: (room: Room) => void;
  isBooked?: boolean;
}

export default function RoomCard({ room, index, onBook, isBooked = false }: RoomCardProps) {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const typeConfig = typeLabels[room.room_type] || typeLabels.standard;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('uz-UZ').format(price);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className={`room-card relative rounded-2xl overflow-hidden bg-midnight-50 border transition-all duration-500 ${
          isBooked
            ? 'border-slate-700/50 opacity-80'
            : 'border-gold/10 hover:border-gold/30'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Glow effect on hover */}
        <AnimatePresence>
          {isHovered && !isBooked && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none z-0"
              style={{
                background: 'radial-gradient(ellipse at 50% 0%, rgba(250,204,21,0.08) 0%, transparent 70%)',
              }}
            />
          )}
        </AnimatePresence>

        {/* Image Container */}
        <div className="relative h-52 sm:h-56 overflow-hidden">
          {!imageError ? (
            <Image
              src={room.image_url || '/placeholder-room.jpg'}
              alt={room.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              style={{
                transform: isHovered ? 'scale(1.06)' : 'scale(1)',
                transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-midnight-100 to-midnight-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-2">
                  <Star className="w-8 h-8 text-gold/50" />
                </div>
                <span className="text-silk/50 text-sm">Rasm mavjud emas</span>
              </div>
            </div>
          )}

          {/* Image overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-50/80 via-transparent to-transparent" />

          {/* Room type badge */}
          <div className="absolute top-3 left-3 z-10">
            <span
              className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border backdrop-blur-sm bg-midnight/60 ${typeConfig.color}`}
            >
              {typeConfig.label}
            </span>
          </div>

          {/* Availability badge */}
          <div className="absolute top-3 right-3 z-10">
            {isBooked ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-900/80 backdrop-blur-sm border border-red-700/50"
              >
                <Lock className="w-3 h-3 text-red-400" />
                <span className="text-[10px] font-bold text-red-300 tracking-wide">Band</span>
              </motion.div>
            ) : room.availability ? (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900/60 backdrop-blur-sm border border-emerald-700/40">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-semibold text-emerald-400 tracking-wide">Bo'sh</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-900/60 backdrop-blur-sm border border-red-700/40">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                <span className="text-[10px] font-semibold text-red-400 tracking-wide">Band</span>
              </div>
            )}
          </div>

          {/* Floor indicator */}
          <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 text-[10px] text-silk/60">
            <Layers className="w-3 h-3" />
            <span>{room.floor}-qavat</span>
          </div>
        </div>

        {/* Card Content */}
        <div className="relative z-10 p-5">
          {/* Title row */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3
              className="font-bold text-base sm:text-lg text-white leading-tight"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              {room.title}
            </h3>
            <div className="flex items-center gap-1 flex-shrink-0">
              <Users className="w-3.5 h-3.5 text-silk/60" />
              <span className="text-xs text-silk/60">{room.capacity}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4 line-clamp-2">
            {room.description}
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {room.features?.slice(0, 4).map((feature) => (
              <span
                key={feature}
                className="flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-medium bg-midnight/60 border border-gold/10 text-silk/70"
              >
                <span className="text-gold/60">
                  {featureIcons[feature] || featureIcons.default}
                </span>
                {feature}
              </span>
            ))}
            {room.features?.length > 4 && (
              <span className="px-2 py-1 rounded-md text-[10px] font-medium bg-midnight/60 border border-gold/10 text-silk/50">
                +{room.features.length - 4} ko'proq
              </span>
            )}
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent mb-4" />

          {/* Price & CTA */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-black text-gold" style={{ fontFamily: 'Cinzel, serif' }}>
                  {formatPrice(room.price)}
                </span>
                <span className="text-[10px] text-silk/50 font-medium">UZS</span>
              </div>
              <p className="text-[10px] text-silk/40 mt-0.5">kecha uchun</p>
            </div>

            <motion.button
              onClick={() => !isBooked && room.availability && onBook(room)}
              disabled={isBooked || !room.availability}
              className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 overflow-hidden ${
                isBooked || !room.availability
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  : 'btn-gold text-midnight shadow-gold-sm'
              }`}
              whileHover={!isBooked && room.availability ? { scale: 1.04 } : {}}
              whileTap={!isBooked && room.availability ? { scale: 0.96 } : {}}
            >
              {isBooked || !room.availability ? (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Band</span>
                </>
              ) : (
                <>
                  <Star className="w-3.5 h-3.5 fill-midnight" />
                  <span>Band qilish</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Presidential special effect */}
        {room.room_type === 'presidential' && (
          <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden">
            <div
              className="absolute -inset-px rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(250,204,21,0.3), transparent, rgba(250,204,21,0.1), transparent)',
              }}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}
