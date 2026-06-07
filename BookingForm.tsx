'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { User, Phone, Calendar, Users, Send, Star, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { createBooking } from '@/lib/supabase';

const today = new Date().toISOString().split('T')[0];
const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

export default function BookingForm() {
  const [form, setForm] = useState({
    guestName: '',
    phoneNumber: '',
    checkIn: today,
    checkOut: tomorrow,
    guestsCount: '1',
    notes: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.guestName.trim() || !form.phoneNumber.trim()) {
      toast.error('Iltimos, barcha majburiy maydonlarni to\'ldiring');
      return;
    }
    if (!form.checkIn || !form.checkOut || form.checkOut <= form.checkIn) {
      toast.error('Ketish sanasi kelish sanasidan keyin bo\'lishi kerak');
      return;
    }

    setIsLoading(true);
    try {
      const result = await createBooking({
        room_id: null,
        guest_name: form.guestName.trim(),
        phone_number: form.phoneNumber.trim(),
        check_in: form.checkIn,
        check_out: form.checkOut,
        guests_count: parseInt(form.guestsCount, 10),
      });

      if (!result.success) {
        toast.error(result.error || 'Xatolik yuz berdi. Iltimos, qayta urinib ko\'ring.');
        return;
      }

      toast.success('So\'rovingiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.', {
        duration: 5000,
        icon: '🌟',
      });
      setForm({
        guestName: '',
        phoneNumber: '',
        checkIn: today,
        checkOut: tomorrow,
        guestsCount: '1',
        notes: '',
      });
    } catch (error) {
      toast.error('Xato yuz berdi. Iltimos, telefon orqali bog\'laning.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="booking" className="py-20 sm:py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-midnight-50 to-midnight" />
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: 'radial-gradient(circle, #FACC15 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold/20 mb-4">
            <Star className="w-3.5 h-3.5 text-gold fill-gold" />
            <span className="text-xs tracking-widest text-silk uppercase font-medium">
              Online Band Qilish
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Xona{' '}
            <span className="shimmer-text">Band Qilish</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-md mx-auto">
            Ariza qoldiring — 30 daqiqa ichida siz bilan bog&apos;lanamiz
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="glass rounded-2xl border border-gold/15 p-6 sm:p-8 relative overflow-hidden"
        >
          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-20 h-20 opacity-20 pointer-events-none">
            <div className="w-full h-full border-t-2 border-l-2 border-gold rounded-tl-2xl" />
          </div>
          <div className="absolute bottom-0 right-0 w-20 h-20 opacity-20 pointer-events-none">
            <div className="w-full h-full border-b-2 border-r-2 border-gold rounded-br-2xl" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-silk/70 tracking-widest mb-2 uppercase">
                  To&apos;liq ism *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                  <input
                    type="text"
                    required
                    placeholder="Ism Familiya"
                    value={form.guestName}
                    onChange={(e) => setForm({ ...form, guestName: e.target.value })}
                    className="input-gold w-full pl-10 pr-4 py-3 rounded-xl bg-midnight/60 border border-gold/15 text-white text-sm placeholder-slate-600 focus:border-gold/50 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-silk/70 tracking-widest mb-2 uppercase">
                  Telefon raqam *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                  <input
                    type="tel"
                    required
                    placeholder="+998 90 123 45 67"
                    value={form.phoneNumber}
                    onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                    className="input-gold w-full pl-10 pr-4 py-3 rounded-xl bg-midnight/60 border border-gold/15 text-white text-sm placeholder-slate-600 focus:border-gold/50 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Check-in */}
              <div>
                <label className="block text-xs font-semibold text-silk/70 tracking-widest mb-2 uppercase">
                  Kelish sanasi *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                  <input
                    type="date"
                    required
                    min={today}
                    value={form.checkIn}
                    onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                    className="input-gold w-full pl-10 pr-4 py-3 rounded-xl bg-midnight/60 border border-gold/15 text-white text-sm focus:border-gold/50 transition-all duration-200"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
              </div>

              {/* Check-out */}
              <div>
                <label className="block text-xs font-semibold text-silk/70 tracking-widest mb-2 uppercase">
                  Ketish sanasi *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                  <input
                    type="date"
                    required
                    min={form.checkIn || tomorrow}
                    value={form.checkOut}
                    onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                    className="input-gold w-full pl-10 pr-4 py-3 rounded-xl bg-midnight/60 border border-gold/15 text-white text-sm focus:border-gold/50 transition-all duration-200"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className="block text-xs font-semibold text-silk/70 tracking-widest mb-2 uppercase">
                Mehmonlar soni
              </label>
              <div className="relative">
                <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                <select
                  value={form.guestsCount}
                  onChange={(e) => setForm({ ...form, guestsCount: e.target.value })}
                  className="input-gold w-full pl-10 pr-4 py-3 rounded-xl bg-midnight/60 border border-gold/15 text-white text-sm focus:border-gold/50 transition-all duration-200 appearance-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n} className="bg-midnight">
                      {n} mehmon
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-semibold text-silk/70 tracking-widest mb-2 uppercase">
                Qo&apos;shimcha xohishlar
              </label>
              <textarea
                placeholder="Xona turi, maxsus xohishlar..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className="input-gold w-full px-4 py-3 rounded-xl bg-midnight/60 border border-gold/15 text-white text-sm placeholder-slate-600 focus:border-gold/50 transition-all duration-200 resize-none"
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              className="btn-gold w-full py-4 rounded-xl font-bold text-midnight text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-gold-sm"
              whileHover={!isLoading ? { scale: 1.02 } : {}}
              whileTap={!isLoading ? { scale: 0.98 } : {}}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Yuborilmoqda...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Ariza Yuborish</span>
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
