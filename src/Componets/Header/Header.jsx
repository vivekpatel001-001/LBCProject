import React, { useState } from "react";
import { Menu, X, ShoppingBag, User, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cart } = useCart();
  const { wishlist } = useWishlist();

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const wishlistCount = wishlist.length;

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Collections", path: "/collections" },
    { name: "About Us", path: "/about-us" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  return (
    <header className="fixed top-0 w-full bg-[#F6F1EB]/90 backdrop-blur-md z-50 border-b border-[#e6ded6]">
      <div className="container mx-auto px-4 lg:px-8 py-4">
        {/* 🔧 DESKTOP GAP FIX HERE */}
        <div className="flex items-center justify-between lg:justify-start lg:gap-10">

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-md hover:bg-amber-100 transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>

          {/* Logo */}
          <Link to="/" className="text-2xl font-serif font-bold tracking-wide">
            LBC<span className="text-amber-700">LUXURY</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8 lg:mx-auto">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="relative text-sm uppercase tracking-wider text-gray-700
                after:absolute after:left-0 after:-bottom-1 after:h-[1px]
                after:w-0 after:bg-amber-700 after:transition-all after:duration-300
                hover:after:w-full hover:text-amber-700"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative hover:scale-105 transition flex items-center"
          >
            <Heart size={20} className="text-rose-600" />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-rose-600 text-white 
                text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative hover:text-amber-700 transition flex items-center"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-700 text-white 
                text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            <Link to="/login" className="hover:text-amber-700 transition">
              <User size={20} />
            </Link>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="bg-white border-t">
          <ul className="flex flex-col px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className="block text-gray-700 uppercase tracking-wide hover:text-amber-700"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
