
import React, { useState, useEffect, useContext } from 'react';
import { useLocation } from 'react-router-dom';

import Categories from './Categories';
import ProductDisplay from '../components/ProductDisplay';
import Search from '../components/Search';

import { ShopContext } from '../context/ShopContext';
import Breadcrums from '../components/Breadcrums';

const CategoryShop = () => {

    const { products, search } = useContext(ShopContext);

    // Get Selected Category From Navigation
    const location = useLocation();

    const selectedCategory = location.state?.category || 'all';

    // Category State
    const [category, setCategory] = useState(selectedCategory);

    // Update category when navigation state changes
    useEffect(() => {
        setCategory(location.state?.category || 'all');
    }, [location.state]);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    // Filter Products
    const filteredProducts = products.filter((product) => {

        const matchesCategory =
            category === 'all' ||
            product.category === category;

        const matchesSearch =
            product.name.toLowerCase().includes(search.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    // Total Pages
    const totalPages = Math.ceil(
        filteredProducts.length / itemsPerPage
    );

    // Paginated Products
    const startIndex = (currentPage - 1) * itemsPerPage;

    const paginatedProducts = filteredProducts.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    // Reset Page
    useEffect(() => {
        setCurrentPage(1);
    }, [category, search]);

    // Previous Page
    const handlePrevious = () => {
        setCurrentPage((prev) => Math.max(prev - 1, 1));
    };

    // Next Page
    const handleNext = () => {
        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
    };

    return (
        <section className='max-padd-container pt-16' id='shop'>

            <Breadcrums
                className='bg-gray-400 mb-16 w-full'
                paths={[
                    { name: "CategoryShop", link: "/categoryshop" }
                ]}
                title="CategoryShop"
            />

            {/* Heading and Search */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-primary p-4 pt-2 pl-6 lg:pl-12 mb-2">

                <h1 className="text-2xl font-bold text-black sm:text-3xl">
                    {category === 'all' ? 'Browse Categories' : category}
                </h1>

                <div className="w-full sm:w-auto">
                    <Search />
                </div>

            </div>

            {/* Categories */}
            <Categories
                category={category}
                setCategory={setCategory}
            />

            {/* Products */}
            <ProductDisplay
                products={paginatedProducts}
                category={category}
            />

            {/* Pagination */}
            {totalPages > 1 && (

                <div className="flexCenter flex-wrap gap-4 mt-10 mb-10">

                    <button
                        disabled={currentPage === 1}
                        onClick={handlePrevious}
                        className={`btn-secondary !py-1 !px-3 ${currentPage === 1
                                ? 'opacity-50 cursor-not-allowed'
                                : ''
                            }`}
                    >
                        Previous
                    </button>

                    {Array.from(
                        { length: totalPages },
                        (_, index) => (
                            <button
                                key={index + 1}
                                onClick={() => setCurrentPage(index + 1)}
                                className={`btn-light !py-1 !px-3 ${currentPage === index + 1
                                        ? '!bg-tertiary text-white'
                                        : ''
                                    }`}
                            >
                                {index + 1}
                            </button>
                        )
                    )}

                    <button
                        disabled={currentPage === totalPages}
                        onClick={handleNext}
                        className={`btn-secondary !py-1 !px-3 ${currentPage === totalPages
                                ? 'opacity-50 cursor-not-allowed'
                                : ''
                            }`}
                    >
                        Next
                    </button>

                </div>
            )}

        </section>
    );
};

export default CategoryShop;
