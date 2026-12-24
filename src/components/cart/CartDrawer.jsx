import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import { formatUZS } from '../../utils/formatters';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryFee,
    discountAmount,
    total
  } = useCart();
  const { t, lang } = useLanguage();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleProceedToCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#E1F2D6] dark:bg-[#16241C] shadow-2xl border-l border-[#075B2A]/20 dark:border-[#273E30] flex flex-col justify-between animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-5 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-[#075B2A] dark:text-[#35A853]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  {t('yourCart')}
                </h2>
                <p className="text-xs text-gray-500">
                  {items.length} {lang === 'en' ? 'items' : (lang === 'ru' ? 'товаров' : 'xil mahsulot')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-xs text-gray-400 hover:text-rose-500 font-medium px-2 py-1 rounded transition-colors"
                >
                  {t('clearCart')}
                </button>
              )}
              <button
                onClick={closeCart}
                className="p-2 rounded-xl text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-gray-100 dark:divide-white/5">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center text-[#075B2A] dark:text-[#35A853]">
                  <ShoppingBag className="w-10 h-10 opacity-60" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200">
                    {t('emptyCartTitle')}
                  </h3>
                  <p className="text-xs text-gray-500 max-w-xs mt-1">
                    {t('emptyCartDesc')}
                  </p>
                </div>
                <button
                  onClick={() => {
                    closeCart();
                    navigate('/products');
                  }}
                  className="px-6 py-2.5 bg-[#075B2A] hover:bg-[#0A7A38] text-white text-xs font-bold rounded-xl transition-all shadow"
                >
                  {t('startShopping')}
                </button>
              </div>
            ) : (
              items.map((item) => {
                const displayName = (lang === 'en' && item.nameEn) ? item.nameEn : ((lang === 'ru' && item.nameRu) ? item.nameRu : item.name);
                const displayUnit = (lang === 'en' && item.unitEn) ? item.unitEn : ((lang === 'ru' && item.unitRu) ? item.unitRu : item.unit);
                return (
                  <div key={item.id} className="pt-4 first:pt-0 flex items-center gap-3">
                    {/* Thumbnail */}
                    <img
                      src={item.image}
                      alt={displayName}
                      className="w-16 h-16 rounded-2xl object-cover bg-gray-50 dark:bg-[#101A14] shrink-0"
                    />

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-gray-800 dark:text-gray-100 truncate">
                        {displayName}
                      </h4>
                      <p className="text-xs text-gray-400">
                        {formatUZS(item.price)} / {displayUnit}
                      </p>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center bg-gray-100 dark:bg-[#101A14] rounded-lg p-0.5 border border-gray-200 dark:border-[#273E30]">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-6 h-6 rounded flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-[#16241C]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-gray-900 dark:text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-6 h-6 rounded flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-[#16241C]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-extrabold text-[#075B2A] dark:text-[#35A853] ml-auto">
                          {formatUZS(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-gray-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors shrink-0"
                      title={lang === 'en' ? 'Remove' : (lang === 'ru' ? 'Удалить' : 'O\'chirish')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout Total */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#075B2A]/20 dark:border-white/5 bg-[#CBE5BC] dark:bg-[#101A14]/70 space-y-4">
              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-gray-600 dark:text-gray-300">
                <div className="flex justify-between">
                  <span>{t('itemsTotal')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{formatUZS(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                    <span>{t('discount')}</span>
                    <span>-{formatUZS(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>{t('deliveryFee')}</span>
                  <span>{deliveryFee === 0 ? <strong className="text-emerald-600 dark:text-emerald-400">{t('freeDelivery')}</strong> : formatUZS(deliveryFee)}</span>
                </div>
                <div className="border-t border-gray-200 dark:border-[#273E30] pt-2 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{t('totalAmount')}:</span>
                  <span className="text-xl font-black text-[#075B2A] dark:text-[#35A853]">{formatUZS(total)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 px-4 bg-[#075B2A] hover:bg-[#0A7A38] text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#075B2A]/20 transition-all active:scale-98"
              >
                <span>{t('checkoutButton')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
