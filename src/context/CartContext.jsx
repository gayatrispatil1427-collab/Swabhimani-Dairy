import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showToast, setShowToast] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setLastAddedItem(product);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const updateQuantity = (productId, delta) => {
    setCartItems((prev) => 
      prev.map(item => {
        if (item.id === productId) {
          const newQty = (item.quantity || 1) + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter(item => item.id !== productId));
  };

  const cartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const toggleFavorite = (productId) => {
    setFavorites((prev) => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <CartContext.Provider value={{ 
      cartItems, addToCart, cartCount, 
      showToast, lastAddedItem,
      favorites, toggleFavorite,
      isCartOpen, setIsCartOpen,
      updateQuantity, removeFromCart,
      isProductModalOpen, setIsProductModalOpen,
      isMobileMenuOpen, setIsMobileMenuOpen
    }}>
      {children}
    </CartContext.Provider>
  );
};
