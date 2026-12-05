import React, { useContext, useEffect, useState } from "react";
import { products } from "../assets/data";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import ProductDescription from "../components/ProductDescription";
import ProductFeatures from "../components/ProductFeatures";
import RelatedProducts from "../components/RelatedProducts";
import {
  FaHeartPulse,
  FaStar,
  FaStarHalfStroke,
  FaTruckFast,
} from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";
import { TbShoppingBagPlus } from "react-icons/tb";
import Breadcrums from "../components/Breadcrums";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [product, SetProduct] = useState(null);
  const [image, SetImage] = useState("");
  const [color, SetColor] = useState("");

  const fetchProductData = async () => {
    const selectedProduct = products.find((item) => item._id === productId);
    if (selectedProduct) {
      SetProduct(selectedProduct);
      SetImage(selectedProduct.image[0]);
      //   console.log(selectedProduct);
    }
  };
  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  if (!product) {
    return <div>...Loading</div>;
  }


  return (
    <div>
      <div className="max-padd-container">

        <Breadcrums
          paths={[
            { name: "Collection", link: "/collection" }
          ]}
          title={product.name}
        />
        {/* Product  Data */}
        <div className="flex gap-10 flex-col xl:flex-row rounded-2xl p-3 mb-6">
          {/* Image */}
          <div className="flex flex-1 gap-x-2 max-x-2 max-w-[477px]">
            <div className="flex-1 flexCenter flex-col gap-[7px] flex-wrap">
              {product.image.map((item, i) => (
                <img
                  key={i}
                  src={item}
                  alt="productImg"
                  className="object-cover aspect-square rounded-lg"
                />
              ))}
            </div>
            <div className="flex-[4] flex">
              <img src={image} alt="productImg" className="rouded-xl" />
            </div>
          </div>
          {/* product info */}
          <div className="flex-[1.5] rounded-2xl px-5 py-3 bg-primary">
            <h3 className="h3 leadinf-none">{product.name}</h3>
            {/* Ratting && price */}
            <div className="flex items-baseline gap-x-5">
              <div className="flex items-center gap-x-2 text-secondary">
                <div className="flex gap-x-2 ">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStarHalfStroke />
                </div>
                <span className="medium-14">(122)</span>
              </div>
            </div>
            <h4 className="h4 my-2">
              {currency}
              {product.price}.00
            </h4>
            <p className="max-w-[555px]">{product.description}</p>
            <div className="flex flex-col gap-4 my-4 mb-5">
              <div className="flex gap-2">
                {[...product.colors].map((item, i) => (
                  <button
                    key={i}
                    onClick={() => SetColor(item)}
                    className={`h-9 w-9 rounded-full flexCenter ring-1 ring-slate-900/50`}
                    style={{ background: item }}
                  >
                    {item === color ? (
                      <FaCheck
                        className={
                          item === "White" ? "text-black" : "text-white"
                        }
                      />
                    ) : (
                      <></>
                    )}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-x-4">
              <button
                onClick={() => addToCart(product._id, color)}
                className="btn-secondary !rounded-lg sm:w-1/2 flexCenter gap-x-2 capitalize"
              >
                Add to Cart
                <TbShoppingBagPlus />
              </button>
              <button className="btn-white !rounded-lg text-xl !py-3.5">
                <FaHeartPulse className="text-red-600 " />
              </button>
            </div>
            <div className="flex items-center gap-x-2 mt-3">
              <FaTruckFast className="text-2xl" />
              <span className="medium-14">
                Free Delivery on order over $500
              </span>
            </div>
            <hr className="my-3 w-2/3" />
            <div className="mt-2 flex flex-col gap-1 text-gray-30 text-[14px]">
              <p>Authenticy You Can Trust</p>
              <p>Enjoy Cash on Delivery for Your Convenience</p>
              <p>Esay Return And Exchanges within 7 days</p>
            </div>
          </div>
        </div>
        <ProductDescription />
        <ProductFeatures />
        <RelatedProducts category={product.category} />
      </div>
    </div>
  );
};

export default Product;
