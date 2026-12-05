
import React from 'react';
import Item from '../components/Item';

const ProductDisplay = ({ products, category }) => {

    return (
        <section className='max-padd-container pt-10' id='shop'>

            {/* Heading */}
            <div className='flexBetween pb-10'>
                <h4 className='text-4xl font-extrabold leading-none font-ace flex flex-col'>
                    <span className='medium-16'>See</span>
                    Products
                </h4>
            </div>

            {/* Product Grid */}
            <div className='grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 gap-y-6'>

                {products.length > 0 ? (

                    products.map((product) => (
                        <div key={product._id}>
                            <Item product={product} />
                        </div>
                    ))

                ) : (

                    <p className='col-span-full py-10 text-center text-gray-500'>
                        No products found for selected filter.
                    </p>

                )}

            </div>

        </section>
    );
};

export default ProductDisplay;

