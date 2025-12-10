import { createClient } from '@supabase/supabase-js';
import { Location } from '../types/weather';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface DbLocation {
  id: string;
  user_id: string | null;
  name: string;
  latitude: number;
  longitude: number;
  country: string | null;
  state: string | null;
  timezone: string | null;
  display_name: string;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export async function getLocations(): Promise<Location[]> {
  const { data, error } = await supabase
    .from('locations')
    .select('*')
    .order('order_index', { ascending: true });

  if (error) {
    console.error('Error fetching locations:', error);
    return [];
  }

  return (data || []).map(dbLocationToLocation);
}

export async function addLocation(location: Omit<Location, 'id'>): Promise<Location | null> {
  const { data: existingLocations } = await supabase
    .from('locations')
    .select('order_index')
    .order('order_index', { ascending: false })
    .limit(1);

  const nextOrder = existingLocations?.[0]?.order_index ?? -1;

  const { data, error } = await supabase
    .from('locations')
    .insert({
      name: location.name,
      latitude: location.latitude,
      longitude: location.longitude,
      country: location.country || null,
      state: location.state || null,
      timezone: location.timezone || null,
      display_name: location.name,
      order_index: nextOrder + 1,
    })
    .select()
    .maybeSingle();

  if (error || !data) {
    console.error('Error adding location:', error);
    return null;
  }

  return dbLocationToLocation(data);
}

export async function removeLocation(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('locations')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error removing location:', error);
    return false;
  }

  return true;
}

export async function updateLocationOrder(locations: Location[]): Promise<boolean> {
  const updates = locations.map((loc, index) => ({
    id: loc.id,
    order_index: index,
  }));

  const { error } = await supabase
    .from('locations')
    .upsert(updates);

  if (error) {
    console.error('Error updating location order:', error);
    return false;
  }

  return true;
}

function dbLocationToLocation(dbLoc: DbLocation): Location {
  return {
    id: dbLoc.id,
    name: dbLoc.name,
    latitude: Number(dbLoc.latitude),
    longitude: Number(dbLoc.longitude),
    country: dbLoc.country || undefined,
    state: dbLoc.state || undefined,
    timezone: dbLoc.timezone || undefined,
  };
}
