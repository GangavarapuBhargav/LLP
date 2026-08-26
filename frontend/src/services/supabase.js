import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://jmeqbekmrsezsspxdkfv.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_w4wsKmNYRtodLPi5urAJ7A_gcmlbArV';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const uploadFileToSupabase = async (bucket, path, file) => {
  try {
    const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
      cacheControl: '3600',
      upsert: true
    });
    if (error) throw error;
    const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(data.path);
    return publicUrlData.publicUrl;
  } catch (err) {
    console.warn('Supabase storage upload fallback:', err.message);
    return null;
  }
};
