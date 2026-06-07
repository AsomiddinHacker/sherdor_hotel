'use client';

import { useState, useEffect, useCallback, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Users, Calendar, ChevronRight, Star, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { createBooking, checkRoomAvailability } from '@/lib/supabase';
import type { Room } from '@/lib/supabase';

interface BookingModalProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  guestName: string;
  phoneNumber: string;
  guestsCount: number;
  checkIn: string;
  checkOut: string;
}

const today = new Date().toISOString().split('T')[0];
const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

export default function BookingModal({ room, isOpen, onClose }: BookingModalProps) {
  const [form, setForm] = useState<FormData>({
    guestName: '',
    phoneNumber: '',
    guestsCount: 1,
    checkIn: today,
    checkOut: tomorrow,
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [availability, setAvailability] = useState<'checking' | 'available' | 'unavailable' | null>(null);
  const [success, setSuccess] = useState(false);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Check availability when dates change
  const checkAvail = useCallback(async () => {
    if (!room || !form.checkIn || !form.checkOut) return;
    if (form.checkOut <= form.checkIn) return;

    setAvailability('checking');
    try {
      const isAvailable = await checkRoomAvailability(room.id, form.checkIn, form.checkOut);
      setAvailability(isAvailable ? 'available' : 'unavailable');
    } catch {
      setAvailability(null);
    }
  }, [room, form.checkIn, form.checkOut]);

  useEffect(() => {
    const timer = setTimeout(checkAvail, 600);
    return () => clearTimeout(timer);
  }, [checkAvail]);

  // Reset when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setForm({ guestName: '', phoneNumber: '', guestsCount: 1, checkIn: today, checkOut: tomorrow });
        setErrors({});
        setSuccess(false);
        setAvailability(null);
      }, 300);
    }
  }, [isOpen]);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.guestName.trim() || form.guestName.length < 3) {
      newErrors.guestName = 'Ism kamida 3 ta harf' as any;
    }
    if (!form.phoneNumber.trim() || !/^[\d\s\+\-\(\)]{7,15}$/.test(form.phoneNumber)) {
      newErrors.phoneNumber = 'Telefon raqamni to\'g\'ri kiriting' as any;
    }
    if (!form.checkIn) {
      newErrors.checkIn = 'Kelish sanasini tanlang' as any;
    }
    if (!form.checkOut || form.checkOut <= form.checkIn) {
      newErrors.checkOut = 'Ketish sanasi kelish sanasidan keyin bo\'lishi kerak' as any;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!room || !validate()) return;

    if (availability === 'unavailable') {
      toast.error('Bu xona tanlangan sanalar uchun band', { icon: '🚫' });
      return;
    }

    setIsLoading(true);
    try {
      const result = await createBooking({
        room_id: room.id,
        guest_name: form.guestName.trim(),
        phone_number: form.phoneNumber.trim(),
        check_in: form.checkIn,
        check_out: form.checkOut,
        guests_count: form.guestsCount,
      });

      if (result.success) {
        setSuccess(true);
        toast.success('Buyurtma muvaffaqiyatli qabul qilindi! Tez orada siz bilan bog\'lanamiz.', {
          duration: 6000,
          icon: '🌟',
        });
      } else {
        toast.error(result.error || 'Xato yuz berdi. Qayta urinib ko\'ring.', { icon: '❌' });
      }
    } catch (err) {
      toast.error('Tarmoq xatosi. Internet aloqangizni tekshiring.', { icon: '📡' });
    } finally {
      setIsLoading(false);
    }
  };

  const calculateNights = () => {
    if (!form.checkIn || !form.checkOut) return 0;
    const diff = new Date(form.checkOut).getTime() - new Date(form.checkIn).getTime();
    return Math.max(0, Math.floor(diff / 86400000));
  };

  const nights = calculateNights();
  const totalPrice = room ? room.price * nights : 0;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('uz-UZ').format(price);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-midnight/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="relative w-full sm:max-w-lg max-h-[95vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-midnight-50 border border-gold/15 shadow-[0_0_80px_rgba(0,0,0,0.8),0_0_40px_rgba(250,204,21,0.05)]"
          >
            {/* Gold top line */}
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

            {/* Success State */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-midnight-50/98 rounded-2xl p-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6"
                  >
                    <CheckCircle className="w-10 h-10 text-emerald-400" />
                  </motion.div>
                  <h3
                    className="text-2xl font-bold text-white mb-3"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    Buyurtma qabul qilindi!
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-2">
                    <span className="text-gold font-medium">{form.guestName}</span>, buyurtmangiz muvaffaqiyatli ro&apos;yxatga olindi.
                  </p>
                  <p className="text-slate-500 text-xs mb-8">
                    Tez orada{' '}
                    <span className="text-silk">{form.phoneNumber}</span>{' '}
                    raqamiga qo&apos;ng&apos;iroq qilamiz
                  </p>

                  <div className="glass rounded-xl p-4 w-full mb-8 text-left space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Xona:</span>
                      <span className="text-white font-medium">{room?.title}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Kelish:</span>
                      <span className="text-white">{form.checkIn}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Ketish:</span>
                      <span className="text-white">{form.checkOut}</span>
                    </div>
                    <div className="h-px bg-gold/10 my-1" />
                    <div className="flex justify-between text-sm font-bold">
                      <span className="text-silk">Jami:</span>
                      <span className="text-gold">{formatPrice(totalPrice)} UZS</span>
                    </div>
                  </div>

                  <motion.button
                    onClick={onClose}
                    className="btn-gold px-8 py-3 rounded-xl font-bold text-midnight w-full"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Yopish
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Header */}
            <div className="flex items-start justify-between p-6 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Star className="w-4 h-4 text-gold fill-gold" />
                  <span className="text-xs text-silk/60 tracking-widest uppercase font-medium">
                    Xona band qilish
                  </span>
                </div>
                <h2
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  {room?.title || 'Xona'}
                </h2>
                {room && (
                  <p className="text-gold text-sm font-semibold mt-0.5">
                    {formatPrice(room.price)} UZS{' '}
                    <span className="text-silk/50 font-normal text-xs">/ kecha</span>
                  </p>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl glass border border-gold/10 hover:border-gold/30 transition-colors"
                aria-label="Yopish"
              >
                <X className="w-4 h-4 text-silk" />
              </button>
            </div>

            <div className="h-px mx-6 bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Guest Name */}
              <div>
                <label className="block text-xs font-semibold text-silk/70 tracking-wide mb-1.5 uppercase">
                  To&apos;liq ism
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                  <input
                    type="text"
                    placeholder="Ism Familiya"
                    value={form.guestName}
                    onChange={(e) => {
                      setForm({ ...form, guestName: e.target.value });
                      if (errors.guestName) setErrors({ ...errors, guestName: undefined });
                    }}
                    className={`input-gold w-full pl-10 pr-4 py-3 rounded-xl bg-midnight/60 border text-white text-sm placeholder-slate-600 transition-all duration-200 ${
                      errors.guestName
                        ? 'border-red-500/50 focus:border-red-500'
                        : 'border-gold/15 focus:border-gold/50'
                    }`}
                  />
                </div>
                {errors.guestName && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-xs mt-1 flex items-center gap-1"
                  >
                    <AlertCircle className="w-3 h-3" />
                    {errors.guestName as string}
                  </motion.p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-silk/70 tracking-wide mb-1.5 uppercase">
                  Telefon raqam
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                  <input
                    type="tel"
                    placeholder="+998 90 123 45 67"
                    value={form.phoneNumber}
                    onChange={(e) => {
                      setForm({ ...form, phoneNumber: e.target.value });
                      if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: undefined });
                    }}
                    className={`input-gold w-full pl-10 pr-4 py-3 rounded-xl bg-midnight/60 border text-white text-sm placeholder-slate-600 transition-all duration-200 ${
                      errors.phoneNumber
                        ? 'border-red-500/50'
                        : 'border-gold/15 focus:border-gold/50'
                    }`}
                  />
                </div>
                {errors.phoneNumber && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-xs mt-1 flex items-center gap-1"
                  >
                    <AlertCircle className="w-3 h-3" />
                    {errors.phoneNumber as string}
                  </motion.p>
                )}
              </div>

              {/* Date Range */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-silk/70 tracking-wide mb-1.5 uppercase">
                    Kelish
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gold/40" />
                    <input
                      type="date"
                      min={today}
                      value={form.checkIn}
                      onChange={(e) => {
                        const newCheckIn = e.target.value;
                        setForm({
                          ...form,
                          checkIn: newCheckIn,
                          checkOut: newCheckIn >= form.checkOut
                            ? new Date(new Date(newCheckIn).getTime() + 86400000).toISOString().split('T')[0]
                            : form.checkOut,
                        });
                      }}
                      className={`input-gold w-full pl-9 pr-2 py-3 rounded-xl bg-midnight/60 border text-white text-xs transition-all duration-200 ${
                        errors.checkIn ? 'border-red-500/50' : 'border-gold/15 focus:border-gold/50'
                      }`}
                      style={{ colorScheme: 'dark' }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-silk/70 tracking-wide mb-1.5 uppercase">
                    Ketish
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gold/40" />
                    <input
                      type="date"
                      min={form.checkIn || tomorrow}
                      value={form.checkOut}
                      onChange={(e) => {
                        setForm({ ...form, checkOut: e.target.value });
                        if (errors.checkOut) setErrors({ ...errors, checkOut: undefined });
                      }}
                      className={`input-gold w-full pl-9 pr-2 py-3 rounded-xl bg-midnight/60 border text-white text-xs transition-all duration-200 ${
                        errors.checkOut ? 'border-red-500/50' : 'border-gold/15 focus:border-gold/50'
                      }`}
                      style={{ colorScheme: 'dark' }}
                    />
                  </div>
                </div>
              </div>

              {/* Guests Count */}
              <div>
                <label className="block text-xs font-semibold text-silk/70 tracking-wide mb-1.5 uppercase">
                  Mehmonlar soni
                </label>
                <div className="flex items-center gap-3">
                  {[1, 2, 3, 4].map((n) => (
                    <motion.button
                      key={n}
                      type="button"
                      onClick={() => setForm({ ...form, guestsCount: n })}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                        form.guestsCount === n
                          ? 'bg-gold/15 border-gold/50 text-gold'
                          : 'bg-midnight/60 border-gold/10 text-slate-400 hover:border-gold/25 hover:text-silk'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <span className="flex items-center justify-center gap-1">
                        <Users className="w-3 h-3" />
                        {n}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Availability Status */}
              <AnimatePresence>
                {availability && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`flex items-center gap-2.5 p-3 rounded-xl border text-sm ${
                        availability === 'checking'
                          ? 'bg-midnight/40 border-gold/10 text-slate-400'
                          : availability === 'available'
                          ? 'bg-emerald-900/20 border-emerald-700/30 text-emerald-400'
                          : 'bg-red-900/20 border-red-700/30 text-red-400'
                      }`}
                    >
                      {availability === 'checking' ? (
                        <Loader2 className="w-4 h-4 animate-spin flex-shrink-0" />
                      ) : availability === 'available' ? (
                        <CheckCircle className="w-4 h-4 flex-shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      )}
                      <span className="text-xs font-medium">
                        {availability === 'checking'
                          ? 'Mavjudlik tekshirilmoqda...'
                          : availability === 'available'
                          ? '✓ Tanlangan sanalar uchun xona bo\'sh'
                          : '✗ Bu xona tanlangan sanalar uchun band qilingan'}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Price Summary */}
              {nights > 0 && room && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass rounded-xl p-4 border border-gold/10"
                >
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-400">
                      {formatPrice(room.price)} UZS × {nights} kecha
                    </span>
                    <span className="text-slate-300">{formatPrice(room.price * nights)} UZS</span>
                  </div>
                  <div className="h-px bg-gold/10 mb-2" />
                  <div className="flex justify-between font-bold">
                    <span className="text-silk">Jami to&apos;lov</span>
                    <span className="text-gold text-base">{formatPrice(totalPrice)} UZS</span>
                  </div>
                </motion.div>
              )}

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={isLoading || availability === 'unavailable'}
                className={`w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                  isLoading || availability === 'unavailable'
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                    : 'btn-gold text-midnight shadow-gold-sm'
                }`}
                whileHover={!isLoading && availability !== 'unavailable' ? { scale: 1.02 } : {}}
                whileTap={!isLoading && availability !== 'unavailable' ? { scale: 0.98 } : {}}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Band qilinmoqda...</span>
                  </>
                ) : (
                  <>
                    <Star className="w-4 h-4 fill-midnight" />
                    <span>Xonani band qilish</span>
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>

              <p className="text-center text-xs text-slate-600">
                Buyurtmani tasdiqlash uchun siz bilan bog&apos;lanamiz
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
