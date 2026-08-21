import React, { createContext, useContext, useState, useEffect } from 'react';
import { storeInfo } from '../data/productsData';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('lucky_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wholesaleMode, setWholesaleMode] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('lucky_cart', JSON.stringify(cartItems));
    } catch (e) {
      // ignore
    }
  }, [cartItems]);

  const addToCart = (product, selectedShade = null, qty = 1) => {
    setCartItems(prev => {
      const shadeKey = selectedShade ? selectedShade.name : 'default';
      const existingIndex = prev.findIndex(item => item.id === product.id && item.shadeKey === shadeKey);

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += qty;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: wholesaleMode ? product.wholesalePrice : product.price,
            retailPrice: product.price,
            wholesalePrice: product.wholesalePrice,
            brand: product.brand,
            image: product.image,
            selectedShade: selectedShade,
            shadeKey: shadeKey,
            quantity: qty
          }
        ];
      }
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id, shadeKey) => {
    setCartItems(prev => prev.filter(item => !(item.id === id && item.shadeKey === shadeKey)));
  };

  const updateQuantity = (id, shadeKey, delta) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === id && item.shadeKey === shadeKey) {
          const nextQty = item.quantity + delta;
          return nextQty > 0 ? { ...item, quantity: nextQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => {
    const unitPrice = wholesaleMode ? item.wholesalePrice : item.price;
    return acc + (unitPrice * item.quantity);
  }, 0);

  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const freeGiftProgress = Math.min(100, (subtotal / storeInfo.freeGiftThreshold) * 100);
  const amountNeededForFreeGift = Math.max(0, storeInfo.freeGiftThreshold - subtotal);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        totalItemCount,
        freeGiftProgress,
        amountNeededForFreeGift,
        wholesaleMode,
        setWholesaleMode
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
