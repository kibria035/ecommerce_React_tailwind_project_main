
import React from "react";

import AppImg from "/src/assets/products/app-store.svg";
import playImg from "/src/assets/products/play-store.svg";
import Img from "/src/assets/products/app2.webp";

export const ProductApp = () => {
    return (
        <section className="w-full px-4 py-8 sm:px-6 lg:px-8 ">

            {/* Main Container */}
            <div
                className="relative mx-auto flex max-w-[1700px] 
        min-h-[420px] overflow-hidden rounded-xl 
         bg-gray-200 px-6 sm:px-10 lg:px-16"
            >

                {/* Background Decoration */}
                <div
                    className="pointer-events-none absolute inset-0 opacity-40"
                    style={{
                        backgroundImage: `
              repeating-radial-gradient(
                ellipse at 15% 15%,
                transparent 0px,
                transparent 45px,
                #e5e5e5 46px,
                transparent 48px,
                transparent 85px
              )
            `,
                    }}
                />

                {/* Left Content */}
                <div
                    className="relative z-10 flex w-full flex-col 
          justify-center py-12 lg:w-[60%] lg:py-16"
                >

                    {/* App Title */}
                    <h3 className="mb-5 text-2xl font-semibold 
          text-black sm:text-3xl">
                        The ChawkBazar App
                    </h3>

                    {/* Main Heading */}
                    <h1
                        className="max-w-[750px] text-4xl font-normal 
            leading-tight tracking-tight text-black
            sm:text-5xl lg:text-[60px] lg:leading-[1.25]"
                    >
                        Share Your{" "}
                        <span className="font-bold">
                            Ideas
                        </span>{" "}
                        & Shop Endless{" "}
                        <span className="font-bold">
                            Inspiration
                        </span>
                    </h1>

                    {/* App Download Buttons */}
                    <div className="mt-10 flex flex-wrap items-center gap-5">

                        {/* App Store */}
                        <a
                            href="#"
                            className="inline-flex transition duration-300 
              hover:-translate-y-1"
                        >
                            <img
                                src={AppImg}
                                alt="Download on the App Store"
                                className="h-[60px] w-auto object-contain"
                            />
                        </a>

                        {/* Google Play */}
                        <a
                            href="#"
                            className="inline-flex transition duration-300 
              hover:-translate-y-1"
                        >
                            <img
                                src={playImg}
                                alt="Get it on Google Play"
                                className="h-[60px] w-auto object-contain"
                            />
                        </a>

                    </div>

                </div>

                {/* Right Phone Image */}
                <div
                    className="relative hidden w-[40%] items-end 
          justify-center lg:flex"
                >

                    <img
                        src={Img}
                        alt="ChawkBazar Mobile App"
                        className="relative z-10 h-[530px] max-w-none 
            object-contain object-bottom"
                    />

                </div>

            </div>

            {/* Mobile Phone Image */}
            <div className="mt-8 flex justify-center lg:hidden">
                <img
                    src={Img}
                    alt="ChawkBazar Mobile App"
                    className="h-auto max-h-[480px] w-auto max-w-full 
          object-contain"
                />
            </div>

        </section>
    );
};

export default ProductApp;
