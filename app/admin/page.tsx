"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowLeft, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || !password) {
      toast.error('Iltimos, email va parol kiriting.');
      return;
    }

    setLoading(true);

    // Try server-side env-based admin login first
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        setLoading(false);
        toast.success('Kirish muvaffaqiyatli amalga oshirildi!');
        router.push('/admin/dashboard');
        return;
      }
    } catch (err) {
      // ignore and fallback to Supabase
    }

    if (!supabase) {
      setLoading(false);
      toast.error('Supabase sozlanmagan. Iltimos, env o\'zgaruvchilarini qo\'shing.');
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      toast.error(error.message || 'Kirishda xatolik yuz berdi');
      return;
    }

    toast.success('Kirish muvaffaqiyatli amalga oshirildi!');
    router.push('/admin/dashboard');
  };

  return (
    <div className="min-h-screen bg-midnight text-slate-200 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto glass border border-gold/15 rounded-[32px] p-8 sm:p-10 shadow-glass">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-gold text-sm mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Bosh sahifaga qaytish
          </Link>
          <div className="flex items-center justify-center w-16 h-16 rounded-3xl bg-gold/10 mx-auto mb-4">
            <ShieldCheck className="w-7 h-7 text-gold" />
          </div>
          <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Cinzel, serif' }}>
            Admin Kirish
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            Supabase orqali admin panelingizga kirish.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-[0.3em] text-silk/70 mb-2">
              Loginni kiriting
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@domain.uz"
                className="input-gold w-full pl-10 pr-4 py-3 rounded-2xl text-white bg-midnight-50 border border-gold/15 focus:border-gold/40"
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-400">Iltimos, admin email manzilingizni kiriting.</p>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.3em] text-silk/70 mb-2">Parol</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                className="input-gold w-full pl-10 pr-4 py-3 rounded-2xl text-white bg-midnight-50 border border-gold/15 focus:border-gold/40"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-gold w-full py-3 rounded-2xl font-semibold text-midnight text-base"
          >
            {loading ? 'Kirish...' : 'Admin sifatida kirish'}
          </button>
        </form>
      </div>
    </div>
  );
}
