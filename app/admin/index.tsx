import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Colors } from '../../constants/Colors';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');

const StatCard = ({ icon, label, value, change, changeColor, iconBg }: any) => (
    <View style={styles.statCard}>
        <View style={styles.statHeader}>
            <View style={[styles.statIconContainer, { backgroundColor: iconBg }]}>
                <FontAwesome name={icon} size={16} color={Colors.light.black} />
            </View>
            <View style={[styles.changeTag, { backgroundColor: changeColor + '20' }]}>
                <Text style={[styles.changeText, { color: changeColor }]}>+{change}%</Text>
            </View>
        </View>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={styles.statValue}>{value}</Text>
    </View>
);

export default function AdminDashboard() {
    const { user } = useAuth();
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.topHeader}>
                <Text style={styles.headerTitle}>Dashboard</Text>
                <TouchableOpacity style={styles.notificationBtn}>
                    <FontAwesome name="bell-o" size={20} color={Colors.light.black} />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Sales Target Card */}
                <View style={styles.targetCard}>
                    <View style={styles.targetIconCircle}>
                        <FontAwesome name="bullseye" size={20} color="#fff" />
                    </View>
                    <Text style={styles.targetTitle}>Sales target reached 65%</Text>
                    <View style={styles.progressBarBg}>
                        <View style={[styles.progressBarFill, { width: '65%' }]} />
                    </View>
                    <View style={styles.targetFooter}>
                        <Text style={styles.targetLimitText}>1,000/3,000</Text>
                    </View>
                </View>

                {/* Product Summary */}
                <Text style={styles.sectionTitle}>Product Summary</Text>
                <View style={styles.statsGrid}>
                    <StatCard
                        icon="shopping-bag"
                        label="Orders"
                        value="21,142"
                        change="4.00"
                        changeColor="#34C759"
                        iconBg="#F2F2F7"
                    />
                    <StatCard
                        icon="eye"
                        label="Product views"
                        value="56,342"
                        change="3.00"
                        changeColor="#FF2D55"
                        iconBg="#F2F2F7"
                    />
                    <StatCard
                        icon="archive"
                        label="New products"
                        value="11,142"
                        change="1.32"
                        changeColor="#FF2D55"
                        iconBg="#F2F2F7"
                    />
                    <StatCard
                        icon="heart-o"
                        label="Best seller"
                        value="10,000"
                        change="2.01"
                        changeColor="#34C759"
                        iconBg="#F2F2F7"
                    />
                </View>

                {/* Profit Card */}
                <View style={styles.profitCard}>
                    <View style={styles.profitHeader}>
                        <View style={styles.profitIconBg}>
                            <FontAwesome name="usd" size={16} color={Colors.light.black} />
                        </View>
                        <View style={styles.thisMonthIndicator}>
                            <View style={styles.blackBubble}>
                                <Text style={styles.bubbleText}>This Month</Text>
                                <View style={styles.bubblePointer} />
                            </View>
                        </View>
                        <View style={[styles.changeTag, { backgroundColor: '#34C75920' }]}>
                            <Text style={[styles.changeText, { color: '#34C759' }]}>+1.30%</Text>
                        </View>
                    </View>
                    <Text style={styles.profitLabel}>Total profit</Text>
                    <Text style={styles.profitValue}>$456.2K</Text>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Mock Admin Bottom Navigation */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItemActive}>
                    <FontAwesome name="home" size={18} color="#fff" />
                    <Text style={styles.navTextActive}>Dashboard</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <FontAwesome name="clock-o" size={18} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <FontAwesome name="university" size={18} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <FontAwesome name="comment-o" size={18} color="#999" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <FontAwesome name="bullseye" size={18} color="#999" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F7',
    },
    topHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1D1D1F',
    },
    notificationBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EEE',
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    targetCard: {
        backgroundColor: Colors.light.tint,
        borderRadius: 24,
        padding: 24,
        marginBottom: 32,
        shadowColor: Colors.light.tint,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    targetIconCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    targetTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
    },
    progressBarBg: {
        height: 12,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 6,
        marginBottom: 8,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#fff',
        borderRadius: 6,
    },
    targetFooter: {
        alignItems: 'flex-end',
    },
    targetLimitText: {
        color: '#fff',
        fontSize: 12,
        opacity: 0.8,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
        color: '#1D1D1F',
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    statCard: {
        width: (width - 64) / 2,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    statHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    statIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    changeTag: {
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 10,
    },
    changeText: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    statLabel: {
        fontSize: 12,
        color: '#8E8E93',
        marginBottom: 4,
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1D1D1F',
    },
    profitCard: {
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    profitHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    profitIconBg: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#F2F2F7',
        justifyContent: 'center',
        alignItems: 'center',
    },
    thisMonthIndicator: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    blackBubble: {
        backgroundColor: '#1D1D1F',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        position: 'relative',
    },
    bubbleText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '600',
    },
    bubblePointer: {
        position: 'absolute',
        bottom: -4,
        left: '50%',
        marginLeft: -4,
        width: 0,
        height: 0,
        borderLeftWidth: 4,
        borderRightWidth: 4,
        borderTopWidth: 4,
        borderStyle: 'solid',
        backgroundColor: 'transparent',
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: '#1D1D1F',
    },
    profitLabel: {
        fontSize: 14,
        color: '#8E8E93',
        marginBottom: 8,
    },
    profitValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1D1D1F',
    },
    bottomNav: {
        position: 'absolute',
        bottom: 30,
        left: 24,
        right: 24,
        backgroundColor: '#fff',
        height: 64,
        borderRadius: 32,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingHorizontal: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 15,
    },
    navItemActive: {
        flexDirection: 'row',
        backgroundColor: '#1D1D1F',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 25,
        alignItems: 'center',
    },
    navTextActive: {
        color: '#fff',
        marginLeft: 8,
        fontWeight: 'bold',
        fontSize: 12,
    },
    navItem: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    }
});
