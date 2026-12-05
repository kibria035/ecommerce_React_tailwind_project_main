import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';

const Order = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    setCartItems,
    shippingInfo,
    paymentMethod,
    cartData,
    currency,
    delivery_charges
  } = useContext(ShopContext);

  const [order, setOrder] = useState(null);
  
//   const delivery_charges = 5; // fixed shipping charge (snake_case now)

  // Calculate subtotal correctly
  const getCartSubtotal = () => {
    return cartData.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };
  // const totalAmount = cartData.reduce((total, item) => {
  //   const product = products.find(p => p._id === item._id);
  //   const key = `${item._id} - ${item.color}`;
  //   const quantity = quantities[key] || 1;
  //   return total + product.price * quantity;
  // }, 0);
  
  useEffect(() => {
    if (cartData.length === 0) {
      navigate('/cart');
    } else {
      const subtotal = getCartSubtotal();
      const total = subtotal + delivery_charges;

      setOrder({
        orderNumber: Math.floor(Math.random() * 1000000),
        paymentMethod,
        shippingInformation: shippingInfo,
        products: cartData,
        subtotal,
        delivery_charges, // use snake_case here
        total,
      });

      // Clear cart after slight delay
      setTimeout(() => {
        setCartItems({});
      }, 2000);
    }
    // eslint-disable-next-line
  }, []);

  if (!order) return null;

  return (
    <section className="max-padd-container py-10">
      <Title title1="Order" title2="Confirmation" title1Styles="h3" paraStyles="!block" />

      <div className="flex flex-col gap-10 mt-8">
        <div className="bg-white p-6 rounded-xl shadow space-y-8">
          <h2 className="text-2xl font-semibold text-green-600">Thank you for your order!</h2>
          <p className="text-gray-600">
            Your order has been successfully placed. You will receive an email confirmation shortly.
          </p>

          {/* Order Details */}
          <div className="border rounded-lg p-6 bg-primary space-y-8">

            {/* Order Summary */}
            <div>
              <h4 className="text-lg font-semibold mb-2">Order Summary</h4>
              <div className="space-y-1 text-gray-700">
                <p><span className="font-medium">Order Number:</span> #{order.orderNumber}</p>
                <p><span className="font-medium">Payment Method:</span> {order.paymentMethod?.toUpperCase() || 'N/A'}</p>
              </div>
            </div>

            {/* Shipping Information */}
            <div>
              <h4 className="text-lg font-semibold mb-2">Shipping Information</h4>
              <div className="space-y-1 text-gray-700">
                <p>{order.shippingInformation?.address || 'N/A'}</p>
                <p>{order.shippingInformation?.city || 'N/A'}</p>
                <p>{order.shippingInformation?.zip || 'N/A'}</p>
              </div>
            </div>

            {/* Products Ordered */}
            <div>
              <h4 className="text-lg font-semibold mb-2">Products Ordered</h4>
              <div className="space-y-4">
                {order.products.map((product) => (
                  <div key={product.id} className="flex items-center justify-between bg-white p-4 rounded shadow-sm">
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-16 h-16 object-contain rounded"
                      />
                      <div>
                        <p className="font-medium">{product.title} × {product.quantity}</p>
                        <p className="text-sm text-gray-500">
                          Price per item: {currency}{product.price.toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-500">
                          Total: {currency}{(product.price * product.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Total Price Section */}
            {/* <div className="space-y-2">
              <div className="flex justify-between items-center">
                <p className="text-gray-600">Subtotal:</p>
                <p className="text-gray-900">{currency}{order.subtotal.toFixed(2)}</p>
              </div>

              <div className="flex justify-between items-center"> 
                <p className="text-gray-600">Shipping Fee:</p>
                <p className="text-gray-900">
                  {currency}
                  {(totalAmount >= 500 ? 0 : order.delivery_charges).toFixed(2)}
                </p>
              </div>
              
              <div className="flex justify-between items-center">
                <p className="text-gray-600">Shipping Fee:</p>
                <p className="text-gray-900">{currency}{order.delivery_charges.toFixed(2)}</p> 
              </div>
              <div className="flex justify-between items-center font-semibold">
                <p>Total:</p>
                <p>{currency}{order.total.toFixed(2)}</p>
              </div> 
            </div> */}
        <div className="space-y-2"> 
                {/* Subtotal */}
                <div className="flex justify-between items-center">
                  <p className="text-gray-600">Subtotal:</p>
                  <p className="text-gray-900">{currency}{order.subtotal.toFixed(2)}</p>
                </div>

                {/* Shipping Fee: Free if subtotal >= $500 */}
                <div className="flex justify-between items-center"> 
                  <p className="text-gray-600">Shipping Fee:</p>
                  <p className="text-gray-900">
                    {currency}
                    {(order.subtotal >= 500 ? 0 : delivery_charges).toFixed(2)}
                  </p>
                </div>

                {/* Total = Subtotal + Shipping Fee */}
                <div className="flex justify-between items-center font-semibold">
                  <p>Total:</p>
                  <p>
                    {currency}
                    {(order.subtotal + (order.subtotal >= 500 ? 0 : delivery_charges)).toFixed(2)}
                  </p>
                </div> 
              </div>



          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              type="button"
              className="btn-secondary bg-green-500 hover:bg-green-600 text-white "
            >
              Order Tracking
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn-secondary bg-red-500 hover:bg-red-600 text-white "
            >
              Continue Shopping
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Order;

