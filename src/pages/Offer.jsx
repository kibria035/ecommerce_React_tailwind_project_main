
import React from "react";
import {
    flaseproduct,
    offerImgproduct,
} from "../assets/data";

import Slider from "react-slick";

import {
    IoIosArrowBack,
    IoIosArrowForward,
} from "react-icons/io";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// ===============================
// Custom Next Arrow
// ===============================
export function SampleNextArrow({ onClick }) {
    return (
        <button
            onClick={onClick}
            className="absolute right-[-15px] top-1/2 z-20 
      flex h-12 w-12 -translate-y-1/2 items-center 
      justify-center rounded-full bg-white shadow-lg 
      text-black transition hover:bg-gray-100"
        >
            <IoIosArrowForward size={25} />
        </button>
    );
}

// ===============================
// Custom Previous Arrow
// ===============================
export function SamplePrevArrow({ onClick }) {
    return (
        <button
            onClick={onClick}
            className="absolute left-[-15px] top-1/2 z-20 
      flex h-12 w-12 -translate-y-1/2 items-center 
      justify-center rounded-full bg-white shadow-lg 
      text-black transition hover:bg-gray-100"
        >
            <IoIosArrowBack size={25} />
        </button>
    );
}

// ===============================
// Offer Banner Carousel
// ===============================
export const Offer = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,

        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };

    return (
        <section className="w-full py-8">
            <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">

                {/* Top Section */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

                    {/* Main Banner */}
                    <div className="overflow-hidden rounded-xl lg:col-span-8">
                        <img
                            src="/src/assets/falsh/banner-2.webp"
                            alt="Special Offer"
                            className="h-[250px] w-full object-cover sm:h-[300px] lg:h-[338px]"
                        />
                    </div>

                    {/* Flash Sale */}
                    <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-5 lg:col-span-4">

                        <h2 className="mb-6 text-2xl font-bold text-black sm:text-3xl">
                            Flash Sale
                        </h2>

                        <FlashSales />

                    </div>
                </div>

                {/* Bottom Offer Carousel */}
                <div className="mt-10">

                    <Slider {...settings}>
                        {offerImgproduct.map((product, index) => (
                            <div key={product.id || index} className="px-3">
                                <div className="overflow-hidden rounded-xl">

                                    <img
                                        src={product.image}
                                        alt="Offer Banner"
                                        className="h-[280px] w-full rounded-xl object-cover sm:h-[300px] lg:h-[328px]"
                                    />

                                </div>
                            </div>
                        ))}
                    </Slider>

                </div>

            </div>
        </section>
    );
};

// ===============================
// Flash Sale Component
// ===============================
export const FlashSales = () => {

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,
    };

    return (
        <div className="relative">

            <Slider {...settings}>

                {flaseproduct.map((product) => {

                    const available = product.qty - product.sold;

                    const soldPercentage =
                        product.qty > 0
                            ? Math.min(
                                (product.sold / product.qty) * 100,
                                100
                            )
                            : 0;

                    return (
                        <div key={product.id}>

                            {/* Product Card */}
                            <div className="flex min-h-[225px] overflow-hidden rounded-xl bg-gray-300">

                                {/* Product Image */}
                                <div className="flex w-2/5 items-center justify-center bg-gray-100">

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="h-full w-full object-contain"
                                    />

                                </div>

                                {/* Product Details */}
                                <div className="flex w-3/5 flex-col justify-center p-3 sm:p-4">

                                    <h3 className="line-clamp-2 text-lg font-medium text-black sm:text-xl">
                                        {product.name}
                                    </h3>

                                    <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                                        {product.desc}
                                    </p>

                                    {/* Price */}
                                    <div className="mt-5 flex flex-wrap items-center gap-4">

                                        <h3 className="text-xl font-bold text-black">
                                            ${product.dprice}.00
                                        </h3>

                                        <h3 className="text-base text-gray-500 line-through">
                                            ${product.price}.00
                                        </h3>

                                    </div>

                                </div>

                            </div>

                            {/* Sold and Available */}
                            <div className="mt-4">

                                <div className="flex items-center justify-between text-sm text-gray-600">

                                    <p>
                                        Sold : {product.sold}
                                    </p>

                                    <p>
                                        Available : {available}
                                    </p>

                                </div>

                                {/* Progress Bar */}
                                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200">

                                    <div
                                        className="h-full rounded-full bg-orange-500 transition-all duration-500"
                                        style={{
                                            width: `${soldPercentage}%`,
                                        }}
                                    />

                                </div>

                            </div>

                        </div>
                    );

                })}

            </Slider>

        </div>
    );
};
