import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ProductVariant } from '../../services/api/types';
import { Colors } from '../../constants/Colors';

interface VariantSelectorProps {
    variants: ProductVariant[];
    selectedVariant: ProductVariant | null;
    onSelect: (variant: ProductVariant) => void;
}

export function VariantSelector({ variants, selectedVariant, onSelect }: VariantSelectorProps) {
    // Group by type
    const storageVariants = variants.filter(v => v.type === 'Storage');
    const colorVariants = variants.filter(v => v.type === 'Color');

    const renderGroup = (title: string, items: ProductVariant[]) => (
        <View style={styles.group}>
            <Text style={styles.groupTitle}>{title}</Text>
            <View style={styles.options}>
                {items.map(v => (
                    <TouchableOpacity
                        key={v.id}
                        style={[
                            styles.option,
                            selectedVariant?.id === v.id && styles.selectedOption,
                            !v.inStock && styles.disabledOption
                        ]}
                        onPress={() => onSelect(v)}
                        disabled={!v.inStock}
                    >
                        <Text style={[
                            styles.optionText,
                            selectedVariant?.id === v.id && styles.selectedOptionText,
                            !v.inStock && styles.disabledOptionText
                        ]}>
                            {v.name}
                        </Text>
                        {v.priceModifier > 0 && (
                            <Text style={[styles.priceMod, selectedVariant?.id === v.id && styles.selectedOptionText]}>
                                +${v.priceModifier}
                            </Text>
                        )}
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    return (
        <View>
            {storageVariants.length > 0 && renderGroup('Storage', storageVariants)}
            {colorVariants.length > 0 && renderGroup('Finish', colorVariants)}
        </View>
    );
}

const styles = StyleSheet.create({
    group: {
        marginBottom: 20,
    },
    groupTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 10,
        color: '#666',
    },
    options: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    option: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E5EA',
        backgroundColor: '#fff',
        minWidth: 80,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectedOption: {
        borderColor: Colors.light.tint,
        backgroundColor: '#F0F8FF',
    },
    disabledOption: {
        opacity: 0.5,
        backgroundColor: '#F2F2F7',
    },
    optionText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
    },
    selectedOptionText: {
        color: Colors.light.tint,
        fontWeight: '600',
    },
    disabledOptionText: {
        color: '#999',
    },
    priceMod: {
        fontSize: 10,
        marginTop: 2,
        color: '#666',
    }
});
