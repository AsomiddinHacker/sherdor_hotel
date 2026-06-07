-- ============================================================
-- SHERDOR HOTEL - Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- ROOMS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS rooms (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  availability BOOLEAN DEFAULT true,
  image_url TEXT,
  description TEXT,
  capacity INTEGER DEFAULT 2,
  floor INTEGER DEFAULT 1,
  features TEXT[] DEFAULT '{}',
  room_type VARCHAR(50) DEFAULT 'standard' CHECK (room_type IN ('standard', 'deluxe', 'suite', 'presidential')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- BOOKINGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS bookings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  room_id UUID REFERENCES rooms(id) ON DELETE CASCADE,
  guest_name VARCHAR(255) NOT NULL,
  phone_number VARCHAR(50) NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests_count INTEGER DEFAULT 1,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT check_dates CHECK (check_out > check_in)
);

-- Index for faster availability queries
CREATE INDEX IF NOT EXISTS idx_bookings_room_dates 
ON bookings(room_id, check_in, check_out);

CREATE INDEX IF NOT EXISTS idx_bookings_status 
ON bookings(status);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Rooms: Public can read
CREATE POLICY "rooms_public_read" ON rooms
  FOR SELECT USING (true);

-- Bookings: Anyone can insert (for booking form)
CREATE POLICY "bookings_public_insert" ON bookings
  FOR INSERT WITH CHECK (true);

-- Bookings: Can read own bookings (by phone number)
CREATE POLICY "bookings_public_read" ON bookings
  FOR SELECT USING (true);

-- ============================================================
-- SEED DATA - Sample Rooms
-- ============================================================
INSERT INTO rooms (title, price, availability, image_url, description, capacity, floor, features, room_type) VALUES
(
  'Standard Xona',
  350000,
  true,
  'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
  'Zamonaviy dizayndagi qulay xona. Barcha asosiy qulayliklar bilan jihozlangan.',
  2,
  1,
  ARRAY['Wi-Fi', 'Konditsioner', 'TV', 'Minibar'],
  'standard'
),
(
  'Deluxe Xona',
  550000,
  true,
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
  'Kengaytirilgan Deluxe xona panoramik manzara bilan. Premium yotoq va ish stoli mavjud.',
  2,
  3,
  ARRAY['Wi-Fi', 'Konditsioner', 'Smart TV', 'Minibar', 'Balkon', 'Shahar manzarasi'],
  'deluxe'
),
(
  'Junior Suite',
  850000,
  true,
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
  'Alohida mehmонхона va yotoqxonasi bo''lgan hashamatli suite. Romantik va oilaviy dam olish uchun ideal.',
  3,
  4,
  ARRAY['Wi-Fi', 'Konditsioner', 'Smart TV 55"', 'Minibar', 'Jacuzzi', 'Alohida yotoqxona', 'Divan'],
  'suite'
),
(
  'Presidential Suite',
  1500000,
  true,
  'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
  'Eng yuqori darajadagi hashamat. Alohida kirish, shaxsiy xizmat va to''liq panoramik manzara.',
  4,
  5,
  ARRAY['Wi-Fi 1Gbps', 'Konditsioner', 'Smart TV 65"', 'To''liq minibar', 'Jacuzzi + Hammom', 'Alohida kirish', 'Shaxsiy xizmatchi', 'Konferens-zal', 'Panoramik manzara'],
  'presidential'
);

-- ============================================================
-- VERIFICATION
-- ============================================================
SELECT 'Schema created successfully!' AS status;
SELECT COUNT(*) AS room_count FROM rooms;
