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
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl mb-4">🛒 Your cart is empty</h2>
        <Link
          to="/shop"
          className="text-amber-700 underline text-lg"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-16">
      <h1 className="text-3xl font-serif mb-10">
        Shopping Cart
      </h1>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row gap-6 border-b pb-6"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full sm:w-32 h-32 object-cover rounded-xl"
              />

              <div className="flex-1">
                <h3 className="font-medium text-lg">
                  {item.title}
                </h3>
                <p className="text-amber-700 font-semibold mt-1">
                  ₹ {item.price}
                </p>

                {/* Quantity */}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() =>
                      updateQty(item.id, Math.max(1, item.qty - 1))
                    }
                    className="w-9 h-9 border rounded-md hover:bg-gray-100"
                  >
                    −
                  </button>

                  <span className="min-w-[24px] text-center">
                    {item.qty}
                  </span>

                  <button
                    onClick={() =>
                      updateQty(item.id, item.qty + 1)
                    }
                    className="w-9 h-9 border rounded-md hover:bg-gray-100"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="ml-4 text-sm text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Item Total */}
              <div className="font-semibold text-right sm:text-left">
                ₹ {item.price * item.qty}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 p-6 rounded-2xl h-fit">
          <h2 className="text-xl font-medium mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between mb-4 text-sm">
            <span>Subtotal</span>
            <span>₹ {total}</span>
          </div>

          <div className="flex justify-between mb-6 font-semibold">
            <span>Total</span>
            <span>₹ {total}</span>
          </div>

          <button className="w-full bg-rose-700 text-white py-3 rounded-lg text-sm tracking-wide hover:bg-rose-800 transition">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
