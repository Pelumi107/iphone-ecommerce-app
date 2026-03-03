import { ProductVariant } from './types';

export interface Order {
    id: string;
    date: string;
    total: number;
    status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
    items: {
        productName: string;
        variantName: string;
        quantity: number;
        price: number;
    }[];
}

const mockOrders: Order[] = [
    {
        id: 'ord_123',
        date: '2023-10-25',
        total: 1299,
        status: 'Delivered',
        items: [
            { productName: 'iPhone 15 Pro', variantName: '256GB - Natural Titanium', quantity: 1, price: 1299 }
        ]
    },
    {
        id: 'ord_124',
        date: '2023-11-02',
        total: 49,
        status: 'Shipped',
        items: [
            { productName: 'MagSafe Case', variantName: 'Clear', quantity: 1, price: 49 }
        ]
    }
];

export const ordersApi = {
    getOrders: async (): Promise<Order[]> => {
        return new Promise(resolve => setTimeout(() => resolve(mockOrders), 800));
    },
    getOrderById: async (id: string): Promise<Order | undefined> => {
        return new Promise(resolve => setTimeout(() => resolve(mockOrders.find(o => o.id === id)), 500));
    }
};
