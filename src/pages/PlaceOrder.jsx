import React, { useContext } from 'react';
import { FaAngleUp, FaAngleDown } from 'react-icons/fa';
import Title from '../components/Title';
import { ShopContext } from '../context/ShopContext';

const PlaceOrder = () => {
  const {
    cartData,
    shippingInfo,
    setShippingInfo,
    billingToggle,
    setBillingToggle,
    shippingToggle,
    setShippingToggle,
    paymentToggle,
    setPaymentToggle,
    paymentMethod,
    setPaymentMethod,
    currency,
    delivery_charges,
    getCartAmount,
    totalPrice,
    navigate
  } = useContext(ShopContext);

  return (
    <section className="max-padd-container py-10">
      <Title title1="Place" title2="Order" title1Styles="h3" paraStyles="!block" />

      <div className="flex flex-col md:flex-row gap-10 mt-8">
        {/* Left Side */}
        <div className="w-full md:w-2/3 space-y-6">
          {/* Billing Information */}
          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flexBetween cursor-pointer" onClick={() => setBillingToggle(!billingToggle)}>
              <h4 className="h4 mb-2">Billing Information</h4>
              {billingToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            {billingToggle && (
                <div className="space-y-3 p-3  bg-gray-100 rounded-lg">
                <div className="flex gap-2">
                <input type="text" className="px-3 py-2 input-field w-1/2" placeholder="Enter Name" />
                <input type="email" className="input-field w-1/2 px-3 py-2" placeholder="Enter Email" />
                </div>
                <div className="flex gap-2">
                <input type="text" className="input-field w-1/2 px-3 py-2" placeholder="Enter Phone" />
                </div>
              </div>
            )}
          </div>

          {/* Shipping Information */}
          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flexBetween cursor-pointer" onClick={() => setShippingToggle(!shippingToggle)}>
              <h4 className="h4 mb-2">Shipping Information</h4>
              {shippingToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            {shippingToggle && (
               <div className="space-y-3 p-3  bg-gray-100 rounded-lg">
                 <div className="flex gap-2">
                <input
                  type="text"
                  className="w-full px-3 py-2"
                  placeholder="Enter Address"
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                />
                </div>
                <div className="flex gap-2">
                <input
                  type="text"
                  className="input-field w-1/2 px-3 py-2"
                  placeholder="Enter City"
                  value={shippingInfo.city}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                />
                <input
                  type="text"
                  className="input-field w-1/2 px-3 py-2"
                  placeholder="Enter Zip Code"
                  value={shippingInfo.zip}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, zip: e.target.value })}
                />
                </div>
              </div>
            )}
          </div>

          {/* Payment Information */}
          <div className="bg-white p-4 rounded-xl shadow">
            <div className="flexBetween cursor-pointer" onClick={() => setPaymentToggle(!paymentToggle)}>
              <h4 className="h4 mb-2">Payment Method</h4>
              {paymentToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            {paymentToggle && (
              <div className="space-y-4 mt-4">
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  <label className="ml-2 text-gray-600">Cash on Delivery</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <label className="ml-2 text-gray-600">Debit Card</label>
                </div>

                {paymentMethod === "card" && (
                  <div className="space-y-3 p-3  bg-gray-100 rounded-lg">
                    <div className="flex gap-2">
                    <input type="text" className="input-field w-1/2 px-3 py-2" placeholder="Card Number" />
                    <input type="text" className="input-field w-1/2 px-3 py-2" placeholder="Card Holder Name" />
                    </div>
                    <div className="flex gap-2">
                      <input type="text" className="input-field w-1/2 px-3 py-2" placeholder="MM/YY" />
                      <input type="text" className="input-field w-1/2 px-3 py-2" placeholder="CVV" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/3 bg-white p-6 rounded-xl shadow">
          <h4 className="h4 mb-4">Order Summary</h4>
{/* 
         <div className="space-y-4">
            {cartData.map((product, i) => (
              <div key={i} className="flex justify-between">
                <div className="flex gap-3 items-center">
                  <img src={product.image[0]} alt="product-img" className="w-16 h-16 rounded object-cover" />
                  <div>
                    <h5 className="h5">{product.name}</h5>
                    <p className="text-gray-500 text-xs">{product.color}</p>
                    <p className="text-sm text-gray-600">{currency}{product.price} x {product.quantity}</p>
                  </div>
                </div>
              </div> 
            ))}
          </div> */}

<div className="space-y-4"> 
  {cartData.map((product, i) => (
    <div key={i} className="flex justify-between">
      <div className="flex gap-3 items-center">
        <img src={product.image[0]} alt="product-img" className="w-16 h-16 rounded object-cover" />
        <div>
          <h5 className="h5">{product.name}</h5>
          <p className="text-gray-500 text-xs">{product.color}</p>
          <p className="text-sm text-gray-600">
            {currency}{product.price.toFixed(2)} x {product.quantity}
          </p>
          <p className="text-gray-900">
            {currency}{(product.price * product.quantity).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  ))}

  {/* Total Amount */}
  <div className="flex justify-between border-t pt-4 mt-4">
    <span className="font-semibold text-gray-700">Total</span>
    <span className="font-semibold text-gray-800">
      {currency}
      {cartData.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)}
    </span>
  </div>
</div>

<hr className="my-4" />

{/* Price Summary Section */}
<div className="space-y-2">
  <div className="flexBetween">
    <p className="text-gray-600">Subtotal:</p>
    <p className="text-gray-900">{currency}{getCartAmount().toFixed(2)}</p>
  </div>

  {/* Conditional Shipping Fee: Free if subtotal >= 500 */}
  <div className="flexBetween">
    <p className="text-gray-600">Shipping Fee:</p>
    <p className="text-gray-900">
      {currency}
      {(getCartAmount() >= 500 ? 0 : delivery_charges).toFixed(2)}
    </p>
  </div>

  {/* Final Total */}
  <div className="flexBetween font-semibold">
    <p>Total:</p>
    <p>
      {currency}
      {(getCartAmount() + (getCartAmount() >= 500 ? 0 : delivery_charges)).toFixed(2)}
    </p>
  </div>


          </div>

          <button type="button" className="btn-secondary mt-6 w-full" onClick={() => navigate('/order')}>
            Place Order
          </button>
        </div>
      </div>
    </section>
  );
};

export default PlaceOrder;
