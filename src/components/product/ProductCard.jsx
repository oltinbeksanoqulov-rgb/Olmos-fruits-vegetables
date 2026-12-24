import React, { useState } from 'react';
import { ShoppingCart, Heart, Plus, Minus, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';
import { formatUZS } from '../../utils/formatters';

export default function ProductCard({ product, onSelect }) {
  const { addToCart, items } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToast } = useToast();
  const { t, lang } = useLanguage();

  const [isAdding, setIsAdding] = useState(false);

  // Check if item is already in cart
  const cartItem = items.find(i => i.id === product.id);
  const cartQuantity = cartItem ? cartItem.quantity : 0;

  const displayName = lang === 'en' && product.nameEn ? product.nameEn : (lang === 'ru' && product.nameRu ? product.nameRu : product.name);
  const displayOrigin = lang === 'en' ? (product.originEn || product.origin || 'Uzbekistan') : (lang === 'ru' ? (product.originRu || product.origin || 'Узбекистан') : (product.origin || 'O\'zbekiston'));
  const displayUnit = lang === 'en' ? (product.unitEn || product.unit) : (lang === 'ru' ? (product.unitRu || product.unit) : product.unit);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (product.stock <= 0) {
      const outMsg = lang === 'en' ? 'Sorry, this product is currently out of stock' : (lang === 'ru' ? 'Извините, товар сейчас отсутствует' : 'Kechirasiz, mahsulot hozirda qolmagan');
      addToast(outMsg, 'error');
      return;
    }
    setIsAdding(true);
    addToCart(product, 1);
    const successMsg = lang === 'en' ? `${displayName} added to cart!` : (lang === 'ru' ? `${displayName} добавлен в корзину!` : `${displayName} savatga qo'shildi!`);
    addToast(successMsg, 'success');
    setTimeout(() => setIsAdding(false), 800);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id);
    const inWishlist = !isWishlisted(product.id);
    const wishMsg = inWishlist
      ? (lang === 'en' ? `${displayName} added to wishlist` : (lang === 'ru' ? `${displayName} добавлен в избранное` : `${displayName} sevimlilarga qo'shildi`))
      : (lang === 'en' ? `${displayName} removed from wishlist` : (lang === 'ru' ? `${displayName} удален из избранного` : `${displayName} sevimlilardan o'chirildi`));
    addToast(wishMsg, inWishlist ? 'success' : 'info');
  };

  return (
    <div
      onClick={() => onSelect && onSelect(product)}
      className="group relative bg-gradient-to-b from-[#D5EEC7] via-[#E1F3D6] to-[#C8E7B8] dark:bg-none dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] hover:border-[#075B2A]/55 rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-soft-hover dark:hover:shadow-dark-hover hover:-translate-y-1 cursor-pointer"
    >
      {/* Top Badges & Wishlist Header */}
      <div className="flex items-center justify-between w-full mb-2 sm:mb-3 z-10">
        <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
          {product.isTop && (
            <span className="bg-[#35A853] text-white text-[9px] sm:text-[10px] font-black px-2 sm:px-2.5 py-0.5 rounded-full shadow-sm tracking-wide uppercase">
              {t('topBadge')}
            </span>
          )}
          {product.isOrganic && (
            <span className="bg-emerald-100 dark:bg-emerald-950/80 text-[#075B2A] dark:text-[#35A853] text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full">
              {t('organicBadge')}
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-rose-500 text-white text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full">
              SALE
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          type="button"
          aria-label="Wishlist"
          className="p-1.5 sm:p-2 rounded-full bg-[#EAF7E2]/90 dark:bg-[#1F3127]/90 text-[#2E5D3D] dark:text-gray-400 hover:text-rose-500 border border-[#075B2A]/15 dark:border-transparent shadow-sm transition-all duration-200 active:scale-90"
        >
          <Heart
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
              isWishlisted(product.id) ? 'fill-rose-500 text-rose-500' : ''
            }`}
          />
        </button>
      </div>

      {/* Product Image */}
      <div className="relative aspect-square w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#BFE0AE] dark:bg-[#111A14] mb-3 sm:mb-4 flex items-center justify-center group-hover:scale-102 transition-transform duration-300 border border-[#075B2A]/15 dark:border-transparent">
        <img
          src={product.image}
          alt={displayName}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
        />
        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-rose-600 text-white text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              {t('outOfStock')}
            </span>
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="flex-1 flex flex-col justify-end space-y-1.5 sm:space-y-2">
        <div>
          <h3 className="font-bold text-sm sm:text-lg text-[#0B2E18] dark:text-gray-100 group-hover:text-[#075B2A] dark:group-hover:text-[#35A853] transition-colors line-clamp-1">
            {displayName}
          </h3>
          <p className="text-[10px] sm:text-xs text-[#2C593B] dark:text-gray-500 truncate mt-0.5 font-medium">
            {displayOrigin}
          </p>
        </div>

        {/* Price and Unit */}
        <div className="flex items-baseline gap-1.5 sm:gap-2 pt-0.5">
          <span className="text-sm sm:text-lg font-black text-[#075B2A] dark:text-[#35A853]">
            {formatUZS(product.price)}
          </span>
          <span className="text-[10px] sm:text-xs font-semibold text-gray-400">
            / {displayUnit}
          </span>
          {product.originalPrice && (
            <span className="text-[10px] sm:text-xs text-gray-400 line-through ml-auto">
              {formatUZS(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Add To Cart Button */}
        <div className="pt-1.5 sm:pt-2">
          {cartQuantity > 0 ? (
            <div className="flex items-center justify-between bg-emerald-50 dark:bg-[#1F3127] border border-[#075B2A]/20 dark:border-[#35A853]/30 rounded-xl sm:rounded-2xl p-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product, -1);
                }}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-white dark:bg-[#16241C] text-[#075B2A] dark:text-[#35A853] flex items-center justify-center shadow-sm hover:bg-gray-100 transition-colors"
              >
                <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
              <span className="text-[11px] sm:text-xs font-bold text-gray-900 dark:text-white px-1 sm:px-2">
                {cartQuantity} {displayUnit}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product, 1);
                }}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-[#075B2A] dark:bg-[#35A853] text-white flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity"
              >
                <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className={`w-full py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl sm:rounded-2xl flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-bold transition-all duration-200 shadow-sm active:scale-95 ${
                product.stock <= 0
                  ? 'bg-gray-200 dark:bg-white/10 text-gray-400 cursor-not-allowed'
                  : isAdding
                  ? 'bg-[#35A853] text-white'
                  : 'bg-[#075B2A] hover:bg-[#096e33] dark:bg-[#075B2A] dark:hover:bg-[#0A7A38] text-white hover:shadow-soft'
              }`}
            >
              {isAdding ? (
                <>
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-in zoom-in" />
                  <span>{t('addedToast')}</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>{t('addToCart')}</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
