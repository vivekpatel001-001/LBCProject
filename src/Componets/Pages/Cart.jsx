import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, updateQty } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl mb-4">🛒 Cart is Empty</h2>
        <Link to="/shop" className="text-amber-700 underline">
          Go to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-3xl font-serif mb-10">Shopping Cart</h1>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-6 border-b pb-6"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-28 h-28 object-cover rounded-lg"
            />

            <div className="flex-1">
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-amber-700 font-semibold">
                ₹ {item.price}
              </p>

              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() =>
                    updateQty(item.id, Math.max(1, item.qty - 1))
                  }
                  className="px-3 border"
                >
                  −
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() =>
                    updateQty(item.id, item.qty + 1)
                  }
                  className="px-3 border"
                >
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-6 text-red-600 text-sm"
                >
                  Remove
                </button>
              </div>
            </div>

            <p className="font-semibold">
              ₹ {item.price * item.qty}
            </p>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="flex justify-end mt-10">
        <div className="w-full max-w-sm bg-gray-50 p-6 rounded-xl">
          <div className="flex justify-between mb-4">
            <span>Total</span>
            <span className="font-semibold">₹ {total}</span>
          </div>

          <button className="w-full bg-rose-700 text-white py-3 rounded-lg hover:bg-rose-800">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
