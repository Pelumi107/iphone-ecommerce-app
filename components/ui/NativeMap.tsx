import MapView, { Marker, Region, MapPressEvent } from 'react-native-maps';
import { ViewStyle, StyleProp } from 'react-native';

interface NativeMapProps {
    style?: StyleProp<ViewStyle>;
    region: Region;
    onRegionChangeComplete: (region: Region) => void;
    onPress: (e: MapPressEvent) => void;
    markerCoordinate: { latitude: number; longitude: number };
}

export default function NativeMap({ style, region, onRegionChangeComplete, onPress, markerCoordinate }: NativeMapProps) {
    return (
        <MapView
            style={style}
            region={region}
            onRegionChangeComplete={onRegionChangeComplete}
            onPress={onPress}
        >
            <Marker coordinate={markerCoordinate} draggable onDragEnd={(e) => onPress(e as any)} />
        </MapView>
    );
}
