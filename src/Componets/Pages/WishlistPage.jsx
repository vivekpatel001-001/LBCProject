import { useWishlist } from "../context/WishlistContext";
import { HeartOff } from "lucide-react";

const WishlistPage = () => {
  const { wishlist, removeFromWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <HeartOff size={60} className="text-gray-400 mb-4" />
        <h2 className="text-2xl font-semibold text-gray-700">
          Your Wishlist is Empty
        </h2>
        <p className="text-gray-500 mt-2">
          Explore products and add your favourites ❤️
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 mt-24">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        My Wishlist ❤️
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlist.map((product) => (
          <div
            key={product.id}
            className="group border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300 bg-white"
          >
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src={product.img}
                alt={product.title}
                className="w-full h-56 object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                {product.title}
              </h3>

              <p className="text-red-500 font-bold mt-1">
                ₹{product.price}
              </p>

              <button
                onClick={() => removeFromWishlist(product.id)}
                className="w-full mt-4 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
              >
                Remove from Wishlist
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
