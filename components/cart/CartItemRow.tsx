import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartItem, useCart } from '../../context/CartContext';
import { Colors } from '../../constants/Colors';

interface CartItemRowProps {
    item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
    const { updateQuantity, removeFromCart } = useCart();
    const price = item.product.basePrice + item.variant.priceModifier;

    return (
        <View style={styles.container}>
            <Image
                source={typeof item.product.image === 'string' ? { uri: item.product.image } : item.product.image}
                style={styles.image}
                resizeMode="contain"
            />

            <View style={styles.content}>
                <Text style={styles.name} numberOfLines={1}>{item.product.name}</Text>
                <Text style={styles.variant}>{item.variant.name} {item.variant.type === 'Color' ? '' : ''}</Text>
                <Text style={styles.price}>${price * item.quantity}</Text>
            </View>

            <View style={styles.actions}>
                <View style={styles.quantity}>
                    <TouchableOpacity
                        onPress={() => updateQuantity(item.id, -1)}
                        style={styles.qtyBtn}
                    >
                        <Ionicons name="remove" size={16} color="#333" />
                    </TouchableOpacity>

                    <Text style={styles.qtyText}>{item.quantity}</Text>

                    <TouchableOpacity
                        onPress={() => updateQuantity(item.id, 1)}
                        style={styles.qtyBtn}
                    >
                        <Ionicons name="add" size={16} color="#333" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    onPress={() => removeFromCart(item.id)}
                    style={styles.removeBtn}
                >
                    <Ionicons name="trash-outline" size={20} color={Colors.light.error} />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 12,
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 8,
        backgroundColor: '#F5F5F7',
    },
    content: {
        flex: 1,
        marginLeft: 12,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    variant: {
        fontSize: 14,
        color: '#888',
        marginTop: 2,
    },
    price: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.light.tint,
        marginTop: 4,
    },
    actions: {
        alignItems: 'flex-end',
        gap: 8,
    },
    quantity: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F7',
        borderRadius: 8,
        padding: 4,
    },
    qtyBtn: {
        padding: 4,
    },
    qtyText: {
        marginHorizontal: 8,
        fontSize: 14,
        fontWeight: '500',
    },
    removeBtn: {
        padding: 4,
    },
});
