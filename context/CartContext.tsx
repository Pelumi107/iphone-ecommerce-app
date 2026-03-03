import { createContext, useContext, useState, ReactNode } from 'react';
import { Product, ProductVariant } from '../services/api/types';

export interface CartItem {
    id: string; // unique ID for cart item (productID + variantID)
    product: Product;
    variant: ProductVariant;
    quantity: number;
}

interface CartContextType {
    items: CartItem[];
    addToCart: (product: Product, variant: ProductVariant) => void;
    removeFromCart: (itemId: string) => void;
    updateQuantity: (itemId: string, delta: number) => void;
    total: number;
    itemCount: number;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);

    const addToCart = (product: Product, variant: ProductVariant) => {
        const itemId = `${product.id}-${variant.id}`;

        setItems(current => {
            const existing = current.find(i => i.id === itemId);
            if (existing) {
                return current.map(i =>
                    i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i
                );
            }
            return [...current, { id: itemId, product, variant, quantity: 1 }];
        });
    };

    const removeFromCart = (itemId: string) => {
        setItems(current => current.filter(i => i.id !== itemId));
    };

    const updateQuantity = (itemId: string, delta: number) => {
        setItems(current => {
            return current.map(i => {
                if (i.id === itemId) {
                    const newQty = Math.max(0, i.quantity + delta);
                    return { ...i, quantity: newQty };
                }
                return i;
            }).filter(i => i.quantity > 0);
        });
    };

    const clearCart = () => setItems([]);

    const total = items.reduce((sum, item) => {
        const price = item.product.basePrice + item.variant.priceModifier;
        return sum + (price * item.quantity);
    }, 0);

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, total, itemCount, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}
