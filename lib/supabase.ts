import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export interface Room {
  id: string;
  title: string;
  price: number;
  availability: boolean;
  image_url: string;
  description: string;
  capacity: number;
  floor: number;
  features: string[];
  room_type: 'standard' | 'deluxe' | 'suite' | 'presidential';
  created_at: string;
}

export interface Booking {
  id?: string;
  room_id: string | null;
  guest_name: string;
  phone_number: string;
  check_in: string;
  check_out: string;
  guests_count: number;
  status?: 'pending' | 'confirmed' | 'cancelled';
  created_at?: string;
}

export async function getRooms(): Promise<Room[]> {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from('rooms')
    .select('*')
    .order('price', { ascending: true });

  if (error) {
    console.error('Error fetching rooms:', error);
    return [];
  }
  return data || [];
}

export async function checkRoomAvailability(
  roomId: string,
  checkIn: string,
  checkOut: string
): Promise<boolean> {  if (!supabase) {
    return true;
  }
  const { data, error } = await supabase
    .from('bookings')
    .select('id')
    .eq('room_id', roomId)
    .eq('status', 'confirmed')
    .or(`and(check_in.lte.${checkOut},check_out.gte.${checkIn})`);

  if (error) {
    console.error('Error checking availability:', error);
    return true;
  }

  return (data?.length ?? 0) === 0;
}

export async function createBooking(
  booking: Booking
): Promise<{ success: boolean; error?: string }> {
  if (!supabase) {
    return {
      success: false,
      error: 'Supabase sozlanmagan. Iltimos, muhit o\'zgaruvchilarini tekshiring.',
    };
  }

  const isAvailable = await checkRoomAvailability(
    booking.room_id ?? '',
    booking.check_in,
    booking.check_out
  );

  if (booking.room_id && !isAvailable) {
    return { success: false, error: 'Bu xona tanlangan sanalar uchun band qilingan' };
  }

  const { error } = await supabase.from('bookings').insert({
    ...booking,
    status: 'pending',
  });

  if (error) {
    console.error('Error creating booking:', error);
    return { success: false, error: error.message };
  }

  return { success: true };
}
