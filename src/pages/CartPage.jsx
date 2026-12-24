import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { formatUZS } from '../utils/formatters';

export default function CartPage() {
  const {
    items,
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

  if (items.length === 0) {
    return (
      <div className="py-16 min-h-[65vh] flex items-center justify-center">
        <div className="text-center p-8 max-w-md mx-auto space-y-4">
          <div className="w-24 h-24 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] mx-auto shadow-inner">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white">
            {t('emptyCartTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            {t('emptyCartDesc')}
          </p>
          <div className="pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#075B2A] hover:bg-[#0A7A38] text-white font-bold rounded-2xl text-sm shadow transition-all"
            >
              <span>{t('startShopping')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 sm:py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white">
              {t('yourCart')}
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {items.length} {lang === 'en' ? 'items selected' : (lang === 'ru' ? 'товаров выбрано' : 'xil mahsulot tanlandi')}
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-xs font-semibold text-rose-500 hover:text-rose-600 hover:underline"
          >
            {t('clearCart')}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Cart Items Table / List */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-3xl p-6 shadow-soft divide-y divide-[#075B2A]/10 dark:divide-white/5">
              {items.map((item) => {
                const displayName = (lang === 'en' && item.nameEn) ? item.nameEn : ((lang === 'ru' && item.nameRu) ? item.nameRu : item.name);
                const displayUnit = (lang === 'en' && item.unitEn) ? item.unitEn : ((lang === 'ru' && item.unitRu) ? item.unitRu : item.unit);
                return (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={displayName}
                        className="w-20 h-20 rounded-2xl object-cover bg-gray-50 shrink-0"
                      />
                      <div>
                        <h3 className="font-bold text-base text-gray-900 dark:text-white">
                          {displayName}
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {formatUZS(item.price)} / {displayUnit}
                        </p>
                      </div>
                    </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    {/* Stepper */}
                    <div className="flex items-center bg-gray-100 dark:bg-[#101A14] rounded-xl p-1 border border-gray-200 dark:border-[#273E30]">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-[#16241C]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center text-xs font-bold text-gray-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-[#16241C]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Line total */}
                    <span className="text-base font-black text-[#075B2A] dark:text-[#35A853] min-w-[100px] text-right">
                      {formatUZS(item.price * item.quantity)}
                    </span>

                    {/* Trash */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-gray-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                      title={lang === 'en' ? 'Remove' : (lang === 'ru' ? 'Удалить' : 'O\'chirish')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-3xl p-6 shadow-soft space-y-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/5 pb-3">
                {t('orderSummary')}
              </h2>

              {/* Calculation list */}
              <div className="space-y-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                <div className="flex justify-between">
                  <span>{t('itemsTotal')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{formatUZS(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                    <span>{t('discount')}</span>
                    <span>-{formatUZS(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>{t('deliveryFee')}</span>
                  <span>{deliveryFee === 0 ? <strong className="text-emerald-600">{t('freeDelivery')}</strong> : formatUZS(deliveryFee)}</span>
                </div>
                <div className="border-t border-gray-200 dark:border-[#273E30] pt-3 flex justify-between items-baseline">
                  <span className="text-base font-bold text-gray-900 dark:text-white">{t('totalAmount')}:</span>
                  <span className="text-2xl font-black text-[#075B2A] dark:text-[#35A853]">{formatUZS(total)}</span>
                </div>
              </div>

              {/* Submit */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 px-6 bg-[#075B2A] hover:bg-[#0A7A38] text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#075B2A]/20 transition-all active:scale-98"
              >
                <span>{t('checkoutButton')}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="space-y-2 pt-2 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#35A853]" />
                  <span>{t('deliveryEstimate')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#35A853]" />
                  <span>{t('qualityAssurance')}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
