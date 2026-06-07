'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Star, RefreshCw, Building2 } from 'lucide-react';
import RoomCard from './RoomCard';
import BookingModal from './BookingModal';
import { getRooms } from '@/lib/supabase';
import type { Room } from '@/lib/supabase';

// Fallback rooms for when Supabase is not configured
const FALLBACK_ROOMS: Room[] = [
  {
    id: '1',
    title: 'Standard Xona',
    price: 350000,
    availability: true,
    image_url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    description: 'Zamonaviy dizayndagi qulay xona. Barcha asosiy qulayliklar bilan jihozlangan.',
    capacity: 2,
    floor: 1,
    features: ['Wi-Fi', 'Konditsioner', 'TV', 'Minibar'],
    room_type: 'standard',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Deluxe Xona',
    price: 550000,
    availability: true,
    image_url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
    description: 'Kengaytirilgan Deluxe xona panoramik manzara bilan. Premium yotoq mavjud.',
    capacity: 2,
    floor: 3,
    features: ['Wi-Fi', 'Konditsioner', 'Smart TV', 'Minibar', 'Balkon', 'Shahar manzarasi'],
    room_type: 'deluxe',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Junior Suite',
    price: 850000,
    availability: true,
    image_url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    description: 'Alohida mehmонхона va yotoqxonasi bo\'lgan hashamatli suite.',
    capacity: 3,
    floor: 4,
    features: ['Wi-Fi', 'Konditsioner', 'Smart TV 55"', 'Minibar', 'Jacuzzi', 'Alohida yotoqxona'],
    room_type: 'suite',
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Presidential Suite',
    price: 1500000,
    availability: true,
    image_url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
    description: 'Eng yuqori darajadagi hashamat. Alohida kirish va panoramik manzara.',
    capacity: 4,
    floor: 5,
    features: ['Wi-Fi 1Gbps', 'Konditsioner', 'Smart TV 65"', 'To\'liq minibar', 'Jacuzzi + Hammom', 'Alohida kirish', 'Panoramik manzara'],
    room_type: 'presidential',
    created_at: new Date().toISOString(),
  },
];

export default function RoomsSection() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<string>('all');

  const fetchRooms = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await getRooms();
      if (data.length > 0) {
        setRooms(data);
      } else {
        // Use fallback if Supabase returns empty (likely not configured yet)
        setRooms(FALLBACK_ROOMS);
      }
    } catch {
      setRooms(FALLBACK_ROOMS);
      setError(false); // Don't show error, just use fallback
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const handleBook = (room: Room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const filters = [
    { value: 'all', label: 'Barchasi' },
    { value: 'standard', label: 'Standard' },
    { value: 'deluxe', label: 'Deluxe' },
    { value: 'suite', label: 'Suite' },
    { value: 'presidential', label: 'Presidential' },
  ];

  const filteredRooms = filter === 'all'
    ? rooms
    : rooms.filter((r) => r.room_type === filter);

  return (
    <section id="rooms" className="py-20 sm:py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight to-midnight-50" />
      <div className="absolute inset-0 geo-pattern opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold/20 mb-5">
            <Building2 className="w-3.5 h-3.5 text-gold" />
            <span className="text-xs tracking-widest text-silk uppercase font-medium">
              Xonalarimiz
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Hashamatli{' '}
            <span className="shimmer-text">Xonalar</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm sm:text-base">
            Har bir xona sizning qulayligingiz uchun mo&apos;ljallangan. Premium yotoq, panoramik manzara va keng ko&apos;lamli xizmatlar.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200 ${
                filter === f.value
                  ? 'bg-gold text-midnight border-gold shadow-gold-sm'
                  : 'glass border-gold/15 text-slate-400 hover:border-gold/30 hover:text-silk'
              }`}
            >
              {f.label}
            </button>
          ))}
          {!loading && (
            <button
              onClick={fetchRooms}
              className="glass border border-gold/15 hover:border-gold/30 text-slate-500 hover:text-silk p-2 rounded-full transition-all duration-200"
              title="Yangilash"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </motion.div>

        {/* Rooms Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-midnight-50 border border-gold/5 overflow-hidden animate-pulse"
              >
                <div className="h-52 bg-midnight-100" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-midnight-100 rounded w-3/4" />
                  <div className="h-3 bg-midnight-100 rounded w-full" />
                  <div className="h-3 bg-midnight-100 rounded w-2/3" />
                  <div className="h-10 bg-midnight-100 rounded-xl mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredRooms.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-gold/40" />
            </div>
            <p className="text-slate-400">Bu toifada xonalar mavjud emas</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {filteredRooms.map((room, index) => (
              <RoomCard
                key={room.id}
                room={room}
                index={index}
                onBook={handleBook}
                isBooked={false}
              />
            ))}
          </div>
        )}

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 grid grid-cols-3 gap-4 max-w-lg mx-auto"
        >
          {[
            { value: rooms.length || '20+', label: 'Xonalar' },
            { value: rooms.filter(r => r.availability).length || '15+', label: 'Bo\'sh xona' },
            { value: '5★', label: 'Darajamiz' },
          ].map((stat) => (
            <div key={stat.label} className="text-center glass rounded-xl p-4 border border-gold/10">
              <p
                className="text-2xl font-black text-gold mb-0.5"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                {stat.value}
              </p>
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        room={selectedRoom}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setTimeout(() => setSelectedRoom(null), 300);
        }}
      />
    </section>
  );
}
