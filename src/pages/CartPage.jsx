import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-3xl font-bold">Your Cart is Empty</h1>
        <Link to="/" className="mt-4 text-red-600 underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="px-[10%] py-10">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      <div className="flex flex-col gap-6">
        {cartItems.map((item, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center gap-6 p-4 bg-gray-100 rounded-lg"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-32 h-32 object-cover rounded-lg"
            />

            <div className="flex-1 flex flex-col gap-2">
              <h2 className="font-semibold text-lg">{item.name}</h2>
              <p>Size: {item.selectedSize}</p>
              <p>Color: {item.selectedColor}</p>
              <p>Price: ${item.new_price}</p>

              {/* Quantity */}
              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() =>
                    updateQuantity(index, Math.max(1, item.quantity - 1))
                  }
                  className="px-2 bg-gray-300 rounded"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(index, item.quantity + 1)}
                  className="px-2 bg-gray-300 rounded"
                >
                  +
                </button>
              </div>

              {/* Remove */}
              <button
                onClick={() => removeFromCart(index)}
                className="mt-2 text-red-600 underline"
              >
                Remove
              </button>
            </div>

            <p className="font-bold text-lg">
              ${item.new_price * item.quantity}
            </p>
          </div>
        ))}

        {/* Total */}
        <div className="flex justify-end mt-6">
          <p className="text-2xl font-bold">Total: ${getTotal()}</p>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
