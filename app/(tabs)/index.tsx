import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { productsApi } from '../../services/api/products';
import { ProductCard } from '../../components/product/ProductCard';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { Colors } from '../../constants/Colors';

const { width } = Dimensions.get('window');

interface QuickAction {
    id: string;
    icon: React.ComponentProps<typeof FontAwesome>['name'];
    label: string;
    color: string;
    bgColor: string;
    route: string;
}

const quickActions: QuickAction[] = [
    { id: '1', icon: 'shopping-bag', label: 'Store', color: '#007AFF', bgColor: '#F2F2F7', route: '/(tabs)/store' },
    { id: '2', icon: 'shopping-cart', label: 'Cart', color: '#FF9500', bgColor: '#F2F2F7', route: '/(tabs)/cart' },
    { id: '3', icon: 'list-alt', label: 'Orders', color: '#34C759', bgColor: '#F2F2F7', route: '/(tabs)/orders' },
    { id: '4', icon: 'comments', label: 'Chat', color: '#AF52DE', bgColor: '#F2F2F7', route: '/(tabs)/chat' },
];

export default function DashboardScreen() {
    const { user } = useAuth();
    const { itemCount, total } = useCart();
    const router = useRouter();

    const { data: products } = useQuery({
        queryKey: ['products'],
        queryFn: productsApi.getProducts,
    });

    const greeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 17) return 'Good Afternoon';
        return 'Good Evening';
    };

    const featuredProducts = products?.slice(0, 5) || [];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text style={styles.greeting}>{greeting()},</Text>
                        <Text style={styles.userName}>{user?.name || 'Guest'} 👋</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.profileButton}
                        onPress={() => router.push('/(tabs)/profile')}
                    >
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>
                                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                            </Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Hero Banner */}
                <TouchableOpacity
                    style={styles.heroBanner}
                    activeOpacity={0.9}
                    onPress={() => router.push('/product/1')}
                >
                    <View style={styles.heroOverlay}>
                        <View style={styles.heroContent}>
                            <View style={styles.heroTextSide}>
                                <Text style={styles.heroTag}>🔥 NEW ARRIVAL</Text>
                                <Text style={styles.heroTitle}>iPhone 17 Pro Max</Text>
                                <Text style={styles.heroSubtitle}>
                                    The most advanced iPhone ever. A19 Pro chip.
                                </Text>
                                <View style={styles.heroPriceRow}>
                                    <Text style={styles.heroPrice}>From $1,199</Text>
                                </View>
                                <View style={styles.heroButton}>
                                    <Text style={styles.heroButtonText}>Shop Now</Text>
                                    <FontAwesome name="arrow-right" size={12} color="#fff" style={{ marginLeft: 6 }} />
                                </View>
                            </View>
                            <View style={styles.heroImageSide}>
                                <Image
                                    source={require('../../assets/1 (3).jpg')}
                                    style={styles.heroImage}
                                    resizeMode="contain"
                                />
                            </View>
                        </View>
                    </View>
                </TouchableOpacity>

                {/* Stats Row */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <View style={[styles.statIconBg, { backgroundColor: '#E3F2FD' }]}>
                            <FontAwesome name="shopping-cart" size={18} color="#007AFF" />
                        </View>
                        <Text style={styles.statValue}>{itemCount}</Text>
                        <Text style={styles.statLabel}>In Cart</Text>
                    </View>
                    <View style={styles.statCard}>
                        <View style={[styles.statIconBg, { backgroundColor: '#E8F5E9' }]}>
                            <FontAwesome name="dollar" size={18} color="#34C759" />
                        </View>
                        <Text style={styles.statValue}>${total.toLocaleString()}</Text>
                        <Text style={styles.statLabel}>Cart Total</Text>
                    </View>
                    <View style={styles.statCard}>
                        <View style={[styles.statIconBg, { backgroundColor: '#FFF3E0' }]}>
                            <FontAwesome name="apple" size={18} color="#FF9500" />
                        </View>
                        <Text style={styles.statValue}>{products?.length || 0}</Text>
                        <Text style={styles.statLabel}>Products</Text>
                    </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                </View>
                <View style={styles.quickActionsGrid}>
                    {quickActions.map((action) => (
                        <TouchableOpacity
                            key={action.id}
                            style={styles.quickActionCard}
                            onPress={() => router.push(action.route as any)}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.quickActionIcon, { backgroundColor: action.bgColor }]}>
                                <FontAwesome name={action.icon} size={22} color={action.color} />
                            </View>
                            <Text style={styles.quickActionLabel}>{action.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Featured Products */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Featured iPhones</Text>
                    <TouchableOpacity onPress={() => router.push('/(tabs)/store')}>
                        <Text style={styles.seeAll}>See All →</Text>
                    </TouchableOpacity>
                </View>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.featuredList}
                >
                    {featuredProducts.map((product) => (
                        <TouchableOpacity
                            key={product.id}
                            style={styles.featuredCard}
                            onPress={() => router.push(`/product/${product.id}`)}
                            activeOpacity={0.8}
                        >
                            <View style={styles.featuredImageContainer}>
                                <Image
                                    source={typeof product.image === 'string' ? { uri: product.image } : product.image}
                                    style={styles.featuredImage}
                                    resizeMode="contain"
                                />
                            </View>
                            <View style={styles.featuredInfo}>
                                <Text style={styles.featuredName} numberOfLines={1}>{product.name}</Text>
                                <Text style={styles.featuredDescription} numberOfLines={2}>{product.description}</Text>
                                <View style={styles.featuredPriceRow}>
                                    <Text style={styles.featuredPrice}>${product.basePrice.toLocaleString()}</Text>
                                    <View style={styles.featuredBuyButton}>
                                        <FontAwesome name="arrow-right" size={12} color="#fff" />
                                    </View>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Promo Card */}
                <View style={styles.promoCard}>
                    <View style={styles.promoContent}>
                        <Text style={styles.promoEmoji}>🎉</Text>
                        <View style={styles.promoTextContainer}>
                            <Text style={styles.promoTitle}>Free Shipping</Text>
                            <Text style={styles.promoSubtitle}>On all orders over $999</Text>
                        </View>
                    </View>
                </View>

                {/* Bottom Spacer */}
                <View style={{ height: 20 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F7',
    },
    scrollContent: {
        paddingBottom: 20,
    },
    // Header
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 8,
        paddingBottom: 16,
    },
    headerLeft: {
        flex: 1,
    },
    greeting: {
        fontSize: 15,
        color: Colors.light.gray,
        fontWeight: '500',
    },
    userName: {
        fontSize: 26,
        fontWeight: '800',
        color: Colors.light.text,
        marginTop: 2,
    },
    profileButton: {
        marginLeft: 12,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.light.tint,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.light.tint,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    avatarText: {
        fontSize: 20,
        color: '#fff',
        fontWeight: 'bold',
    },
    // Hero Banner
    heroBanner: {
        marginHorizontal: 20,
        borderRadius: 24,
        overflow: 'hidden',
        marginBottom: 20,
    },
    heroOverlay: {
        backgroundColor: Colors.light.tint,
        padding: 20,
    },
    heroContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    heroTextSide: {
        flex: 1,
        paddingRight: 8,
    },
    heroImageSide: {
        width: 140,
        height: 140,
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    heroTag: {
        fontSize: 11,
        fontWeight: '700',
        color: '#fff',
        opacity: 0.9,
        letterSpacing: 1,
        textTransform: 'uppercase',
        marginBottom: 6,
    },
    heroTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 6,
    },
    heroSubtitle: {
        fontSize: 14,
        color: '#fff',
        lineHeight: 20,
        marginBottom: 10,
    },
    heroPriceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    heroPrice: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
    },
    heroButton: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: '#1D1D1F',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 4,
    },
    heroButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 13,
    },
    // Stats
    statsRow: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginBottom: 24,
        gap: 10,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 14,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    statIconBg: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    statValue: {
        fontSize: 18,
        fontWeight: '800',
        color: Colors.light.text,
    },
    statLabel: {
        fontSize: 11,
        color: Colors.light.gray,
        fontWeight: '500',
        marginTop: 2,
    },
    // Quick Actions
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 14,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.light.text,
    },
    seeAll: {
        fontSize: 14,
        color: Colors.light.tint,
        fontWeight: '600',
    },
    quickActionsGrid: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginBottom: 28,
        gap: 12,
    },
    quickActionCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 16,
        paddingVertical: 18,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    quickActionIcon: {
        width: 48,
        height: 48,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    quickActionLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.light.text,
    },
    // Featured Products
    featuredList: {
        paddingHorizontal: 20,
        paddingBottom: 4,
        gap: 14,
    },
    featuredCard: {
        width: width * 0.6,
        backgroundColor: '#fff',
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
        elevation: 3,
    },
    featuredImageContainer: {
        height: 160,
        backgroundColor: '#F5F5F7',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 12,
    },
    featuredImage: {
        width: '100%',
        height: '100%',
    },
    featuredInfo: {
        padding: 16,
    },
    featuredName: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.light.text,
        marginBottom: 4,
    },
    featuredDescription: {
        fontSize: 13,
        color: Colors.light.gray,
        lineHeight: 18,
        marginBottom: 12,
    },
    featuredPriceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    featuredPrice: {
        fontSize: 18,
        fontWeight: '800',
        color: Colors.light.text,
    },
    featuredBuyButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.light.tint,
        justifyContent: 'center',
        alignItems: 'center',
    },
    // Promo Card
    promoCard: {
        marginHorizontal: 20,
        marginTop: 28,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    promoContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    promoEmoji: {
        fontSize: 36,
        marginRight: 14,
    },
    promoTextContainer: {
        flex: 1,
    },
    promoTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: Colors.light.text,
        marginBottom: 2,
    },
    promoSubtitle: {
        fontSize: 13,
        color: Colors.light.gray,
    },
});
