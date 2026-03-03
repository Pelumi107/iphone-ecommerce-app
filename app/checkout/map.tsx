import { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { Button } from '../../components/ui/Button';
import { useCheckout } from '../../context/CheckoutContext';
import { Colors } from '../../constants/Colors';
import NativeMap from '../../components/ui/NativeMap';

export default function MapScreen() {
    const router = useRouter();
    const { setLocation } = useCheckout();

    const [region, setRegion] = useState({
        latitude: 37.78825,
        longitude: -122.4324,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    });

    const [marker, setMarker] = useState({ latitude: 37.78825, longitude: -122.4324 });
    const [loading, setLoading] = useState(true);
    const [permissionError, setPermissionError] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            try {
                let { status } = await Location.requestForegroundPermissionsAsync();
                if (status !== 'granted') {
                    setPermissionError('Permission to access location was denied');
                    setLoading(false);
                    return;
                }

                let location = await Location.getCurrentPositionAsync({});
                const newRegion = {
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01,
                };
                setRegion(newRegion);
                setMarker({ latitude: location.coords.latitude, longitude: location.coords.longitude });
            } catch (e) {
                console.warn(e);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const handleConfirm = () => {
        setLocation({
            latitude: marker.latitude,
            longitude: marker.longitude,
            address: 'Selected on Map', // Mock reverse geocoding
        });
        router.back();
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={Colors.light.tint} />
                <Text style={{ marginTop: 10 }}>Locating...</Text>
            </View>
        );
    }

    if (permissionError) {
        return (
            <View style={styles.center}>
                <Text>{permissionError}</Text>
                <Button title="Go Back" onPress={() => router.back()} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <NativeMap
                style={styles.map}
                region={region}
                onRegionChangeComplete={setRegion}
                onPress={(e: any) => setMarker(e.nativeEvent.coordinate)}
                markerCoordinate={marker}
            />

            <View style={styles.footer}>
                <Text style={styles.hint}>Tap or drag to select location</Text>
                <Button title="Confirm Location" onPress={handleConfirm} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        left: 20,
        right: 20,
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    hint: {
        textAlign: 'center',
        marginBottom: 10,
        color: '#666',
    }
});
