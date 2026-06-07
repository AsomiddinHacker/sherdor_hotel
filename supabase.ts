import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Check .env.local');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database Types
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
  room_id: string;
  guest_name: string;
  phone_number: string;
  check_in: string;
  check_out: string;
  guests_count: number;
  status?: 'pending' | 'confirmed' | 'cancelled';
  created_at?: string;
}

// Fetch all rooms
export async function getRooms(): Promise<Room[]> {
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

// Check room availability for date range
export async function checkRoomAvailability(
  roomId: string,
  checkIn: string,
  checkOut: string
): Promise<boolean> {
  const { data, error } = await supabase
    .from('bookings')
    .select('id')
    .eq('room_id', roomId)
    .eq('status', 'confirmed')
    .or(
      `and(check_in.lte.${checkOut},check_out.gte.${checkIn})`
    );

  if (error) {
    console.error('Error checking availability:', error);
    return true; // Assume available on error
  }
  return (data?.length ?? 0) === 0;
}

// Create a new booking
export async function createBooking(booking: Booking): Promise<{ success: boolean; error?: string }> {
  const isAvailable = await checkRoomAvailability(
    booking.room_id,
    booking.check_in,
    booking.check_out
  );

  if (!isAvailable) {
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
