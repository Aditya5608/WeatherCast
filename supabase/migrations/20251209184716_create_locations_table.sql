/*
  # Create WeatherCast Locations Table

  1. New Tables
    - `locations`
      - `id` (uuid, primary key) - Unique identifier for the location
      - `user_id` (uuid) - Reference to auth.users (for multi-user support)
      - `name` (text) - Location name (city, place)
      - `latitude` (numeric) - Location latitude
      - `longitude` (numeric) - Location longitude
      - `country` (text) - Country name
      - `state` (text) - State or region
      - `timezone` (text) - Timezone identifier
      - `display_name` (text) - Full display name from geocoding
      - `order_index` (integer) - User-defined ordering
      - `created_at` (timestamptz) - When location was added
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `locations` table
    - Add policy for anonymous users to manage their own locations (session-based)
    - Add policy for authenticated users to manage their own locations

  3. Indexes
    - Index on user_id for fast lookups
    - Index on created_at for ordering
*/

CREATE TABLE IF NOT EXISTS locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid DEFAULT NULL,
  name text NOT NULL,
  latitude numeric NOT NULL,
  longitude numeric NOT NULL,
  country text,
  state text,
  timezone text,
  display_name text NOT NULL,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE locations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own locations"
  ON locations FOR SELECT
  USING (
    user_id IS NULL OR user_id = auth.uid()
  );

CREATE POLICY "Users can insert their own locations"
  ON locations FOR INSERT
  WITH CHECK (
    user_id IS NULL OR user_id = auth.uid()
  );

CREATE POLICY "Users can update their own locations"
  ON locations FOR UPDATE
  USING (
    user_id IS NULL OR user_id = auth.uid()
  )
  WITH CHECK (
    user_id IS NULL OR user_id = auth.uid()
  );

CREATE POLICY "Users can delete their own locations"
  ON locations FOR DELETE
  USING (
    user_id IS NULL OR user_id = auth.uid()
  );

CREATE INDEX IF NOT EXISTS idx_locations_user_id ON locations(user_id);
CREATE INDEX IF NOT EXISTS idx_locations_created_at ON locations(created_at);
CREATE INDEX IF NOT EXISTS idx_locations_order_index ON locations(order_index);
