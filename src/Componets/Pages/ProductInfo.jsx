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
      const storedViews =
        JSON.parse(localStorage.getItem("productViews")) || {};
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

  /* 🔥 DISCOUNT LOGIC */
  const originalPrice = product.originalPrice || product.price + 250;
  const discountedPrice = product.price;
  const discountPercent = Math.round(
    ((originalPrice - discountedPrice) / originalPrice) * 100
  );

  const handleWishlist = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 md:py-16">

      {/* BACK */}
      <Link
        to="/shop"
        className="text-sm text-gray-500 mb-6 inline-block hover:underline"
      >
        ← Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">

        {/* IMAGE */}
        <div className="relative">
          <span className="absolute top-4 left-4 bg-rose-700 text-white text-xs px-3 py-1 rounded-full z-10">
            {discountPercent}% OFF
          </span>

          <button
            onClick={handleWishlist}
            className="absolute top-4 right-4 text-xl text-rose-600 z-10 bg-white/80 rounded-full p-2"
          >
            {isInWishlist(product.id) ? <HeartFill /> : <Heart />}
          </button>

          <img
            src={product.img}
            alt={product.title}
            className="w-full object-contain"
          />
        </div>

        {/* CONTENT */}
        <div>
          <p className="uppercase text-xs tracking-widest text-gray-400">
            Wedding Collection
          </p>

          <h1 className="text-2xl md:text-3xl font-serif mt-2 text-gray-900">
            {product.title}
          </h1>

          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <span>⭐ {product.rating || 4.5}</span>
            <span>👀 {views} views</span>
          </div>

          {/* 💰 PRICE SECTION */}
          <div className="mt-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-gray-900">
                ₹ {discountedPrice}
              </span>

              <span className="text-lg text-gray-400 line-through">
                ₹ {originalPrice}
              </span>

              <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                {discountPercent}% OFF
              </span>
            </div>

            <p className="text-xs text-green-600 mt-1">
              Inclusive of all taxes
            </p>
          </div>

          <p className="mt-6 text-gray-600 leading-relaxed">
            {product.desc ||
              "Exquisite handcrafted potli bag perfect for weddings and festive occasions."}
          </p>

          {/* QUANTITY */}
          <div className="flex items-center gap-6 mt-6">
            <span className="text-sm font-medium">Quantity</span>

            <div className="flex items-center border rounded-lg">
              <button
                className="px-3 py-2"
                onClick={() => qty > 1 && setQty(qty - 1)}
              >
                −
              </button>
              <span className="px-4">{qty}</span>
              <button
                className="px-3 py-2"
                onClick={() => setQty(qty + 1)}
              >
                +
              </button>
            </div>

            <span className="text-green-600 text-sm">✔ In Stock</span>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              onClick={() => addToCart(product, qty)}
              className="bg-rose-700 text-white px-6 py-3 rounded-lg hover:bg-rose-800 transition"
            >
              Add to Cart
            </button>

            <Link
              to="/cart"
              className="border px-6 py-3 rounded-lg text-center hover:bg-gray-50"
            >
              View Cart
            </Link>
          </div>

          {/* FEATURES */}
          <ul className="mt-8 space-y-3 text-sm text-gray-600">
            <li>🚚 Free shipping above ₹3,000</li>
            <li>👜 100% Handcrafted</li>
            <li>↩️ 7-day easy return</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
