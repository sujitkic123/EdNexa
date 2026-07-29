import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn("Supabase credentials missing! Please check your .env.local file.");
}

export const supabase = createClient(
    supabaseUrl || 'https://placeholder-url.supabase.co',
    supabaseAnonKey || 'placeholder-key'
);

// Admin client for server-side operations (password resets, user management)
// export const supabaseAdmin = createClient(
//     supabaseUrl || 'https://placeholder-url.supabase.co',
//     supabaseServiceRoleKey || 'placeholder-key',
//     {
//         auth: {
//             autoRefreshToken: false,
//             persistSession: false
//         }
//     }
// );