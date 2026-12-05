
import React from 'react';
import Slider from 'react-slick';
import { categories } from '../assets/data';

import {
    IoIosArrowBack,
    IoIosArrowForward,
} from 'react-icons/io';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Search from '../components/Search';

// Previous Arrow
const SamplePrevArrow = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="absolute -left-4 top-1/2 z-20 flex h-12 w-12
            -translate-y-1/2 items-center justify-center rounded-full
            bg-white text-black shadow-lg transition hover:bg-gray-100"
        >
            <IoIosArrowBack size={26} />
        </button>
    );
};

// Next Arrow
const SampleNextArrow = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="absolute -right-4 top-1/2 z-20 flex h-12 w-12
            -translate-y-1/2 items-center justify-center rounded-full
            bg-white text-black shadow-lg transition hover:bg-gray-100"
        >
            <IoIosArrowForward size={26} />
        </button>
    );
};

// Categories Component
const Categories = ({ category, setCategory }) => {

    const settings = {
        dots: false,
        infinite: categories.length > 5,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: true,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,

        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 4,
                },
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 500,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };

    return (
        <section className="w-full py-6">

            <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">




                {/* Category Slider */}
                <div className="relative category-slider">

                    <Slider {...settings}>

                        {categories.map((product, index) => (

                            <div key={product.id || index} className="px-3">

                                {/* Category Card */}
                                <button
                                    type="button"
                                    onClick={() => setCategory(product.name)}
                                    className={`flex h-[150px] w-full items-center gap-5
                                    rounded-xl px-5 py-5 transition duration-300
                                    ${category === product.name
                                            ? 'bg-black text-white'
                                            : 'bg-gray-100 hover:bg-gray-200'
                                        }`}
                                >

                                    {/* Category Image */}
                                    <div className="flex w-1/2 shrink-0 items-center justify-center">

                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-16 w-16 object-contain sm:h-[75px] sm:w-[75px]"
                                        />

                                    </div>

                                    {/* Category Details */}
                                    <div className="min-w-0 flex-1 text-left">

                                        <h3 className="text-lg font-medium sm:text-xl">
                                            {product.name}
                                        </h3>

                                        <p className="whitespace-pre-line text-sm leading-5 sm:text-base">
                                            {product.description}
                                        </p>

                                    </div>

                                </button>

                            </div>

                        ))}

                    </Slider>

                </div>

            </div >

        </section >
    );
};

export default Categories;
