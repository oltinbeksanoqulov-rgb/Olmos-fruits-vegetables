import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tag, Sparkles, ArrowRight, Percent } from 'lucide-react';
import ProductCard from '../product/ProductCard';
import ProductDetailModal from '../product/ProductDetailModal';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';

export default function SpecialOffers() {
  const { products } = useStore();
  const { t, lang } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Products with discounts
  const saleProducts = products.filter(p => p.originalPrice && p.originalPrice > p.price).slice(0, 4);

  return (
    <section className="py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        
        {/* Free Courier Highlight Banner */}
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#075B2A] via-emerald-800 to-teal-900 text-white p-5 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-lg">
          <div className="space-y-2 relative z-10">
            <span className="inline-block bg-white/20 backdrop-blur-sm text-[11px] sm:text-xs font-black uppercase px-3 py-1 rounded-full">
              {t('freeCourierBadge')}
            </span>
            <h3 className="text-xl sm:text-3xl font-black">
              {t('freeCourierTitle')}
            </h3>
            <p className="text-xs sm:text-sm text-teal-100 max-w-xl">
              {t('freeCourierDesc')}
            </p>
          </div>
          <div className="pt-2 md:pt-0 relative z-10 shrink-0">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-emerald-400 text-gray-900 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl text-xs sm:text-sm font-bold shadow hover:bg-emerald-300 transition-colors"
            >
              <span>{t('exploreCatalog')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <span className="absolute -bottom-6 right-4 sm:right-10 text-8xl sm:text-9xl opacity-15 pointer-events-none">
            🚚
          </span>
        </div>

        {/* Discounted Products Grid */}
        {saleProducts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-rose-500 uppercase tracking-wider mb-1">
                  <Percent className="w-4 h-4" />
                  <span>{t('discountedPrices')}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0B2E18] dark:text-white">
                  {t('specialOffers')}
                </h3>
              </div>
              <Link
                to="/products?filter=sale"
                className="text-xs sm:text-sm font-bold text-[#075B2A] dark:text-[#35A853] hover:underline"
              >
                {t('viewAll')} →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {saleProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={setSelectedProduct}
                />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
