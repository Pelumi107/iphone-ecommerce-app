import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import { productsApi } from '../../services/api/products';
import { ProductCard } from '../../components/product/ProductCard';
import { Colors } from '../../constants/Colors';

export default function StoreScreen() {
    const { data: products, isLoading, error } = useQuery({
        queryKey: ['products'],
        queryFn: productsApi.getProducts,
    });

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={Colors.light.tint} />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text>Error loading products</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Text style={styles.title}>Store</Text>
            <FlatList
                data={products}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={styles.col}>
                        <ProductCard product={item} />
                    </View>
                )}
                numColumns={2}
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
    title: {
        fontSize: 34,
        fontWeight: 'bold',
        marginHorizontal: 16,
        marginVertical: 16,
        color: Colors.light.text,
    },
    list: {
        paddingHorizontal: 10,
        paddingBottom: 20,
    },
    col: {
        flex: 0.5,
        padding: 0,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
