import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import all_product from "../assets/all_product";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const productId = Number(id);
  const product = all_product.find((item) => item.id === productId);
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || ""
  );
  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0] || ""
  );

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-3xl font-bold">Product Not Found</h1>
        <Link to="/" className="mt-4 text-red-600 underline">
          Go Back Home
        </Link>
      </div>
    );
  }

  return (
    <div className="px-[10%] py-10 flex flex-col md:flex-row gap-10">
      {/* Product Image */}
      <div className="flex-1 flex justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full max-w-md object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col gap-4">
        <h1 className="text-4xl font-extrabold">{product.name}</h1>
        <p className="text-gray-500">Category: {product.category}</p>

        {/* Price */}
        <div className="flex items-center gap-4">
          <p className="text-2xl font-bold">${product.new_price}</p>
          <p className="text-gray-500 line-through">${product.old_price}</p>
        </div>

        {/* Sizes */}
        {product.sizes && (
          <div className="mt-2">
            <p className="font-semibold">Select Size:</p>
            <div className="flex gap-2 mt-1">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`px-3 py-1 border rounded ${
                    selectedSize === size
                      ? "bg-red-600 text-white border-red-600"
                      : "bg-white text-black border-gray-300"
                  }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Colors */}
        {product.colors && (
          <div className="mt-2">
            <p className="font-semibold">Select Color:</p>
            <div className="flex gap-2 mt-1">
              {product.colors.map((color) => (
                <button
                  key={color}
                  className={`px-3 py-1 border rounded ${
                    selectedColor === color
                      ? "bg-red-600 text-white border-red-600"
                      : "bg-white text-black border-gray-300"
                  }`}
                  onClick={() => setSelectedColor(color)}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Add to Cart Button */}
        <button
          className="mt-4 w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-all disabled:bg-gray-400"
          disabled={product.stock === 0}
          onClick={() =>
            addToCart(product, selectedSize, selectedColor, 1)
          }
        >
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>

        <Link to="/" className="mt-4 underline text-gray-700">
          ← Back to Collections
        </Link>
      </div>
    </div>
  );
};

export default ProductDetail;
