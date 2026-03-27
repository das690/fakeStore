import React from "react";
import { Link } from "react-router-dom";

const Cart = ({ cart, removeFromCart, updateQuantity }) => {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const discount = subtotal * 0.10; // 10% discount
  const finalTotal = subtotal - discount;

  if (cart.length === 0) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <Link to="/" className="text-blue-600 hover:underline text-lg">Go back to shopping</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 mt-8">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Cart Items List */}
        <div className="lg:w-2/3 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow flex flex-col sm:flex-row items-center justify-between">
              <img src={item.image} alt={item.title} className="h-20 w-20 object-contain mb-4 sm:mb-0" />
              <div className="flex-1 px-4 text-center sm:text-left">
                <h3 className="font-semibold line-clamp-1">{item.title}</h3>
                <p className="text-gray-600">${item.price} each</p>
              </div>
              
              <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                <div className="flex items-center border rounded">
                  <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 bg-gray-200 hover:bg-gray-300">-</button>
                  <span className="px-4 font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 bg-gray-200 hover:bg-gray-300">+</button>
                </div>
                <p className="font-bold min-w-[80px]">${(item.price * item.quantity).toFixed(2)}</p>
                <button onClick={() => removeFromCart(item.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">Remove</button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3 bg-white p-6 rounded-lg shadow h-fit sticky top-24">
          <h2 className="text-2xl font-bold mb-4 border-b pb-2">Order Summary</h2>
          <div className="space-y-3 mb-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Discount (10%):</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold pt-4 border-t">
              <span>Total:</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;