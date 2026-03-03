import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useCheckout } from '../../context/CheckoutContext';
import { useCart } from '../../context/CartContext';
import { Colors } from '../../constants/Colors';

export default function CheckoutScreen() {
    const router = useRouter();
    const { state, updateState, reset } = useCheckout();
    const { clearCart, total } = useCart();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        if (!state.receiverName || !state.receiverPhone || !state.addressText) {
            Alert.alert('Missing Fields', 'Please fill in all required fields.');
            return;
        }

        if (!state.receiverWhatsapp && !state.receiverPhone) {
            Alert.alert('Contact Missing', 'Please provide a Phone Number.');
            return;
        }

        setIsSubmitting(true);
        // Mock API call to create order
        setTimeout(() => {
            setIsSubmitting(false);
            Alert.alert('Order Placed!', `Thank you for your order. Total: $${total}`, [
                {
                    text: 'OK',
                    onPress: () => {
                        clearCart();
                        reset();
                        router.replace('/(tabs)/orders');
                    }
                }
            ]);
        }, 1500);
    };

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.scroll}>
                    <Text style={styles.sectionTitle}>Contact Info</Text>
                    <Input
                        label="Full Name *"
                        value={state.receiverName}
                        onChangeText={(t) => updateState({ receiverName: t })}
                    />
                    <Input
                        label="Email (Optional)"
                        value={state.receiverEmail}
                        onChangeText={(t) => updateState({ receiverEmail: t })}
                        keyboardType="email-address"
                    />
                    <Input
                        label="Phone Number *"
                        value={state.receiverPhone}
                        onChangeText={(t) => updateState({ receiverPhone: t })}
                        keyboardType="phone-pad"
                    />
                    <Input
                        label="WhatsApp (Optional)"
                        value={state.receiverWhatsapp}
                        onChangeText={(t) => updateState({ receiverWhatsapp: t })}
                        keyboardType="phone-pad"
                    />

                    <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Delivery Details</Text>
                    <Input
                        label="Address *"
                        value={state.addressText}
                        onChangeText={(t) => updateState({ addressText: t })}
                        multiline
                        style={{ height: 80, textAlignVertical: 'top' }}
                    />

                    <Button
                        title={state.location ? "Change Location" : "Select Location on Map"}
                        onPress={() => router.push('/checkout/map')}
                        variant="secondary"
                        style={{ marginBottom: 20 }}
                    />

                    {state.location && (
                        <Text style={styles.locText}>
                            Lat: {state.location.latitude.toFixed(4)}, Lng: {state.location.longitude.toFixed(4)}
                        </Text>
                    )}

                </ScrollView>

                <View style={styles.footer}>
                    <Text style={styles.total}>Total: ${total}</Text>
                    <Button
                        title="Place Order"
                        onPress={handleSubmit}
                        isLoading={isSubmitting}
                    />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scroll: {
        padding: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
        color: '#333',
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    total: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'right',
    },
    locText: {
        marginTop: -10,
        marginBottom: 20,
        color: Colors.light.tint,
        fontSize: 14,
    },
});
