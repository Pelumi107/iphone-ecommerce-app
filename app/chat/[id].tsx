import { useState, useRef, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { chatApi, Message } from '../../services/api/chat';
import { Colors } from '../../constants/Colors';

export default function ChatDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [text, setText] = useState('');
    const queryClient = useQueryClient();

    const { data: messages = [] } = useQuery({
        queryKey: ['chat-messages', id],
        queryFn: () => chatApi.getMessages(id!),
        enabled: !!id,
    });

    const sendMutation = useMutation({
        mutationFn: async (txt: string) => {
            const userMsg = await chatApi.sendMessage(id!, txt);
            queryClient.setQueryData(['chat-messages', id], (old: Message[] = []) => [...old, userMsg]);

            // Simulate bot response
            const botMsg = await chatApi.getBotReply(id!);
            queryClient.setQueryData(['chat-messages', id], (old: Message[] = []) => [...old, botMsg]);
        }
    });

    const handleSend = () => {
        if (!text.trim()) return;
        sendMutation.mutate(text);
        setText('');
    };

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <Stack.Screen options={{ title: 'Chat' }} />
            <FlatList
                data={messages}
                keyExtractor={m => m.id}
                renderItem={({ item }) => (
                    <View style={[
                        styles.bubble,
                        item.sender === 'user' ? styles.userBubble : styles.botBubble
                    ]}>
                        <Text style={[
                            styles.text,
                            item.sender === 'user' ? styles.userText : styles.botText
                        ]}>{item.text}</Text>
                    </View>
                )}
                contentContainerStyle={styles.list}
            />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={100}>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        value={text}
                        onChangeText={setText}
                        placeholder="Type a message..."
                    />
                    <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
                        <Ionicons name="send" size={24} color={Colors.light.tint} />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F7',
    },
    list: {
        padding: 16,
    },
    bubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 16,
        marginBottom: 8,
    },
    userBubble: {
        alignSelf: 'flex-end',
        backgroundColor: Colors.light.tint,
        borderBottomRightRadius: 4,
    },
    botBubble: {
        alignSelf: 'flex-start',
        backgroundColor: '#E5E5EA',
        borderBottomLeftRadius: 4,
    },
    text: {
        fontSize: 16,
    },
    userText: {
        color: '#fff',
    },
    botText: {
        color: '#000',
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 10,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    input: {
        flex: 1,
        backgroundColor: '#F2F2F7',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 16,
        marginRight: 10,
    },
    sendBtn: {
        padding: 8,
    },
});
