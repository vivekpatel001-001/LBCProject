import React, { useState } from "react";
import { Link } from "react-router-dom";
import productslist from "../Data/ProductList";

const PRICE_LIST = [649, 699, 749, 799, 849];
const GRID_OPTIONS = [ 3, 4, 6];

const Shop = () => {
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [gridCols, setGridCols] = useState(4);

  const filteredProducts = selectedPrice
    ? productslist.filter(
        (item) => Number(item.price) === Number(selectedPrice)
      )
    : productslist;

  /* 🔥 Responsive Grid Logic */
const getGridClass = () => {
  switch (gridCols) {
    case 2:
      return "grid-cols-1 sm:grid-cols-2";
    case 3:
      return "grid-cols-1 sm:grid-cols-2 md:grid-cols-3";
    case 4:
      return "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4";
    case 6:
      return "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6";
    default:
      return "grid-cols-1";
  }
};

  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-serif font-semibold text-center mb-10 tracking-wide">
        Our <span className="text-amber-700">Collection</span>
      </h2>

      {/* FILTER + GRID CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        
        {/* PRICE FILTER */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedPrice(null)}
            className={`px-4 py-2 rounded-full border text-sm transition ${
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
              className={`px-4 py-2 rounded-full border text-sm transition ${
                selectedPrice === price
                  ? "bg-amber-700 text-white"
                  : "border-amber-700 text-amber-700 hover:bg-amber-700 hover:text-white"
              }`}
            >
              ₹{price}
            </button>
          ))}
        </div>

        {/* GRID BUTTONS */}
        <div className=" hidden sm:flex  flex gap-2">
          {GRID_OPTIONS.map((col) => (
            <button
              key={col}
              onClick={() => setGridCols(col)}
              className={`px-3 py-2 rounded border text-sm transition ${
                gridCols === col
                  ? "bg-amber-700 text-white"
                  : "border-gray-300 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {col} Grid
            </button>
          ))}
        </div>
      </div>

      {/* PRODUCT GRID */}
      <div className={`grid gap-6 ${getGridClass()}`}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
            >
              <Link
                to={`/shop/${item.id}`}
                className="block relative overflow-hidden"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-44 sm:h-56 md:h-64 object-cover transform group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-4">
                  <span className="bg-amber-700 text-white px-4 py-2 rounded-full text-xs tracking-wide">
                    View Details
                  </span>
                </div>
              </Link>

              <div className="p-3">
                <h4 className="text-sm font-medium text-gray-800 line-clamp-2">
                  {item.title}
                </h4>

                <p className="text-amber-700 font-semibold mt-1">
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
