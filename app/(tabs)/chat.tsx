import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import { chatApi } from '../../services/api/chat';
import { Colors } from '../../constants/Colors';

export default function ChatListScreen() {
    const router = useRouter();
    const { data: threads, isLoading } = useQuery({
        queryKey: ['chat-threads'],
        queryFn: chatApi.getThreads,
    });

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Text style={styles.title}>Messages</Text>
            <FlatList
                data={threads}
                keyExtractor={t => t.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.item}
                        onPress={() => router.push(`/chat/${item.id}`)}
                    >
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>AI</Text>
                        </View>
                        <View style={styles.content}>
                            <Text style={styles.name}>{item.title}</Text>
                            <Text style={styles.message} numberOfLines={1}>{item.lastMessage}</Text>
                        </View>
                        <Text style={styles.time}>Now</Text>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 34,
        fontWeight: 'bold',
        marginHorizontal: 16,
        marginVertical: 16,
        color: Colors.light.text,
    },
    item: {
        flexDirection: 'row',
        padding: 16,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ccc',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.light.tint,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    name: {
        fontWeight: '600',
        fontSize: 16,
        marginBottom: 4,
    },
    message: {
        color: '#888',
    },
    time: {
        color: '#ccc',
        fontSize: 12,
    },
});
