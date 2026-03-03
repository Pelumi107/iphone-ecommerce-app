import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { User } from '../services/api/types';
import { authApi } from '../services/api/auth';
import { supabase } from '../services/supabase';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    signIn: (email: string, password: string) => Promise<{ error?: Error }>;
    signUp: (name: string, email: string, password: string) => Promise<{ error?: Error }>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

function useProtectedRoute(user: User | null, isLoading: boolean) {
    const segments = useSegments();
    const router = useRouter();
    const [isNavigationReady, setIsNavigationReady] = useState(false);

    // Wait for the root layout / navigation tree to mount before redirecting
    useEffect(() => {
        const timer = setTimeout(() => setIsNavigationReady(true), 100);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isLoading || !isNavigationReady) return;

        const inAuthGroup = segments[0] === '(auth)';
        const inAdminGroup = segments[0] === 'admin';

        if (!user && !inAuthGroup) {
            // Redirect to login if user is not authenticated and not in auth group
            router.replace('/(auth)/login');
        } else if (user) {
            if (inAuthGroup) {
                // Redirect to tabs if user is authenticated and in auth group
                router.replace('/(tabs)');
            } else if (inAdminGroup && user.role !== 'admin') {
                // Redirect regular users away from admin pages
                router.replace('/(tabs)');
            }
        }
    }, [user, segments, isLoading, isNavigationReady]);
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for active session on mount
        const initAuth = async () => {
            try {
                const currentUser = await authApi.getCurrentUser();
                setUser(currentUser);
            } catch (error) {
                console.error('Error fetching current user:', error);
            } finally {
                setIsLoading(false);
            }
        };

        initAuth();

        // Listen for auth state changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (session?.user) {
                const mappedUser: User = {
                    id: session.user.id,
                    email: session.user.email || '',
                    name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'User',
                    role: session.user.user_metadata?.role || 'user',
                };
                setUser(mappedUser);
            } else {
                setUser(null);
            }
            setIsLoading(false);
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    useProtectedRoute(user, isLoading);

    const signIn = async (email: string, password: string): Promise<{ error?: Error }> => {
        try {
            const { user } = await authApi.login(email, password);
            setUser(user);
            return {};
        } catch (error) {
            return { error: error as Error };
        }
    };

    const signUp = async (name: string, email: string, password: string): Promise<{ error?: Error }> => {
        try {
            const { user } = await authApi.signup(name, email, password);
            setUser(user);
            return {};
        } catch (error) {
            return { error: error as Error };
        }
    };

    const signOut = async () => {
        try {
            await authApi.signOut();
            setUser(null);
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}