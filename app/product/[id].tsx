import { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, Stack, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { productsApi } from '../../services/api/products';
import { VariantSelector } from '../../components/product/VariantSelector';
import { Button } from '../../components/ui/Button';
import { useCart } from '../../context/CartContext';
import { ProductVariant } from '../../services/api/types';
import { Colors } from '../../constants/Colors';

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { addToCart } = useCart();
    const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);

    const { data: product, isLoading, error } = useQuery({
        queryKey: ['product', id],
        queryFn: () => productsApi.getProductById(id!),
        enabled: !!id,
    });

    // Auto-select first variant of each type if available? 
    // For simplicity, just let user select. Or maybe select first?
    useEffect(() => {
        if (product && !selectedVariant && product.variants.length > 0) {
            // Find default or just null
        }
    }, [product]);

    const handleAddToCart = () => {
        if (!product || !selectedVariant) {
            Alert.alert('Selection Required', 'Please select a variant option.');
            return;
        }
        addToCart(product, selectedVariant);
        Alert.alert('Success', 'Added to cart', [
            { text: 'Continue Shopping', style: 'cancel' },
            { text: 'Go to Cart', onPress: () => router.push('/(tabs)/cart') }
        ]);
    };

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={Colors.light.tint} />
            </View>
        );
    }

    if (error || !product) {
        return (
            <View style={styles.center}>
                <Text>Product not found</Text>
            </View>
        );
    }

    const currentPrice = product.basePrice + (selectedVariant?.priceModifier || 0);

    return (
        <>
            <Stack.Screen options={{ title: product.name }} />
            <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
                <Image
                    source={typeof product.image === 'string' ? { uri: product.image } : product.image}
                    style={styles.image}
                    resizeMode="contain"
                />

                <View style={styles.content}>
                    <Text style={styles.name}>{product.name}</Text>
                    <Text style={styles.price}>${currentPrice}</Text>

                    <Text style={styles.description}>{product.description}</Text>

                    <View style={styles.divider} />

                    <VariantSelector
                        variants={product.variants}
                        selectedVariant={selectedVariant}
                        onSelect={setSelectedVariant}
                    />

                    <View style={styles.footer}>
                        <Button
                            title="Add to Cart"
                            onPress={handleAddToCart}
                        // disabled={!selectedVariant} // Optional: disable or show alert
                        />
                    </View>
                </View>
            </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 300,
        backgroundColor: '#F5F5F7',
    },
    content: {
        padding: 24,
    },
    name: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1D1D1F',
        marginBottom: 8,
    },
    price: {
        fontSize: 22,
        fontWeight: '600',
        color: Colors.light.tint,
        marginBottom: 16,
    },
    description: {
        fontSize: 16,
        color: '#333',
        lineHeight: 24,
        marginBottom: 24,
    },
    divider: {
        height: 1,
        backgroundColor: '#E5E5EA',
        marginVertical: 20,
    },
    footer: {
        marginTop: 20,
    },
});
