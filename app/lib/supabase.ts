import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Cast {
  castHash: string;
  authorFid: number;
  content: string;
  createdAt: string;
}

export interface Tip {
  tipId: string;
  castHash: string;
  fromFid: number;
  toFid: number;
  amount: string;
  token: string;
  transactionHash: string;
  timestamp: string;
}

export interface User {
  fid: number;
  username: string;
  displayName: string;
  profilePictureUrl?: string;
}

export interface CreatorSettings {
  fid: number;
  defaultTipAmount: string;
  defaultTipToken: string;
}

// Database functions
export async function getCreatorSettings(fid: number): Promise<CreatorSettings | null> {
  const { data, error } = await supabase
    .from('creator_settings')
    .select('*')
    .eq('fid', fid)
    .single();

  if (error) {
    console.error('Error fetching creator settings:', error);
    return null;
  }

  return data;
}

export async function updateCreatorSettings(settings: CreatorSettings): Promise<boolean> {
  const { error } = await supabase
    .from('creator_settings')
    .upsert(settings);

  if (error) {
    console.error('Error updating creator settings:', error);
    return false;
  }

  return true;
}

export async function createTip(tip: Omit<Tip, 'tipId'>): Promise<string | null> {
  const tipId = crypto.randomUUID();
  
  const { error } = await supabase
    .from('tips')
    .insert({ ...tip, tipId });

  if (error) {
    console.error('Error creating tip:', error);
    return null;
  }

  return tipId;
}

export async function getTipsByUser(fid: number): Promise<Tip[]> {
  const { data, error } = await supabase
    .from('tips')
    .select('*')
    .eq('fromFid', fid)
    .order('timestamp', { ascending: false });

  if (error) {
    console.error('Error fetching tips:', error);
    return [];
  }

  return data;
}
