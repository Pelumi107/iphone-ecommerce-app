import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext';
import { CartItemRow } from '../../components/cart/CartItemRow';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../constants/Colors';

export default function CartScreen() {
    const { items, total } = useCart();
    const router = useRouter();

    if (items.length === 0) {
        return (
            <SafeAreaView style={styles.center}>
                <Text style={styles.emptyText}>Your cart is empty</Text>
                <Button
                    title="Start Shopping"
                    onPress={() => router.push('/(tabs)')}
                    variant="outline"
                    style={{ marginTop: 20, width: 200 }}
                />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Text style={styles.title}>Cart</Text>

            <FlatList
                data={items}
                keyExtractor={item => item.id}
                renderItem={({ item }) => <CartItemRow item={item} />}
                contentContainerStyle={styles.list}
            />

            <View style={styles.footer}>
                <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalValue}>${total}</Text>
                </View>
                <Button
                    title="Checkout"
                    onPress={() => router.push('/checkout')}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F7',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F5F7',
    },
    title: {
        fontSize: 34,
        fontWeight: 'bold',
        marginHorizontal: 16,
        marginVertical: 16,
        color: Colors.light.text,
    },
    emptyText: {
        fontSize: 18,
        color: '#888',
    },
    list: {
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    footer: {
        backgroundColor: '#fff',
        padding: 20,
        paddingBottom: 40,
        borderTopWidth: 1,
        borderTopColor: '#E5E5EA',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 5,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 16,
    },
    totalLabel: {
        fontSize: 18,
        color: '#666',
    },
    totalValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1D1D1F',
    },
});
