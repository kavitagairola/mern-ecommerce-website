import { useState } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";

const Navbar = () => {
  const { cartItems } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#FDF1F2] border-b border-[#EFE5E5] px-4 lg:px-10 py-3 hidden md:flex justify-between text-sm text-[#5B5B5B]">

        <p>🚚 Free Shipping on Orders Above ₹999</p>

        <div className="flex gap-8">
          <p>✨ Get 10% OFF on First Order</p>
          <p>📞 Customer Support</p>
        </div>
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-[999] bg-white border-b border-[#EFE5E5] shadow-sm w-full">

        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 py-4 flex items-center justify-between">

          {/* Logo */}
          <Link to="/">
            <h1 className="text-3xl lg:text-5xl tracking-[8px] font-light text-[#D4A373]">
              KAVITA
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-10 text-[15px] uppercase tracking-widest font-medium text-[#444]">

            <Link
              to="/"
              className="hover:text-[#E9899E] transition"
            >
              Home
            </Link>

            <Link
              to="/shop"
              className="hover:text-[#E9899E] transition"
            >
              Shop
            </Link>

            <Link
              to="/about"
              className="hover:text-[#E9899E] transition"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="hover:text-[#E9899E] transition"
            >
              Contact
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4 lg:gap-6 text-[24px] text-[#444]">

            <FiSearch className="cursor-pointer hover:text-[#E9899E] transition" />

            <FiHeart className="cursor-pointer hover:text-[#E9899E] transition" />

            <div className="relative">
              
<div className="relative cursor-pointer">
  <FiShoppingBag className="text-2xl" />

  {cartItems.length > 0 && (
    <span className="absolute -top-2 -right-2 bg-[#E9899E] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
      {cartItems.length}
    </span>
  )}
</div>
              <span className="absolute -top-2 -right-2 bg-[#E9899E] text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </div>

            <FiUser className="cursor-pointer hover:text-[#E9899E] transition hidden sm:block" />

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <FiX size={28} />
              ) : (
                <FiMenu size={28} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-[#EFE5E5] px-6 py-6 flex flex-col gap-5 text-[#444] uppercase font-medium shadow-md">

            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>

          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;