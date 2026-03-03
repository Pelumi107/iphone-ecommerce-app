export interface Message {
    id: string;
    text: string;
    sender: 'user' | 'assistant';
    timestamp: Date;
}

export interface ChatThread {
    id: string;
    title: string;
    lastMessage: string;
    updatedAt: Date;
}

const mockThreads: ChatThread[] = [
    { id: '1', title: 'Product Inquiry', lastMessage: 'Is the 256GB available?', updatedAt: new Date() }
];

const mockMessages: Record<string, Message[]> = {
    '1': [
        { id: 'm1', text: 'Hi, I have a question about the iPhone 15.', sender: 'user', timestamp: new Date(Date.now() - 10000) },
        { id: 'm2', text: 'Hello! I can certainly help with that. What would you like to know?', sender: 'assistant', timestamp: new Date(Date.now() - 8000) },
    ]
};

export const chatApi = {
    getThreads: async (): Promise<ChatThread[]> => {
        return new Promise(resolve => setTimeout(() => resolve(mockThreads), 500));
    },
    getMessages: async (threadId: string): Promise<Message[]> => {
        return new Promise(resolve => setTimeout(() => resolve(mockMessages[threadId] || []), 500));
    },
    sendMessage: async (threadId: string, text: string): Promise<Message> => {
        return new Promise(resolve => setTimeout(() => resolve({
            id: Date.now().toString(),
            text,
            sender: 'user',
            timestamp: new Date()
        }), 500));
    },
    // Simulate bot reply
    getBotReply: async (threadId: string): Promise<Message> => {
        return new Promise(resolve => setTimeout(() => resolve({
            id: (Date.now() + 1).toString(),
            text: 'This is an automated reply. Our agents are currently offline.',
            sender: 'assistant',
            timestamp: new Date()
        }), 1500));
    }
};
