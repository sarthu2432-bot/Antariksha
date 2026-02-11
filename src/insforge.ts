import { createClient } from '@insforge/sdk';

const supabaseUrl = import.meta.env.VITE_INSFORGE_URL;
const supabaseAnonKey = import.meta.env.VITE_INSFORGE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing InsForge environment variables');
}

export const insforge = createClient({
    baseUrl: supabaseUrl,
    anonKey: supabaseAnonKey,
});
