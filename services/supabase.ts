import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

// Define a safe storage adapter
const isWeb = Platform.OS === 'web' || typeof window !== 'undefined';

const supabaseStorage = isWeb
    ? {
        getItem: (key: string) => {
            try {
                return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
            } catch {
                return null;
            }
        },
        setItem: (key: string, value: string) => {
            try {
                if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
            } catch (e) { }
        },
        removeItem: (key: string) => {
            try {
                if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
            } catch (e) { }
        },
    }
    : {
        getItem: (key: string) => SecureStore.getItemAsync(key),
        setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
        removeItem: (key: string) => SecureStore.deleteItemAsync(key),
    };

export const supabase = createClient(
    supabaseUrl && !supabaseUrl.includes('YOUR_PROJECT_REF') ? supabaseUrl : 'https://placeholder.supabase.co',
    supabaseAnonKey && !supabaseAnonKey.includes('YOUR_ANON_KEY') ? supabaseAnonKey : 'placeholder',
    {
        auth: {
            storage: supabaseStorage as any,
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: false,
        },
    }
);
