import { create } from 'zustand';
import { insforge } from './insforge';

export interface MoodEntry {
    id: string;
    mood_type: 'calm' | 'happy' | 'focused' | 'anxious' | 'sad' | 'angry' | 'overwhelmed';
    note: string;
    intensity: number;
    tags?: string[];
    pos_x: number;
    pos_y: number;
    pos_z: number;
    created_at: string;
}

interface User {
    id: string;
    email?: string;
}

interface AppState {
    user: User | null;
    entries: MoodEntry[];
    loading: boolean;
    setUser: (user: User | null) => void;
    loadEntries: () => Promise<void>;
    addEntry: (entry: Omit<MoodEntry, 'id' | 'created_at'>) => Promise<void>;

    isAuthenticating: boolean;
    setAuthenticating: (v: boolean) => void;

    addingMode: boolean;
    setAddingMode: (v: boolean) => void;

    selectedEntryId: string | null;
    setSelectedEntryId: (id: string | null) => void;
}

export const useStore = create<AppState>((set, get) => ({
    user: null,
    entries: [],
    loading: false,
    isAuthenticating: false,
    addingMode: false,
    selectedEntryId: null,

    setUser: (user) => set({ user }),
    setAuthenticating: (v) => set({ isAuthenticating: v }),
    setAddingMode: (v) => set({ addingMode: v }),
    setSelectedEntryId: (id) => set({ selectedEntryId: id }),

    loadEntries: async () => {
        const { user } = get();
        if (!user) return;
        set({ loading: true });

        // Fetch entries
        const { data: sessionData } = await insforge.auth.getCurrentSession();
        if (sessionData?.session?.user) {
            const { data, error } = await insforge.database.from('mood_entries').select('*').eq('user_id', sessionData.session.user.id);
            if (error) {
                console.error('Error loading entries:', error);
            } else {
                set({ entries: (data as any) || [] });
            }
        }

        set({ loading: false });
    },

    addEntry: async (entry) => {
        const { user } = get();
        if (!user) return;

        // We assume user_id is handled by RLS or passed explicitly. The table schema requires user_id.
        // However, for security, usually RLS uses auth.uid(). But standard insert needs the column if it's not defaulted. 
        // I'll add user_id explicitly.

        const newEntry = {
            ...entry,
            user_id: user.id
        };

        const { data, error } = await insforge.database.from('mood_entries').insert([newEntry]).select();

        if (error) {
            console.error("Error adding entry", error);
        } else if (data) {
            set((state) => ({ entries: [...state.entries, (data as any)[0]] }));
        }
    }
}));
