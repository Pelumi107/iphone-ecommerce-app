export interface User {
    id: string;
    email: string;
    name: string;
    role: 'admin' | 'user';
}

export interface AuthResponse {
    user: User;
    token: string;
}

export interface ProductVariant {
    id: string;
    name: string;
    type: 'Storage' | 'Color';
    priceModifier: number;
    inStock: boolean;
}

export interface Product {
    id: string;
    name: string;
    basePrice: number;
    description: string;
    image: any; // URL or local asset require()
    variants: ProductVariant[];
}
