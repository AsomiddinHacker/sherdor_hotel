import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

function getServerClient() {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) return null;
  return createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);
}

export async function GET(req: NextRequest) {
  const supabase = getServerClient();
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 });

  const check_in = req.nextUrl.searchParams.get('check_in');
  const check_out = req.nextUrl.searchParams.get('check_out');

  // If dates not provided, return all rooms with their availability flag
  if (!check_in || !check_out) {
    const { data: rooms, error } = await supabase.from('rooms').select('*');
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json((rooms || []).map((r: any) => ({ ...r, available: !!r.availability })));
  }

  // Find confirmed bookings that overlap the requested range
  const { data: busyBookings, error: bErr } = await supabase
    .from('bookings')
    .select('room_id')
    .eq('status', 'confirmed')
    .or(`and(check_in.lte.${check_out},check_out.gte.${check_in})`);

  if (bErr) return NextResponse.json({ error: bErr.message }, { status: 500 });

  const busyRoomIds = new Set((busyBookings || []).map((b: any) => String(b.room_id)));

  const { data: rooms, error } = await supabase.from('rooms').select('*');
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const result = (rooms || []).map((r: any) => ({
    ...r,
    available: !!r.availability && !busyRoomIds.has(String(r.id)),
  }));

  return NextResponse.json(result);
}
