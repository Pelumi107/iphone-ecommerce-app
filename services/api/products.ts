import { supabase } from '../supabase';
import { Product } from './types';

export const productsApi = {
    getProducts: async (): Promise<Product[]> => {
        const { data, error } = await supabase
            .from('products')
            .select(`
                *,
                variants:product_variants(*)
            `)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching products:', error);
            // Fallback for development if table doesn't exist yet
            return [];
        }

        return data as Product[];
    },

    getProductById: async (id: string): Promise<Product | undefined> => {
        const { data, error } = await supabase
            .from('products')
            .select(`
                *,
                variants:product_variants(*)
            `)
            .eq('id', id)
            .single();

        if (error) {
            console.error(`Error fetching product ${id}:`, error);
            return undefined;
        }

        return data as Product;
    },
};
