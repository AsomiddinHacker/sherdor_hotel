"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { supabase } from "@/lib/supabase";

type Booking = {
  id: string;
  room_id: string | null;
  room_title?: string | null;
  guest_name: string;
  phone_number: string;
  check_in: string;
  check_out: string;
  guests_count: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  created_at?: string;
};

export default function AdminDashboard() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    // clear admin-auth cookie by calling server signout route (optional)
    router.push('/admin');
  };

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/bookings');
      if (!res.ok) {
        toast.error('Admin auth required.');
        router.push('/admin');
        return;
      }
      const data = await res.json();
      setBookings(data || []);
    } catch (err) {
      toast.error('Xatolik yuz berdi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateBookingStatus = async (id: string, status: Booking['status']) => {
    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });

      if (!res.ok) {
        const e = await res.json();
        toast.error(e?.error || 'Yangilashda xatolik');
        return;
      }

      toast.success('Holat yangilandi');
      fetchBookings();
    } catch (err) {
      toast.error('Yangilashda xatolik');
    }
  };

  return (
    <div className="min-h-screen bg-midnight text-slate-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto p-6 glass rounded-2xl border border-gold/15">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Admin Dashboard</h2>
          <div className="flex gap-3">
            <Link href="/" className="btn-gold py-2 px-4 rounded">Saytga qaytish</Link>
            <button onClick={handleSignOut} className="btn-gold py-2 px-4 rounded bg-red-500">Chiqish</button>
          </div>
        </div>

        <section className="mb-8">
          <h3 className="text-lg font-semibold mb-3">So'ngi rezervatsiyalar</h3>
          {loading ? (
            <p>Yuklanmoqda...</p>
          ) : bookings.length === 0 ? (
            <p>Hech qanday rezervatsiya topilmadi.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-sm text-slate-400">
                    <th className="p-3">Mehmon</th>
                    <th className="p-3">Telefon</th>
                    <th className="p-3">Xona</th>
                    <th className="p-3">Kelish - Ketish</th>
                    <th className="p-3">Mehmonlar</th>
                    <th className="p-3">Holat</th>
                    <th className="p-3">Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} className="border-t border-gold/8">
                      <td className="p-3 text-sm">{b.guest_name}</td>
                      <td className="p-3 text-sm">{b.phone_number}</td>
                      <td className="p-3 text-sm">{b.room_title ?? b.room_id ?? '—'}</td>
                      <td className="p-3 text-sm">{b.check_in} — {b.check_out}</td>
                      <td className="p-3 text-sm">{b.guests_count}</td>
                      <td className="p-3 text-sm">
                        <span className={`px-2 py-1 rounded text-xs ${b.status === 'pending' ? 'bg-yellow-600 text-midnight' : b.status === 'confirmed' ? 'bg-green-600' : 'bg-red-600'}`}>{b.status}</span>
                      </td>
                      <td className="p-3 text-sm">
                        {b.status !== 'confirmed' && (
                          <button onClick={() => updateBookingStatus(b.id, 'confirmed')} className="mr-2 btn-gold px-3 py-1 rounded text-sm">Tasdiqlash</button>
                        )}
                        {b.status !== 'cancelled' && (
                          <button onClick={() => updateBookingStatus(b.id, 'cancelled')} className="btn-gold px-3 py-1 rounded text-sm bg-red-500">Bekor qilish</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-3">Xonalar (Rooms)</h3>
          <RoomsManager onChange={() => fetchBookings()} />
        </section>

      </div>
    </div>
  );
}

function RoomsManager({ onChange }: { onChange?: () => void }) {
  const [rooms, setRooms] = useState<any[]>([]);
  const [loadingRooms, setLoadingRooms] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [form, setForm] = useState({ title: '', price: 0, capacity: 2, floor: 1, room_type: 'standard', image_url: '', description: '', availability: true });
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchRooms = async () => {
    setLoadingRooms(true);
    try {
      const res = await fetch('/api/admin/rooms');
      if (!res.ok) return;
      const data = await res.json();
      setRooms(data || []);
    } catch (err) {
      // ignore
    } finally {
      setLoadingRooms(false);
    }
  };

  useEffect(() => { fetchRooms(); }, []);

  const cropImageFile = async (file: File, aspectRatio = 16 / 9, maxWidth = 1200) => {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new window.Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = dataUrl;
    });

    const srcWidth = image.width;
    const srcHeight = image.height;
    const srcAspect = srcWidth / srcHeight;
    let sx = 0;
    let sy = 0;
    let sWidth = srcWidth;
    let sHeight = srcHeight;

    if (srcAspect > aspectRatio) {
      sWidth = Math.round(srcHeight * aspectRatio);
      sx = Math.round((srcWidth - sWidth) / 2);
    } else {
      sHeight = Math.round(srcWidth / aspectRatio);
      sy = Math.round((srcHeight - sHeight) / 2);
    }

    const targetWidth = Math.min(maxWidth, sWidth);
    const targetHeight = Math.round(targetWidth / aspectRatio);

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas context unavailable');

    ctx.drawImage(image, sx, sy, sWidth, sHeight, 0, 0, targetWidth, targetHeight);

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob((result) => resolve(result), 'image/jpeg', 0.85);
    });
    if (!blob) throw new Error('Image resize failed');

    return new File([blob], file.name.replace(/\.(?=[^.]+$)/, '-cropped.'), { type: 'image/jpeg' });
  };

  const uploadRoomImage = async (file: File) => {
    setUploadingImage(true);
    try {
      const croppedFile = await cropImageFile(file);
      const formData = new FormData();
      formData.append('file', croppedFile);

      const res = await fetch('/api/admin/rooms/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData?.error || 'Upload failed');
      }

      const data = await res.json();
      setForm((prev) => ({ ...prev, image_url: data.image_url || '' }));
      toast.success('Rasm muvaffaqiyatli yuklandi');
    } catch (error) {
      toast.error((error as Error).message || 'Upload failed');
    } finally {
      setUploadingImage(false);
    }
  };

  const submitRoom = async (e?: any) => {
    if (e) e.preventDefault();
    try {
      const method = editingId ? 'PATCH' : 'POST';
      const body = editingId ? { id: editingId, ...form } : form;
      const res = await fetch('/api/admin/rooms', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!res.ok) {
        const err = await res.json();
        alert(err?.error || 'Error');
        return;
      }
      setForm({ title: '', price: 0, capacity: 2, floor: 1, room_type: 'standard', image_url: '', description: '', availability: true });
      setEditingId(null);
      fetchRooms();
      if (onChange) onChange();
    } catch (err) {
      alert('Request failed');
    }
  };

  const toggleAvailability = async (r: any) => {
    try {
      const res = await fetch('/api/admin/rooms', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: r.id, availability: !r.availability }) });
      if (!res.ok) { const e = await res.json(); alert(e?.error || 'Failed'); return; }
      fetchRooms();
      if (onChange) onChange();
    } catch (err) {
      alert('Failed');
    }
  };

  const editRoom = (r: any) => {
    setEditingId(r.id);
    setForm({
      title: r.title,
      price: r.price,
      capacity: r.capacity,
      floor: r.floor ?? 1,
      room_type: r.room_type,
      image_url: r.image_url || '',
      description: r.description || '',
      availability: r.availability ?? true,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteRoom = async (id: string) => {
    if (!confirm('Haqiqatan ham xonani o\'chirmoqchimisiz?')) return;
    const res = await fetch('/api/admin/rooms', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    if (!res.ok) { alert('Delete failed'); return; }
    fetchRooms();
    if (onChange) onChange();
  };

  return (
    <div className="mt-4">
      <form onSubmit={submitRoom} className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Xona nomi (masalan: Deluxe Xona)" className="input-gold p-2" />
        <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} placeholder="Narx (so'm / kecha)" className="input-gold p-2" />
        <select value={form.room_type} onChange={(e) => setForm({ ...form, room_type: e.target.value })} className="input-gold p-2">
          <option value="standard">standard</option>
          <option value="deluxe">deluxe</option>
          <option value="suite">suite</option>
          <option value="presidential">presidential</option>
        </select>
        <input value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })} placeholder="Sig'im (necha kishi)" className="input-gold p-2" />
        <input type="number" min={1} value={form.floor} onChange={(e) => setForm({ ...form, floor: Number(e.target.value) })} placeholder="Qavat" className="input-gold p-2" />
        <input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="Rasm URL manzili" className="input-gold p-2 col-span-2" />
        <div className="col-span-3">
          <label className="block text-sm text-slate-300 mb-2">Xona rasmini kompyuterdan yuklash</label>
          <input
            type="file"
            accept="image/*"
            disabled={uploadingImage}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadRoomImage(file);
            }}
            className="input-gold p-2 w-full"
          />
          {uploadingImage && <p className="text-sm text-slate-400 mt-2">Rasm yuklanmoqda...</p>}
        </div>
        {form.image_url && (
          <div className="col-span-3">
            <p className="text-sm text-slate-300 mb-2">Tanlangan rasm:</p>
            <div className="rounded-xl overflow-hidden border border-gold/10 bg-slate-950">
              <img src={form.image_url} alt="Room preview" className="h-40 w-full object-cover" />
            </div>
          </div>
        )}
        <select value={String(form.availability)} onChange={(e) => setForm({ ...form, availability: e.target.value === 'true' })} className="input-gold p-2">
          <option value="true">Available (band emas)</option>
          <option value="false">Unavailable (band)</option>
        </select>
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Tavsif (xona haqida qisqa ma'lumot)" className="input-gold p-2 col-span-3" />
        <div className="col-span-3 flex gap-2">
          <button type="submit" className="btn-gold px-4 py-2" disabled={uploadingImage}>{editingId ? 'Saqlash (Update)' : 'Qo\'shish (Create)'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ title: '', price: 0, capacity: 2, floor: 1, room_type: 'standard', image_url: '', description: '', availability: true }); }} className="btn-gold px-4 py-2 bg-gray-600">Bekor</button>}
        </div>
      </form>

      {loadingRooms ? <p>Yuklanmoqda...</p> : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
                <tr className="text-sm text-slate-400">
                <th className="p-2">Title</th>
                <th className="p-2">Price</th>
                <th className="p-2">Type</th>
                <th className="p-2">Capacity</th>
                <th className="p-2">Qavat</th>
                <th className="p-2">Availability</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((r) => (
                <tr key={r.id} className="border-t border-gold/8">
                    <td className="p-2">{r.title}</td>
                    <td className="p-2">{r.price}</td>
                    <td className="p-2">{r.room_type}</td>
                    <td className="p-2">{r.capacity}</td>
                    <td className="p-2">{r.floor ?? '—'}</td>
                    <td className="p-2">{r.availability ? 'Available' : 'Unavailable'}</td>
                    <td className="p-2">
                      <button onClick={() => editRoom(r)} className="mr-2 btn-gold px-3 py-1">Tahrirlash</button>
                      <button onClick={() => toggleAvailability(r)} className="mr-2 btn-gold px-3 py-1">Toggle Avail</button>
                      <button onClick={() => deleteRoom(r.id)} className="btn-gold px-3 py-1 bg-red-500">O'chirish</button>
                    </td>
                  </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
 
