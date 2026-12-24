import React, { createContext, useContext, useState, useEffect } from 'react';
import { useStore } from './StoreContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { storeSettings } = useStore();
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('olmos_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isOpen, setIsOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem('olmos_cart_items', JSON.stringify(items));
    } catch (e) {
      console.error(e);
    }
  }, [items]);

  // Open / Close Drawer
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen(prev => !prev);

  // Add Item to cart
  const addToCart = (product, quantity = 1) => {
    setItems(prevItems => {
      const existing = prevItems.find(item => item.id === product.id);
      if (existing) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prevItems,
        {
          id: product.id,
          name: product.name,
          nameEn: product.nameEn,
          price: product.price,
          unit: product.unit,
          image: product.image,
          quantity: Math.max(1, quantity)
        }
      ];
    });
  };

  // Remove item
  const removeFromCart = (productId) => {
    setItems(prev => prev.filter(item => item.id !== productId));
  };

  // Update quantity
  const updateQuantity = (productId, delta) => {
    setItems(prev =>
      prev.map(item => {
        if (item.id === productId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean)
    );
  };

  // Set absolute quantity
  const setItemQuantity = (productId, qty) => {
    const validQty = Math.max(1, parseInt(qty, 10) || 1);
    setItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity: validQty } : item
      )
    );
  };

  // Clear cart
  const clearCart = () => {
    setItems([]);
    setPromoCode('');
    setDiscountPercent(0);
  };

  // Promo Code Handler
  const applyPromoCode = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'OLMOS10' || cleanCode === 'YANGI') {
      setPromoCode(cleanCode);
      setDiscountPercent(10);
      return { success: true, message: "10% chegirma muvaffaqiyatli qo'llandi!" };
    }
    if (cleanCode === 'OLMOS20') {
      setPromoCode(cleanCode);
      setDiscountPercent(20);
      return { success: true, message: "20% chegirma muvaffaqiyatli qo'llandi!" };
    }
    return { success: false, message: "Bunday promokod mavjud emas" };
  };

  // Calculations
  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const discountAmount = Math.round(subtotal * (discountPercent / 100));

  const standardFee = storeSettings?.standardDeliveryFee ?? 10000;
  const freeThreshold = storeSettings?.freeDeliveryThreshold ?? 100000;
  const deliveryFee = subtotal === 0 ? 0 : (subtotal >= freeThreshold ? 0 : standardFee);

  const total = Math.max(0, subtotal - discountAmount + deliveryFee);

  return (
    <CartContext.Provider value={{
      items,
      isOpen,
      openCart,
      closeCart,
      toggleCart,
      addToCart,
      removeFromCart,
      updateQuantity,
      setItemQuantity,
      clearCart,
      totalItemsCount,
      subtotal,
      deliveryFee,
      discountAmount,
      discountPercent,
      promoCode,
      applyPromoCode,
      total
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
