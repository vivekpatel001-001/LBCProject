import React, { useState } from "react";
import { Link } from "react-router-dom";
import productslist from "../Data/ProductList";

const PRICE_LIST = [649, 699, 749, 799, 849];

const Shop = () => {
  const [selectedPrice, setSelectedPrice] = useState(null);

  const filteredProducts = selectedPrice
    ? productslist.filter(
        (item) => Number(item.price) === Number(selectedPrice)
      )
    : productslist;

  return (
    <div className="container mx-auto px-6 py-16">
      <h2 className="text-3xl font-serif font-semibold text-center mb-12 tracking-wide">
        Our <span className="text-amber-700">Collection</span>
      </h2>

      {/* PRICE FILTER */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        <button
          onClick={() => setSelectedPrice(null)}
          className={`px-5 py-2 rounded-full border transition ${
            selectedPrice === null
              ? "bg-amber-700 text-white"
              : "border-amber-700 text-amber-700 hover:bg-amber-700 hover:text-white"
          }`}
        >
          All
        </button>

        {PRICE_LIST.map((price) => (
          <button
            key={price}
            onClick={() => setSelectedPrice(price)}
            className={`px-5 py-2 rounded-full border transition ${
              selectedPrice === price
                ? "bg-amber-700 text-white"
                : "border-amber-700 text-amber-700 hover:bg-amber-700 hover:text-white"
            }`}
          >
            ₹{price}
          </button>
        ))}
      </div>

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500"
            >
              <Link
                to={`/shop/${item.id}`}
                className="block relative overflow-hidden"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-72 object-cover transform group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                  <span className="bg-amber-700 text-white px-6 py-2 rounded-full text-sm tracking-wide">
                    View Details
                  </span>
                </div>
              </Link>

              <div className="p-4 bg-white">
                <h4 className="text-sm font-medium text-gray-800 tracking-wide truncate">
                  {item.title}
                </h4>

                <p className="text-amber-700 font-semibold mt-2">
                  ₹{item.price}
                </p>

                {item.rating && (
                  <p className="text-xs text-gray-500 mt-1">
                    ⭐ {item.rating}
                  </p>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No products found 😢
          </p>
        )}
      </div>
    </div>
  );
};

export default Shop;
