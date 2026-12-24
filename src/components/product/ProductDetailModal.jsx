import React, { useState } from 'react';
import { X, ShoppingCart, Heart, ShieldCheck, Truck, Sparkles, MapPin, Flame } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';
import { formatUZS } from '../../utils/formatters';

export default function ProductDetailModal({ product, onClose }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToast } = useToast();
  const { t, lang } = useLanguage();

  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const displayName = lang === 'en' && product.nameEn ? product.nameEn : (lang === 'ru' && product.nameRu ? product.nameRu : product.name);
  const displayOrigin = lang === 'en' ? (product.originEn || product.origin || 'Uzbekistan') : (lang === 'ru' ? (product.originRu || product.origin || 'Узбекистан') : (product.origin || 'O\'zbekiston'));
  const displayUnit = lang === 'en' ? (product.unitEn || product.unit) : (lang === 'ru' ? (product.unitRu || product.unit) : product.unit);
  const displayDesc = lang === 'en' && product.descriptionEn ? product.descriptionEn : (lang === 'ru' && product.descriptionRu ? product.descriptionRu : product.description);

  const handleAddToCart = () => {
    if (product.stock <= 0) return;
    addToCart(product, quantity);
    const successMsg = lang === 'en'
      ? `${quantity} ${displayUnit} ${displayName} added to cart!`
      : (lang === 'ru' ? `${quantity} ${displayUnit} ${displayName} добавлено в корзину!` : `${quantity} ${displayUnit} ${displayName} savatga qo'shildi`);
    addToast(successMsg, 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-[#E1F2D6] dark:bg-[#16241C] rounded-3xl shadow-2xl border border-[#075B2A]/20 dark:border-[#273E30] overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 dark:bg-black/60 text-gray-500 hover:text-gray-900 dark:hover:text-white backdrop-blur-sm transition-colors shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Section */}
        <div className="md:w-1/2 relative bg-gray-100 dark:bg-[#101A14] flex items-center justify-center p-6">
          <img
            src={product.image}
            alt={displayName}
            className="w-full h-64 md:h-full object-cover rounded-2xl drop-shadow-md"
          />
          {product.isTop && (
            <span className="absolute top-4 left-4 bg-[#35A853] text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow">
              {t('topBadge')}
            </span>
          )}
        </div>

        {/* Product Details Content */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4">
            
            {/* Badges */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-[#075B2A] dark:text-[#35A853]">
                {product.category}
              </span>
              {product.isOrganic && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {t('organicBadge')}
                </span>
              )}
            </div>

            {/* Title & Origin */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {displayName}
              </h2>
              {displayOrigin && (
                <p className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#075B2A] dark:text-[#35A853]" />
                  <span>{t('originLabel')}: {displayOrigin}</span>
                </p>
              )}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-black text-[#075B2A] dark:text-[#35A853]">
                {formatUZS(product.price)}
              </span>
              <span className="text-sm text-gray-500">
                / 1 {displayUnit}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  {formatUZS(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {displayDesc}
            </p>

            {/* Nutrients & Calories */}
            {product.calories && (
              <div className="flex items-center gap-2 p-2.5 bg-amber-50 dark:bg-amber-950/30 border border-amber-200/50 dark:border-amber-900/30 rounded-xl text-xs text-amber-800 dark:text-amber-300">
                <Flame className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{t('caloriesLabel')}: <strong>{product.calories}</strong></span>
              </div>
            )}

            {/* Guarantees */}
            <div className="space-y-1.5 pt-2 border-t border-gray-100 dark:border-white/5 text-xs text-gray-500 dark:text-gray-400">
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

          {/* Quantity and Actions */}
          <div className="pt-6 border-t border-gray-100 dark:border-white/5 mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                {t('selectQuantity')}:
              </span>
              
              {/* Stepper */}
              <div className="flex items-center gap-3 bg-gray-100 dark:bg-[#101A14] p-1.5 rounded-2xl border border-gray-200 dark:border-[#273E30]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-xl bg-white dark:bg-[#16241C] text-gray-700 dark:text-gray-200 flex items-center justify-center font-bold hover:bg-gray-50 shadow-sm"
                >
                  -
                </button>
                <span className="text-sm font-bold w-12 text-center text-gray-900 dark:text-white">
                  {quantity} {displayUnit}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-xl bg-white dark:bg-[#16241C] text-gray-700 dark:text-gray-200 flex items-center justify-center font-bold hover:bg-gray-50 shadow-sm"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total Calculation & Add Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => toggleWishlist(product.id)}
                type="button"
                className="p-3.5 rounded-2xl border border-gray-200 dark:border-[#273E30] hover:bg-rose-50 dark:hover:bg-rose-950/30 text-gray-400 hover:text-rose-500 transition-colors"
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted(product.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>

              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-1 py-3.5 px-6 rounded-2xl bg-[#075B2A] hover:bg-[#0A7A38] text-white font-bold flex items-center justify-between shadow-lg shadow-[#075B2A]/20 transition-all active:scale-98"
              >
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  <span>{t('addToCart')}</span>
                </div>
                <span className="text-sm font-extrabold bg-black/20 px-2.5 py-1 rounded-xl">
                  {formatUZS(product.price * quantity)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
