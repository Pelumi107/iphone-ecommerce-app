import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ordersApi, Order } from '../../services/api/orders';
import { Colors } from '../../constants/Colors';

export default function OrdersScreen() {
    const router = useRouter();
    const { data: orders, isLoading } = useQuery({
        queryKey: ['orders'],
        queryFn: ordersApi.getOrders,
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Delivered': return Colors.light.success;
            case 'Pending': return Colors.light.tint;
            default: return Colors.light.gray;
        }
    };

    const renderItem = ({ item }: { item: Order }) => (
        <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <View style={styles.row}>
                <Text style={styles.orderId}>Order #{item.id}</Text>
                <Text style={[styles.status, { color: getStatusColor(item.status) }]}>{item.status}</Text>
            </View>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.total}>Total: ${item.total}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Text style={styles.title}>Orders</Text>
            <FlatList
                data={orders}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
                refreshing={isLoading}
                onRefresh={() => { }}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F7',
    },
    title: {
        fontSize: 34,
        fontWeight: 'bold',
        marginHorizontal: 16,
        marginVertical: 16,
        color: Colors.light.text,
    },
    list: {
        paddingHorizontal: 16,
    },
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    orderId: {
        fontSize: 16,
        fontWeight: '600',
    },
    status: {
        fontWeight: '600',
    },
    date: {
        color: '#888',
        marginBottom: 8,
    },
    total: {
        fontSize: 16,
        fontWeight: '600',
    },
});
