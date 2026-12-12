import { getAllProducts } from '@/lib/api/getProduct';
import React from 'react';

const AllProducts = async() => {
    const data = await getAllProducts()
    console.log(data)
    return (

        <div>
            
        </div>
    );
};

export default AllProducts;