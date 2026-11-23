"use client"; // the cart lives in the browser (state + localStorage)

import { createContext, useContext, useEffect, useState } from "react";

// React Context lets any component (navbar, product page, cart page) read and
// change the same cart, without passing props through every component.
const CartContext = createContext(null);

// Key used to save the cart in the browser's localStorage
const STORAGE_KEY = "plant-shop-cart";

// CartProvider wraps the whole app (see app/layout.js) and holds the cart state.
export function CartProvider({ children }) {
  // Each item: { id, name, price, image, stock, quantity }
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false); // true once we've read localStorage

  // 1) When the app opens, load any saved cart from localStorage.
  //    This must happen in useEffect because localStorage only exists in the browser.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- loading saved data once on start-up
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // If the saved data is broken or storage is blocked, just start with an empty cart
    }
    setLoaded(true);
  }, []);

  // 2) Every time the cart changes, save it to localStorage.
  //    We wait until it has loaded, so we don't overwrite the saved cart with an empty one.
  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, loaded]);

  // Add a product to the cart. If it's already there, increase the quantity.
  // Quantities are never allowed to go above the available stock.
  function addToCart(product, quantity = 1) {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        );
      }
      const { id, name, price, image, stock } = product;
      return [...prev, { id, name, price, image, stock, quantity: Math.min(quantity, stock) }];
    });
  }

  // Change the quantity of an item. A quantity below 1 removes it.
  function updateQuantity(id, quantity) {
    if (quantity < 1) return removeFromCart(id);
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.min(quantity, item.stock) } : item
      )
    );
  }

  // Remove an item completely
  function removeFromCart(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  // Empty the cart (used after checkout in step 5)
  function clearCart() {
    setItems([]);
  }

  // Values worked out from the items
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Everything inside "value" is available to components through useCart()
  return (
    <CartContext.Provider
      value={{ items, itemCount, totalPrice, loaded, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook: components call useCart() to get the cart data and functions
export function useCart() {
  return useContext(CartContext);
}
