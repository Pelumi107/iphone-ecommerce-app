import { Stack } from 'expo-router';
import { CheckoutProvider } from '../../context/CheckoutContext';

export default function CheckoutLayout() {
    return (
        <CheckoutProvider>
            <Stack>
                <Stack.Screen name="index" options={{ title: 'Receiver Details' }} />
                <Stack.Screen name="map" options={{ title: 'Select Location' }} />
            </Stack>
        </CheckoutProvider>
    );
}
