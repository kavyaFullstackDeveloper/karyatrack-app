import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://ywydpcrvsjcsrvrunqbe.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_BvqBPvl5qHDygmBBajHV8g_6sYPeK1C';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
