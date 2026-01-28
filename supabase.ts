
import { createClient } from '@supabase/supabase-js';
import { User } from './types';

const supabaseUrl = 'https://ppttlnnodstqvyrcvwpi.supabase.co';
const supabaseAnonKey = 'sb_publishable_LyXWvcrbwWFbTtjcL3qBPQ_2Up7JxIg';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Explicitly type return as User and use type assertion on 'role' to prevent string widening
export const mapSupabaseUser = (sbUser: any): User => ({
  id: sbUser.id,
  name: sbUser.user_metadata?.full_name || sbUser.email?.split('@')[0] || 'Voyageur',
  email: sbUser.email || '',
  role: (sbUser.email === 'admin@casamancetour.sn' ? 'admin' : 'user') as 'admin' | 'user'
});
