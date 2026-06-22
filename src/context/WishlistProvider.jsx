import { useState } from "react";
import WishlistContext from "./wishlistContext";

const STORAGE_KEY = "gadget_wrap_wishlist";

const loadWishlist = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(loadWishlist);

  const saveWishlist = (items) => {
    setWishlistItems(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  };

  const isWishlisted = (productId, basePath = "/skins") => (
    wishlistItems.some((item) => item.product.id === productId && item.basePath === basePath)
  );

  const toggleWishlist = ({ product, basePath = "/skins", category = "Mobile" }) => {
    const exists = isWishlisted(product.id, basePath);
    const nextItems = exists
      ? wishlistItems.filter((item) => !(item.product.id === product.id && item.basePath === basePath))
      : [...wishlistItems, { product, basePath, category }];

    saveWishlist(nextItems);
    return !exists;
  };

  const removeFromWishlist = (productId, basePath = "/skins") => {
    saveWishlist(
      wishlistItems.filter((item) => !(item.product.id === productId && item.basePath === basePath))
    );
  };

  return (
    <WishlistContext.Provider value={{ wishlistItems, isWishlisted, toggleWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}
