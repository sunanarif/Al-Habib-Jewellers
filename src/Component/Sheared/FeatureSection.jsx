import { getFeaureProducts } from '@/lib/api/getProduct';
import React from 'react';
import ProductCard from './ProductCard';

const FeatureSection = async () => {
    const products = await getFeaureProducts()
    return (
        <div className=''>
            <h3 className='font-bold text-[2rem] my-4'>New Arrival</h3>
            <div className='grid grid-cols-1 md:grid-cols-4 gap-3 '>
                {products.map((product, indx) => <ProductCard key={indx} product={product}></ProductCard>)}
            </div>
        </div>
    );
};

export default FeatureSection;