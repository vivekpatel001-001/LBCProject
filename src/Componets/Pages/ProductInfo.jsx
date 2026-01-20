import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import productslist from "../Data/ProductList";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { Heart, HeartFill } from "react-bootstrap-icons";

const ProductDetails = () => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const { id } = useParams(); 
  const product = productslist.find((item) => item.id === Number(id));

  const [qty, setQty] = useState(1);
  const [views, setViews] = useState(0);

  useEffect(() => {
    if (product) {
      const storedViews = JSON.parse(localStorage.getItem("productViews")) || {};
      const currentViews = storedViews[product.id] || 0;
      setViews(currentViews + 1);
      storedViews[product.id] = currentViews + 1;
      localStorage.setItem("productViews", JSON.stringify(storedViews));
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Product not found</p>
      </div>
    );
  }

  const handleWishlist = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 md:py-16">
      {/* Back Button */}
      <Link
        to="/shop"
        className="text-sm text-gray-500 mb-4 md:mb-6 inline-block hover:underline"
      >
        ← Back to Shop
      </Link>

      {/* Product Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
        {/* Image Section */}
        <div className="relative">
          <span className="absolute top-4 left-4 bg-rose-700 text-white text-xs px-3 py-1 rounded-full z-10">
            New Arrival
          </span>
          <button
            onClick={handleWishlist}
            className="absolute top-4 right-4 text-xl md:text-2xl text-rose-600 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2"
            aria-label={isInWishlist(product.id) ? "Remove from wishlist" : "Add to wishlist"}
          >
            {isInWishlist(product.id) ? <HeartFill /> : <Heart />}
          </button>
          <img
            src={product.img}
            alt={product.title}
    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Content Section */}
        <div className="pt-4 md:pt-0">
          <p className="uppercase text-xs tracking-widest text-gray-400">Wedding</p>

          <h1 className="text-2xl md:text-3xl font-serif mt-1 md:mt-2 mb-2 md:mb-3 text-gray-900">
            {product.title}
          </h1>

          {product.rating && (
            <div className="flex flex-wrap items-center gap-2 mb-3 md:mb-4">
              <p className="text-sm text-gray-500">
                ⭐ {product.rating} (142 reviews)
              </p>
              <span className="hidden md:inline text-gray-300">•</span>
              <p className="text-sm text-gray-500">
                👀 {views} {views === 1 ? "view" : "views"}
              </p>
            </div>
          )}

          <p className="text-xl md:text-2xl font-semibold text-gray-900 mb-4 md:mb-6">
            {product.price}
          </p>

          <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-6 md:mb-8">
            {product.desc || "Exquisite handcrafted potli bag designed for weddings and special occasions."}
          </p>

          {/* Quantity Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Quantity</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  className="px-3 py-2 hover:bg-gray-100 transition"
                  onClick={() => qty > 1 && setQty(qty - 1)}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-4 py-2 min-w-[40px] text-center">{qty}</span>
                <button
                  className="px-3 py-2 hover:bg-gray-100 transition"
                  onClick={() => setQty(qty + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
            <span className="text-green-600 text-sm font-medium">✔ In Stock</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              onClick={() => addToCart(product, qty)}
              className="bg-rose-700 text-white px-6 py-3 rounded-lg hover:bg-rose-800 transition text-sm md:text-base font-medium"
            >
              Add to Cart
            </button>
            <Link
              to="/cart"
              className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition text-sm md:text-base font-medium text-center"
            >
              View Cart
            </Link>
          </div>

          {/* Features */}
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <span>🚚</span>
              <span>Free shipping on orders above ₹3,000</span>
            </li>
            <li className="flex items-center gap-2">
              <span>👜</span>
              <span>Authentic handcrafted product</span>
            </li>
            <li className="flex items-center gap-2">
              <span>↩️</span>
              <span>7-day easy returns</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-12 md:mt-24">
        <h2 className="text-xl md:text-2xl font-serif text-center mb-8 md:mb-12 text-gray-900">
          Related <span className="text-amber-700">Products</span>
        </h2>

        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {productslist
            .filter((item) => item.id !== product.id)
            .slice(0, 4)
            .map((item) => (
              <Link
                to={`/shop/${item.id}`}
                key={item.id}
                className="group bg-white rounded-lg md:rounded-xl overflow-hidden shadow hover:shadow-xl transition"
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-3 md:p-4">
                  <h4 className="text-xs md:text-sm font-medium truncate text-gray-900">
                    {item.title}
                  </h4>
                  <p className="text-amber-700 font-semibold mt-1 text-sm md:text-base">
                    {item.price}
                  </p>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;