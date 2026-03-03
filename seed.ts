import { supabase } from './services/supabase';

const mockProducts = [
    {
        name: 'iPhone 17 Pro Max',
        base_price: 1199,
        description: 'The most advanced iPhone ever. A19 Pro chip. Titanium design.',
        image_url: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-finish-select-202409-6-9inch-deserttitanium?wid=5120&hei=2880&fmt=p-jpg&qlt=80&.v=1722543328224',
        variants: [
            { name: '256GB', type: 'Storage', price_modifier: 0 },
            { name: '512GB', type: 'Storage', price_modifier: 200 },
            { name: '1TB', type: 'Storage', price_modifier: 400 },
            { name: 'Desert Titanium', type: 'Color', price_modifier: 0 },
        ],
    },
    {
        name: 'iPhone 17 Pro',
        base_price: 999,
        description: 'Pro. Beyond. A19 Pro chip with 6-core GPU.',
        image_url: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-finish-select-202409-6-3inch-naturaltitanium?wid=5120&hei=2880&fmt=p-jpg&qlt=80&.v=1722543328456',
        variants: [
            { name: '128GB', type: 'Storage', price_modifier: 0 },
            { name: '256GB', type: 'Storage', price_modifier: 100 },
            { name: 'Natural Titanium', type: 'Color', price_modifier: 0 },
        ],
    }
];

async function seed() {
    console.log('🚀 Starting seed...');

    for (const productData of mockProducts) {
        const { variants, ...product } = productData;

        const { data: insertedProduct, error: pError } = await supabase
            .from('products')
            .insert(product)
            .select()
            .single();

        if (pError) {
            console.error(`❌ Error inserting product ${product.name}:`, pError.message);
            continue;
        }

        console.log(`✅ Inserted product: ${insertedProduct.name}`);

        const variantsToInsert = variants.map(v => ({
            ...v,
            product_id: insertedProduct.id
        }));

        const { error: vError } = await supabase
            .from('product_variants')
            .insert(variantsToInsert);

        if (vError) {
            console.error(`❌ Error inserting variants for ${product.name}:`, vError.message);
        } else {
            console.log(`✅ Inserted ${variants.length} variants for ${insertedProduct.name}`);
        }
    }

    console.log('✨ Seeding complete!');
}

seed();
