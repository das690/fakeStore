import React from "react";

const ProductCard = ({ product, inCart, addToCart, removeFromCart }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex flex-col justify-between hover:shadow-xl transition-shadow">
      <div>
        <div className="h-48 w-full mb-4 bg-white flex justify-center items-center p-2">
          <img src={product.image} alt={product.title} className="h-full w-full object-contain" />
        </div>
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-1 mb-1">{product.title}</h2>
        {/* Added Description */}
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{product.description}</p>
        <p className="text-xl font-bold text-gray-900 mb-4">${product.price}</p>
      </div>
      
      {/* Conditional Button Rendering */}
      {inCart ? (
        <button
          onClick={() => removeFromCart(product.id)}
          className="w-full bg-red-500 text-white py-2 rounded font-semibold hover:bg-red-600 transition-colors"
        >
          Remove from Cart
        </button>
      ) : (
        <button
          onClick={() => addToCart(product)}
          className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition-colors"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};

export default ProductCard;