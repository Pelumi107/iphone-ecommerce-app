import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';

const queryClient = new QueryClient();

export default function RootLayout() {
    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <CartProvider>
                    <SafeAreaProvider>
                        <Stack
                            screenOptions={{
                                headerStyle: { backgroundColor: '#fff' },
                                headerTintColor: '#000',
                                headerTitleStyle: { fontWeight: 'bold' },
                            }}
                        >
                            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
                            <Stack.Screen name="index" options={{ headerShown: false }} />
                            <Stack.Screen name="product/[id]" options={{ headerBackTitle: 'Store', title: '' }} />
                            <Stack.Screen name="checkout" options={{ headerShown: false }} />
                            <Stack.Screen name="chat/[id]" options={{ title: 'Chat' }} />
                            <Stack.Screen name="admin/orders" options={{ title: 'Admin' }} />
                        </Stack>
                        <StatusBar style="auto" />
                    </SafeAreaProvider>
                </CartProvider>
            </AuthProvider>
        </QueryClientProvider>
    );
}
