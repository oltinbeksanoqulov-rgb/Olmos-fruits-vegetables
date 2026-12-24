import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import ProductCard from '../product/ProductCard';
import ProductDetailModal from '../product/ProductDetailModal';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';

export default function PopularProducts() {
  const { products } = useStore();
  const { t } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter top or best sellers
  const popularList = products.filter(p => p.isTop || p.rating >= 4.8).slice(0, 5);

  return (
    <section className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-6 sm:mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#35A853] uppercase tracking-wider mb-1">
              <Flame className="w-4 h-4" />
              <span>{t('customerChoiceBadge')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2E18] dark:text-white">
              {t('popularProducts')}
            </h2>
          </div>

          <Link
            to="/products"
            className="group flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#075B2A] dark:text-[#35A853] hover:underline"
          >
            <span>{t('viewAll')}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Product Cards Grid - 5 items matching mockup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {popularList.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
