import { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ordersApi } from '../../services/api/orders';
import { useAuth } from '../../context/AuthContext';
import { Colors } from '../../constants/Colors';
import { Button } from '../../components/ui/Button';

export default function AdminOrdersScreen() {
    const { user } = useAuth();
    const router = useRouter();
    const queryClient = useQueryClient();
    const { data: orders, isLoading } = useQuery({ queryKey: ['admin-orders'], queryFn: ordersApi.getOrders });

    // Simulate status update
    const updateMutation = useMutation({
        mutationFn: async ({ id, status }: { id: string, status: string }) => {
            // Mock API call
            return new Promise(resolve => setTimeout(resolve, 500));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
            Alert.alert('Success', 'Order status updated');
        }
    });

    if (user?.role !== 'admin') {
        return (
            <View style={styles.center}>
                <Text>Access Denied. Admins only.</Text>
                <Button title="Go Back" onPress={() => router.back()} />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <Stack.Screen options={{ title: 'Admin Dashboard' }} />
            <FlatList
                data={orders}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.header}>
                            <Text style={styles.orderId}>Order #{item.id}</Text>
                            <Text style={styles.status}>{item.status}</Text>
                        </View>
                        <Text>User: mock_user</Text>
                        <Text>Total: ${item.total}</Text>

                        <View style={styles.actions}>
                            <TouchableOpacity onPress={() => updateMutation.mutate({ id: item.id, status: 'Shipped' })} style={styles.actionBtn}>
                                <Text style={styles.actionText}>Mark Shipped</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => updateMutation.mutate({ id: item.id, status: 'Delivered' })} style={styles.actionBtn}>
                                <Text style={styles.actionText}>Mark Delivered</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
                contentContainerStyle={styles.list}
            />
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
    },
    list: {
        padding: 16,
    },
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    orderId: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    status: {
        color: Colors.light.tint,
        fontWeight: '600',
    },
    actions: {
        flexDirection: 'row',
        marginTop: 12,
        gap: 10,
    },
    actionBtn: {
        backgroundColor: '#F2F2F7',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    actionText: {
        fontSize: 12,
        fontWeight: '500',
    },
});
