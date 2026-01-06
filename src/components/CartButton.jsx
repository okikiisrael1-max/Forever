import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const CartButton = () => {
  const { cartItems } = useCart();

  return (
    <Link to="/cart" className="relative">
      <i className="bi bi-cart text-2xl text-gray-600 hover:text-gray-800"></i>
      {cartItems.length > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
          {cartItems.length}
        </span>
      )}
    </Link>
  );
};

export default CartButton;
