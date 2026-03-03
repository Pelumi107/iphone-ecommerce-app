import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { Colors } from '../../constants/Colors';
import { Button } from '../../components/ui/Button';

export default function ProfileScreen() {
    const { user, signOut } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await signOut();
        // Router redirect handled in AuthContext
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Text style={styles.title}>Profile</Text>

            <View style={styles.card}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
                </View>
                <Text style={styles.name}>{user?.name}</Text>
                <Text style={styles.email}>{user?.email}</Text>
            </View>

            <View style={styles.section}>
                <TouchableOpacity style={styles.item} onPress={() => Alert.alert('Coming Soon', 'Edit Profile')}>
                    <Text style={styles.itemText}>Edit Profile</Text>
                </TouchableOpacity>
                <View style={styles.divider} />
                <TouchableOpacity style={styles.item} onPress={() => Alert.alert('Coming Soon', 'Saved Addresses')}>
                    <Text style={styles.itemText}>Saved Addresses</Text>
                </TouchableOpacity>
            </View>

            {user?.role === 'admin' && (
                <View style={styles.section}>
                    <TouchableOpacity style={styles.item} onPress={() => router.push('/admin')}>
                        <Text style={styles.itemText}>Admin Dashboard</Text>
                    </TouchableOpacity>
                </View>
            )}

            <Button
                title="Log Out"
                onPress={handleLogout}
                variant="outline"
                style={{ marginHorizontal: 16, marginTop: 20 }}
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
    card: {
        backgroundColor: '#fff',
        marginHorizontal: 16,
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        marginBottom: 24,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.light.tint,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarText: {
        fontSize: 32,
        color: '#fff',
        fontWeight: 'bold',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    email: {
        fontSize: 16,
        color: '#888',
    },
    section: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginHorizontal: 16,
        marginBottom: 20,
    },
    item: {
        padding: 16,
    },
    itemText: {
        fontSize: 16,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#F5F5F7',
        marginLeft: 16,
    },
});
