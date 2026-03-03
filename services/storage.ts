import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const isWeb = Platform.OS === 'web' || typeof window !== 'undefined';

// Storage helper used across the app (works on web + native)
export const tokenStorage = isWeb
    ? {
        setItem: async (key: string, value: string) => {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(key, value);
            }
        },

        getItem: async (key: string) => {
            if (typeof localStorage !== 'undefined') {
                return localStorage.getItem(key);
            }
            return null;
        },

        removeItem: async (key: string) => {
            if (typeof localStorage !== 'undefined') {
                localStorage.removeItem(key);
            }
        },
    }
    : {
        setItem: async (key: string, value: string) => {
            try {
                await SecureStore.setItemAsync(key, value);
            } catch (e) {
                console.error("SecureStore error:", e);
            }
        },

        getItem: async (key: string) => {
            try {
                return await SecureStore.getItemAsync(key);
            } catch (e) {
                console.error("SecureStore error:", e);
                return null;
            }
        },

        removeItem: async (key: string) => {
            try {
                await SecureStore.deleteItemAsync(key);
            } catch (e) {
                console.error("SecureStore error:", e);
            }
        },
    };
