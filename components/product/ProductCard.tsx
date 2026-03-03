import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { Product } from '../../services/api/types';
import { Colors } from '../../constants/Colors';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    return (
        <Link href={`/product/${product.id}`} asChild>
            <TouchableOpacity style={styles.card} activeOpacity={0.8}>
                <Image
                    source={typeof product.image === 'string' ? { uri: product.image } : product.image}
                    style={styles.image}
                    resizeMode="contain"
                />
                <View style={styles.content}>
                    <Text style={styles.name}>{product.name}</Text>
                    <Text style={styles.price}>From ${product.basePrice}</Text>
                </View>
            </TouchableOpacity>
        </Link>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBottom: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        flex: 1,
        marginHorizontal: 6, // for grid
    },
    image: {
        width: '100%',
        height: 180,
        backgroundColor: '#F5F5F7',
    },
    content: {
        padding: 12,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1D1D1F',
        marginBottom: 4,
    },
    price: {
        fontSize: 14,
        color: Colors.light.tint,
        fontWeight: '600',
    },
});
