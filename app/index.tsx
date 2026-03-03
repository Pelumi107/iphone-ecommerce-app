import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { useState, useEffect } from 'react';

export default function Index() {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        // Small delay to ensure the root layout navigator has mounted
        const timer = setTimeout(() => setReady(true), 50);
        return () => clearTimeout(timer);
    }, []);

    if (!ready) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#007AFF" />
            </View>
        );
    }

    return <Redirect href="/(auth)/login" />;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
});
