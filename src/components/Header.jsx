
import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import Navbar from './Navbar';

import { FaBars, FaBarsStaggered } from 'react-icons/fa6';
import { RiUserLine } from 'react-icons/ri';

import { ShopContext } from '../context/ShopContext';

const Header = () => {

  const [menuOpened, setMenuOpened] = useState(false);
  const [header, setHeader] = useState(false);
  const [token, setToken] = useState(false);

  const { getCartCount } = useContext(ShopContext);

  // Toggle Mobile Menu
  const toggleMenu = () => {
    setMenuOpened(prev => !prev);
  };

  // Close Menu
  const closeMenu = () => {
    setMenuOpened(false);
  };

  // Scroll Effect
  useEffect(() => {

    const handleScroll = () => {
      setHeader(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };

  }, []);

  return (
    <header className={`fixed top-0 left-5 max-padd-container w-full mb-2 z-50 bg-white
            transition-all duration-300
            ${header ? 'shadow-md' : ''}`}>

      <div className="relative mx-auto max-w-[1800px] h-[76px]
                flex items-center justify-between px-4 sm:px-6 lg:px-4">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-2xl sm:text-3xl font-extrabold
                    tracking-tight text-[#171717] whitespace-nowrap"
        >
          GMK-Eshop
        </Link>

        {/* Desktop Navbar */}
        <div className="hidden xl:block absolute left-1/2
                    -translate-x-1/2">

          <Navbar
            containerStyles="flex items-center gap-2
                        bg-[#f4f4f6] rounded-full p-1.5"
            onClick={closeMenu}
          />

        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-3 sm:gap-5">

          {/* Cart */}
          <Link
            to="/cart"
            onClick={closeMenu}
            className="relative flex items-center justify-center
                        rounded-full border border-[#252525]
                        px-4 py-1.5 text-[#171717] text-xl
                        font-semibold transition-all duration-300
                        hover:bg-[#252525] hover:text-white"
          >
            Cart

            <span className="absolute -top-2 -right-2
                            flex h-5 w-5 items-center justify-center
                            rounded-full bg-red-600 text-[11px]
                            font-bold text-white shadow-sm">
              {getCartCount()}
            </span>
          </Link>

          {/* Login / User Profile */}
          {token ? (

            <Link
              to="/profile"
              className="flex items-center gap-3
                            rounded-full bg-[#252729] px-7 py-3
                            text-white font-semibold
                            transition-all hover:bg-black"
            >
              My Account
              <RiUserLine className="text-xl" />
            </Link>

          ) : (

            <Link
              to="/login"
              className="flex items-center gap-3
                            rounded-full bg-[#252729] px-8 py-3
                            text-white font-semibold
                            transition-all duration-300
                            hover:bg-black"
            >
              Login
              <RiUserLine className="text-xl" />
            </Link>

          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={toggleMenu}
            className="xl:hidden text-[#222222]
                        text-2xl cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {menuOpened
              ? <FaBarsStaggered />
              : <FaBars />
            }
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpened && (

          <div className="absolute top-full right-4 mt-3
                        w-64 rounded-2xl bg-white p-5
                        shadow-xl border border-gray-100 xl:hidden">

            <Navbar
              containerStyles="flex flex-col items-stretch gap-2"
              onClick={closeMenu}
            />

          </div>

        )}

      </div>

    </header>
  );
};

export default Header;
