import { createClient } from '@supabase/supabase-js';
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const isConfigured = Boolean(url && key && !url.includes('YOUR_PROJECT_ID') && !key.includes('YOUR_SUPABASE'));
export const supabase = isConfigured ? createClient(url, key) : null;
export const BUCKET = 'vibecardz-images';
export const publicImage = (path) => {
  if (!path || !supabase) return '';
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
};
