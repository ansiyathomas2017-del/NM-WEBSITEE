import { createContext, useContext, useState } from "react";
import { isAuthenticated } from "../utils/auth";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

// Helper to parse price string/number to a clean number
const parsePrice = (priceVal) => {
  if (typeof priceVal === "number") return priceVal;
  if (typeof priceVal === "string") {
    return Number(priceVal.replace(/[^0-9]/g, ""));
  }
  return 0;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product, quantity = 1, options = {}) => {
    if (!isAuthenticated()) {
      localStorage.removeItem("gadget_wrap_auth");
      sessionStorage.setItem("gadget_wrap_pending_cart", JSON.stringify({ product, quantity, options }));
      sessionStorage.setItem("gadget_wrap_login_return", `${window.location.pathname}${window.location.search}`);
      window.location.assign(`/signin?returnTo=${encodeURIComponent(`${window.location.pathname}${window.location.search}`)}`);
      return false;
    }

    // Standardize default options
    const standardizedOptions = {
      brand: options.brand || "Apple",
      model: options.model || "iPhone 15 Pro",
      coverage: options.coverage || "standard",
      type: options.type || "skin",
      packSize: options.packSize || "",
      finish: options.finish || "Matte"
    };

    // Calculate individual price including coverage upgrades (+400 for full wrap)
    const basePrice = parsePrice(product.price);
    const extraPrice = standardizedOptions.type === "skin" && standardizedOptions.coverage === "full" ? 400 : 0;
    const finalItemPrice = basePrice + extraPrice;

    // Generate unique key for this product + selected options combination
    const cartKey = `${product.id}-${standardizedOptions.type}-${standardizedOptions.brand.replace(/\s+/g, "")}-${standardizedOptions.model.replace(/\s+/g, "")}-${standardizedOptions.coverage}-${standardizedOptions.finish.replace(/\s+/g, "")}`;

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.cartKey === cartKey);
      if (existingIndex > -1) {
        // Increment quantity of existing item
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      } else {
        // Add new configuration as a separate order line
        const newItem = {
          cartKey,
          product: {
            ...product,
            priceNumber: basePrice // original base price
          },
          price: finalItemPrice, // total single item price including option upgrades
          quantity,
          options: standardizedOptions
        };
        return [...prevItems, newItem];
      }
    });

    return true;
  };

  const updateQuantity = (cartKey, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartKey);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (cartKey) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.cartKey !== cartKey));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Calculations
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeFromCart, clearCart, cartCount, cartSubtotal }}>
      {children}
    </CartContext.Provider>
  );
};
