import React, { createContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { products } from '../assets/data';

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const [search, setSearch] = useState('');
  const [cartItems, setCartItems] = useState({});
  const [billingToggle, setBillingToggle] = useState(true);
  const [shippingToggle, setShippingToggle] = useState(false);
  const [paymentToggle, setPaymentToggle] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [shippingInfo, setShippingInfo] = useState({ address: '', city: '', zip: '' });
  const [order, setOrder] = useState(null);  // <-- add order state here

  const navigate = useNavigate();

  // Filter products that are in the cart and add quantity info
  const cartDatas = products
    .filter(product => cartItems[product._id] > 0)
    .map(product => ({
      ...product,
      quantity: cartItems[product._id],
    }));


  const currency = '$';
  const delivery_charges = 20;

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      const itemInfo = products.find(product => product._id === itemId);
      if (!itemInfo) continue;
      for (const color in cartItems[itemId]) {
        totalAmount += itemInfo.price * cartItems[itemId][color];
      }
    }
    return totalAmount;
  };

  const cartData = products.flatMap(product => {
    const variants = cartItems[product._id];
    if (!variants) return [];
    return Object.entries(variants).map(([color, quantity]) => ({
      ...product,
      color,
      quantity,
    })).filter(item => item.quantity > 0);
  });

  const totalPrice = getCartAmount() + (getCartAmount() === 0 ? 0 : delivery_charges);

  const addToCart = (itemId, color) => {
    if (!color) {
      toast.error('Please select a color first.');
      return;
    }
    const updatedCart = { ...cartItems };
    if (!updatedCart[itemId]) {
      updatedCart[itemId] = {};
    }
    updatedCart[itemId][color] = (updatedCart[itemId][color] || 0) + 1;
    setCartItems(updatedCart);
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const itemId in cartItems) {
      for (const color in cartItems[itemId]) {
        totalCount += cartItems[itemId][color] || 0;
      }
    }
    return totalCount;
  };

  const updateQuantity = (itemId, color, quantity) => {
    const updatedCart = { ...cartItems };
    if (updatedCart[itemId]) {
      updatedCart[itemId][color] = quantity;
      setCartItems(updatedCart);
    }
  };

  const placeOrder = () => {
    const newOrder = {
      orderNumber: Math.floor(Math.random() * 1000000),
      paymentMethod,
      shippingInformation: shippingInfo,
      products: cartData,
      totalPrice,
    };
    setOrder(newOrder);
    setCartItems({}); // Clear cart
    navigate('/order');
  };

  const value = {
    navigate,
    products,
    search,
    setSearch,
    currency,
    delivery_charges,
    cartItems,
    setCartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    billingToggle,
    setBillingToggle,
    shippingToggle,
    setShippingToggle,
    paymentToggle,
    setPaymentToggle,
    paymentMethod,
    setPaymentMethod,
    shippingInfo,
    setShippingInfo,
    cartData,
    cartDatas,
    totalPrice,
    order,
    placeOrder,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;

