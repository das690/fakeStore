import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";

const App = () => {
  const [cart, setCart] = useState([]);

  // Add item with a default quantity of 1
  const addToCart = (product) => {
    setCart([...cart, { ...product, quantity: 1 }]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + amount;
        return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
      }
      return item;
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-10">
      <Navbar cartCount={cart.length} />
      <Routes>
        <Route 
          path="/" 
          element={<Home cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />} 
        />
        <Route 
          path="/cart" 
          element={<Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />} 
        />
      </Routes>
    </div>
  );
};

export default App;