import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';

interface NativeMapProps {
    style?: StyleProp<ViewStyle>;
    region: any;
    onRegionChangeComplete: any;
    onPress: any;
    markerCoordinate: any;
}

export default function NativeMap({ style }: NativeMapProps) {
    return (
        <View style={[style, styles.container]}>
            <Text style={styles.text}>Maps are not supported on the web version.</Text>
            <Text style={styles.subtext}>Please use a mobile device to select location.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F5F5F7',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#666',
    },
    subtext: {
        fontSize: 14,
        color: '#999',
        marginTop: 8,
    },
});
