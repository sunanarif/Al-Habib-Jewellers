import ProductCard from '@/Component/Sheared/ProductCard';
import { getAllProducts } from '@/lib/api/getProduct';
import React from 'react';

const AllProducts = async() => {
    const products = await getAllProducts()
    
    return (
        <div className='grid grid-cols-1 md:grid-cols-4 gap-3 mt-12'>
            {products.map((product,indx) => <ProductCard key={indx} product={product}></ProductCard>)}
        </div>
    );
};

export default AllProducts;