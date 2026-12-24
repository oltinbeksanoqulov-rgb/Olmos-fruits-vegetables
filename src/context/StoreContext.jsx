import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initialProducts } from '../data/initialProducts';
import { initialCategories } from '../data/initialCategories';
import { initialOrders } from '../data/initialOrders';

const StoreContext = createContext();

// Cross-tab real-time sync channel
const SYNC_CHANNEL_NAME = 'olmos_fruit_and_veg_channel';
let broadcastChannel = null;
try {
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    broadcastChannel = new BroadcastChannel(SYNC_CHANNEL_NAME);
  }
} catch (e) {
  console.warn('BroadcastChannel not supported', e);
}

export function StoreProvider({ children }) {
  // Products state with persistent hydration
  const [products, setProducts] = useState(() => {
    try {
      const stored = localStorage.getItem('olmos_db_products');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Merge with initialProducts to guarantee all multilingual fields exist!
          return parsed.map(item => {
            const initial = initialProducts.find(p => p.id === item.id);
            if (initial) {
              return {
                ...initial,
                ...item,
                nameEn: item.nameEn || initial.nameEn,
                nameRu: item.nameRu || initial.nameRu,
                originEn: item.originEn || initial.originEn,
                originRu: item.originRu || initial.originRu,
                descriptionEn: item.descriptionEn || initial.descriptionEn,
                descriptionRu: item.descriptionRu || initial.descriptionRu,
                unitEn: item.unitEn || initial.unitEn || 'kg',
                unitRu: item.unitRu || initial.unitRu || 'кг'
              };
            }
            return item;
          });
        }
      }
    } catch (e) {
      console.error(e);
    }
    return initialProducts;
  });

  // Categories state
  const [categories, setCategories] = useState(() => {
    try {
      const stored = localStorage.getItem('olmos_db_categories');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(cat => {
            const initial = initialCategories.find(c => c.id === cat.id);
            if (initial) {
              return {
                ...initial,
                ...cat,
                nameEn: cat.nameEn || initial.nameEn,
                nameRu: cat.nameRu || initial.nameRu,
                descriptionEn: cat.descriptionEn || initial.descriptionEn,
                descriptionRu: cat.descriptionRu || initial.descriptionRu
              };
            }
            return cat;
          });
        }
      }
    } catch (e) {
      console.error(e);
    }
    return initialCategories;
  });

  // Orders state - real store orders only
  const [orders, setOrders] = useState(() => {
    try {
      const stored = localStorage.getItem('olmos_db_orders');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          // Filter out legacy demo/mock orders so store only reflects real orders
          return parsed.filter(o => !['ORD-1001', 'ORD-1000', 'ORD-0999'].includes(o?.id));
        }
      }
    } catch (e) {
      console.error(e);
    }
    return initialOrders;
  });

  // Store Configuration settings
  const [storeSettings, setStoreSettings] = useState(() => {
    try {
      const stored = localStorage.getItem('olmos_db_settings');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return {
      storeName: 'OLMOS FRUIT & VEG',
      phone: '+998 71 200 45 45',
      address: 'Toshkent sh., Yunusobod tumani, Amir Temur shox ko\'chasi, 120',
      standardDeliveryFee: 10000,
      freeDeliveryThreshold: 100000,
      firebaseEnabled: false,
      supabaseEnabled: false,
      acceptingOrders: true
    };
  });

  const [isSyncing, setIsSyncing] = useState(false);

  // Sync to local storage whenever products, categories, or orders change
  useEffect(() => {
    try {
      localStorage.setItem('olmos_db_products', JSON.stringify(products));
    } catch (e) {
      console.error('Storage error', e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('olmos_db_categories', JSON.stringify(categories));
    } catch (e) {
      console.error('Storage error', e);
    }
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem('olmos_db_orders', JSON.stringify(orders));
    } catch (e) {
      console.error('Storage error', e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('olmos_db_settings', JSON.stringify(storeSettings));
    } catch (e) {
      console.error('Storage error', e);
    }
  }, [storeSettings]);

  // Real-time listener for multi-tab updates
  useEffect(() => {
    if (!broadcastChannel) return;

    const handleMessage = (event) => {
      const { type, payload } = event.data || {};
      if (type === 'PRODUCTS_UPDATED') {
        setProducts(payload);
      } else if (type === 'ORDERS_UPDATED') {
        setOrders(payload);
      } else if (type === 'SETTINGS_UPDATED') {
        setStoreSettings(payload);
      }
    };

    broadcastChannel.addEventListener('message', handleMessage);
    return () => {
      broadcastChannel.removeEventListener('message', handleMessage);
    };
  }, []);

  // Broadcast helper
  const broadcastChange = useCallback((type, payload) => {
    if (broadcastChannel) {
      try {
        broadcastChannel.postMessage({ type, payload });
      } catch (e) {
        console.error('Broadcast failed', e);
      }
    }
  }, []);

  // PRODUCT ACTIONS
  const addProduct = useCallback((productData) => {
    const newProduct = {
      ...productData,
      id: `prod-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 1,
      price: Number(productData.price) || 0,
      originalPrice: productData.originalPrice ? Number(productData.originalPrice) : null,
      stock: Number(productData.stock) || 0,
      createdAt: new Date().toISOString()
    };

    setProducts(prev => {
      const updated = [newProduct, ...prev];
      broadcastChange('PRODUCTS_UPDATED', updated);
      return updated;
    });

    return newProduct;
  }, [broadcastChange]);

  const updateProduct = useCallback((id, updatedData) => {
    setProducts(prev => {
      const updated = prev.map(p => {
        if (p.id === id) {
          return {
            ...p,
            ...updatedData,
            price: updatedData.price !== undefined ? Number(updatedData.price) : p.price,
            originalPrice: updatedData.originalPrice ? Number(updatedData.originalPrice) : null,
            stock: updatedData.stock !== undefined ? Number(updatedData.stock) : p.stock
          };
        }
        return p;
      });
      broadcastChange('PRODUCTS_UPDATED', updated);
      return updated;
    });
  }, [broadcastChange]);

  const deleteProduct = useCallback((id) => {
    setProducts(prev => {
      const updated = prev.filter(p => p.id !== id);
      broadcastChange('PRODUCTS_UPDATED', updated);
      return updated;
    });
  }, [broadcastChange]);

  const updateStock = useCallback((id, newStock) => {
    setProducts(prev => {
      const updated = prev.map(p => p.id === id ? { ...p, stock: Number(newStock) } : p);
      broadcastChange('PRODUCTS_UPDATED', updated);
      return updated;
    });
  }, [broadcastChange]);

  // ORDER ACTIONS
  const createOrder = useCallback((orderData) => {
    const nextOrderNum = orders.length + 1002;
    const newOrder = {
      id: `ORD-${nextOrderNum}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
      statusHistory: [
        {
          status: 'pending',
          time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }),
          note: 'Buyurtma muvaffaqiyatli qabul qilindi'
        }
      ],
      ...orderData
    };

    // Deduct stock for ordered items
    setProducts(prev => {
      const updated = prev.map(prod => {
        const orderedItem = orderData.items.find(i => i.id === prod.id);
        if (orderedItem) {
          return {
            ...prod,
            stock: Math.max(0, prod.stock - orderedItem.quantity)
          };
        }
        return prod;
      });
      broadcastChange('PRODUCTS_UPDATED', updated);
      return updated;
    });

    setOrders(prev => {
      const updated = [newOrder, ...prev];
      broadcastChange('ORDERS_UPDATED', updated);
      return updated;
    });

    return newOrder;
  }, [orders, broadcastChange]);

  const updateOrderStatus = useCallback((orderId, newStatus, note = '') => {
    setOrders(prev => {
      const updated = prev.map(ord => {
        if (ord.id === orderId) {
          const statusHistory = [
            ...(ord.statusHistory || []),
            {
              status: newStatus,
              time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }),
              note: note || `Holat o'zgartirildi: ${newStatus}`
            }
          ];
          return {
            ...ord,
            status: newStatus,
            statusHistory
          };
        }
        return ord;
      });
      broadcastChange('ORDERS_UPDATED', updated);
      return updated;
    });
  }, [broadcastChange]);

  const getOrderById = useCallback((orderId) => {
    if (!orderId) return null;
    const cleanId = orderId.trim().toUpperCase();
    return orders.find(o => o.id.toUpperCase() === cleanId || o.id.replace('ORD-', '') === cleanId);
  }, [orders]);

  const updateSettings = useCallback((newSettings) => {
    setStoreSettings(prev => {
      const updated = { ...prev, ...newSettings };
      broadcastChange('SETTINGS_UPDATED', updated);
      return updated;
    });
  }, [broadcastChange]);

  // Reset database back to default initial seed
  const resetDatabase = useCallback(() => {
    setProducts(initialProducts);
    setCategories(initialCategories);
    setOrders(initialOrders);
    localStorage.removeItem('olmos_db_products');
    localStorage.removeItem('olmos_db_categories');
    localStorage.removeItem('olmos_db_orders');
    broadcastChange('PRODUCTS_UPDATED', initialProducts);
    broadcastChange('ORDERS_UPDATED', initialOrders);
  }, [broadcastChange]);

  return (
    <StoreContext.Provider value={{
      products,
      categories,
      orders,
      storeSettings,
      isSyncing,
      addProduct,
      updateProduct,
      deleteProduct,
      updateStock,
      createOrder,
      updateOrderStatus,
      getOrderById,
      updateSettings,
      resetDatabase
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
