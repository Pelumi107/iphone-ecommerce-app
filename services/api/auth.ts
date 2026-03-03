import { supabase } from '../supabase';
import { AuthResponse, User } from './types';

// Mock users for development when Supabase is not configured
const MOCK_USERS: { email: string; password: string; user: User }[] = [
    {
        email: 'test@user.com',
        password: 'password',
        user: {
            id: 'mock-user-1',
            email: 'test@user.com',
            name: 'Test Member',
            role: 'user',
        }
    },
    {
        email: 'admin@store.com',
        password: 'admin123',
        user: {
            id: 'mock-admin-1',
            email: 'admin@store.com',
            name: 'Admin User',
            role: 'admin',
        }
    }
];

const isSupabaseConfigured = () => {
    const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
    const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
    return url && !url.includes('YOUR_PROJECT_REF') && key && !key.includes('YOUR_ANON_KEY');
};

const MOCK_STORAGE_KEY = 'iphone_app_mock_user';

export const authApi = {
    login: async (email: string, password: string): Promise<AuthResponse> => {
        if (!isSupabaseConfigured()) {
            console.log('Supabase not configured, using mock authentication');
            const mockUser = MOCK_USERS.find(u => u.email === email && u.password === password);
            if (mockUser) {
                // Persist mock user for refreshes
                if (typeof localStorage !== 'undefined') {
                    localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(mockUser.user));
                }
                return {
                    user: mockUser.user,
                    token: 'mock-session-token',
                };
            }
            throw new Error('Invalid credentials (Mock Mode)');
        }

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw error;
        if (!data.user) throw new Error('User not found');

        return {
            user: {
                id: data.user.id,
                email: data.user.email || '',
                name: data.user.user_metadata?.name || data.user.email?.split('@')[0] || 'User',
                role: data.user.user_metadata?.role || 'user',
            },
            token: data.session?.access_token || '',
        };
    },

    signup: async (name: string, email: string, password: string): Promise<AuthResponse> => {
        if (!isSupabaseConfigured()) {
            const newUser: User = {
                id: 'mock-new-user-' + Math.random().toString(36).substr(2, 9),
                email,
                name,
                role: 'user',
            };
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(newUser));
            }
            return {
                user: newUser,
                token: 'mock-session-token',
            };
        }

        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    name,
                    role: 'user', // Default role
                },
            },
        });

        if (error) throw error;
        if (!data.user) throw new Error('User not found');

        return {
            user: {
                id: data.user.id,
                email: data.user.email || '',
                name: data.user.user_metadata?.name || name,
                role: 'user' as const,
            },
            token: data.session?.access_token || '',
        };
    },

    getCurrentUser: async (): Promise<User | null> => {
        if (!isSupabaseConfigured()) {
            if (typeof localStorage !== 'undefined') {
                const stored = localStorage.getItem(MOCK_STORAGE_KEY);
                return stored ? JSON.parse(stored) : null;
            }
            return null;
        }

        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return null;

            return {
                id: user.id,
                email: user.email || '',
                name: user.user_metadata?.name || user.email?.split('@')[0] || 'User',
                role: user.user_metadata?.role || 'user',
            };
        } catch (e) {
            return null;
        }
    },

    signOut: async () => {
        if (!isSupabaseConfigured()) {
            if (typeof localStorage !== 'undefined') {
                localStorage.removeItem(MOCK_STORAGE_KEY);
            }
            return;
        }
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    },
};
