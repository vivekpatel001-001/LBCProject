import React, { useState } from "react";
import { Link } from "react-router-dom";
import productslist from "../Data/ProductList";

const COLLECTIONS = [
  { label: "All", value: "all" },
  { label: "Wedding Collection", value: "wedding" },
  { label: "Festive Favorites", value: "festive" },
  { label: "Luxury Line", value: "luxury" },
  { label: "Evening Elegance", value: "evening" },
];

const Shop = () => {
  const [selectedCollection, setSelectedCollection] = useState("all");

  const filteredProducts =
    selectedCollection === "all"
      ? productslist
      : productslist.filter(
          (item) => item.category === selectedCollection
        );

  return (
    <div className="container mx-auto px-6 py-16">
      <h2 className="text-3xl font-serif font-semibold text-center mb-12">
        Our <span className="text-amber-700">Collection</span>
      </h2>

      {/* COLLECTION FILTER */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {COLLECTIONS.map((col) => (
          <button
            key={col.value}
            onClick={() => setSelectedCollection(col.value)}
            className={`px-6 py-2 rounded-full border transition-all ${
              selectedCollection === col.value
                ? "bg-amber-700 text-white"
                : "border-amber-700 text-amber-700 hover:bg-amber-700 hover:text-white"
            }`}
          >
            {col.label}
          </button>
        ))}
      </div>

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.length ? (
          filteredProducts.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500"
            >
              <Link to={`/shop/${item.id}`} className="block relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-8">
                  <span className="bg-amber-700 text-white px-6 py-2 rounded-full text-sm">
                    View Details
                  </span>
                </div>
              </Link>

              <div className="p-4">
                <h4 className="text-sm font-medium truncate">
                  {item.title}
                </h4>

                <p className="text-amber-700 font-semibold mt-2">
                  ₹{item.price}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  ⭐ {item.rating}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products found 😢
          </p>
        )}
      </div>
    </div>
  );
};

export default Shop;
