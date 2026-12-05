import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import NewArrivals from '../components/NewArrivals';
import PopularProducts from '../components/PopularProducts';
import Banner from '../components/Banner';
import About from '../components/About';
import Blog from '../components/Blog';
import Category from '../components/Category';
import CategoryShop from '../pages/CategoryShop';
// import Category from './Categories';
//import Offer from './Offer';
import NewsLetter from '../components/NewsLetter';
import { Offer } from './offer';
import ProductApp from './ProductApp';
import Newproducts from '../components/Newproducts';
const Home = () => {
  return (
    <>
      <Hero />
      <Category />
      <Features />
      <Newproducts />
      <NewArrivals />
      <PopularProducts />
      <Banner />
      <Offer />
      < About />
      <Blog />
      <NewsLetter />
      <ProductApp />

    </>
  )
}

export default Home