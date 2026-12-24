import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, Grid, List, Sparkles, X, RotateCcw } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import ProductDetailModal from '../components/product/ProductDetailModal';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { useWishlist } from '../context/WishlistContext';
import { formatUZS } from '../utils/formatters';

export default function ProductsPage() {
  const { products, categories } = useStore();
  const { t, lang } = useLanguage();
  const { wishlist } = useWishlist();
  const [searchParams, setSearchParams] = useSearchParams();

  // Active filters from URL query or state
  const categoryParam = searchParams.get('category') || 'all';
  const filterParam = searchParams.get('filter') || '';
  const searchParam = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [sortBy, setSortBy] = useState('popular'); // popular, price-asc, price-desc, rating
  const [priceRange, setPriceRange] = useState(150000); // max price filter
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Sync state if URL changes
  React.useEffect(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
    if (searchParam !== null) setSearchQuery(searchParam);
  }, [categoryParam, searchParam]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      // Category filter
      if (selectedCategory !== 'all' && prod.category !== selectedCategory) {
        return false;
      }

      // Filter tags (organic, seasonal, sale, wishlist)
      if (filterParam === 'organic' && !prod.isOrganic) return false;
      if (filterParam === 'seasonal' && !prod.isSeasonal) return false;
      if (filterParam === 'sale' && !prod.originalPrice) return false;
      if (filterParam === 'wishlist' && !wishlist.includes(prod.id)) return false;

      // Price limit
      if (prod.price > priceRange) return false;

      // In stock
      if (onlyInStock && prod.stock <= 0) return false;

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = prod.name.toLowerCase().includes(query);
        const matchesEn = prod.nameEn && prod.nameEn.toLowerCase().includes(query);
        const matchesRu = prod.nameRu && prod.nameRu.toLowerCase().includes(query);
        const matchesDesc = prod.description && prod.description.toLowerCase().includes(query);
        const matchesOrigin = prod.origin && prod.origin.toLowerCase().includes(query);
        if (!matchesName && !matchesEn && !matchesRu && !matchesDesc && !matchesOrigin) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      // Default: popular
      return (b.isTop ? 1 : 0) - (a.isTop ? 1 : 0);
    });
  }, [products, selectedCategory, filterParam, priceRange, onlyInStock, searchQuery, sortBy, wishlist]);

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setPriceRange(150000);
    setOnlyInStock(false);
    setSortBy('popular');
    setSearchParams({});
  };

  const getPageTitle = () => {
    if (filterParam === 'wishlist') {
      return lang === 'en' ? 'Wishlist' : (lang === 'ru' ? 'Избранные товары' : 'Sevimlilar ro\'yxati');
    }
    if (filterParam === 'organic') {
      return lang === 'en' ? 'Organic Products' : (lang === 'ru' ? 'Органические продукты' : 'Organik mahsulotlar');
    }
    if (filterParam === 'seasonal') {
      return lang === 'en' ? 'Seasonal Produce' : (lang === 'ru' ? 'Сезонные продукты' : 'Mavsumiy ne\'matlar');
    }
    if (filterParam === 'sale') {
      return lang === 'en' ? 'Sale & Special Offers' : (lang === 'ru' ? 'Товары со скидкой' : 'Chegirmadagi mahsulotlar');
    }
    return t('products');
  };

  return (
    <div className="py-6 sm:py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] sm:text-xs font-bold text-[#35A853] uppercase tracking-wider">
                {t('catalogSubtitle')}
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-gray-900 dark:text-white mt-1">
                {getPageTitle()}
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {filteredProducts.length} {t('totalProductsFound')}
              </p>
            </div>

            {/* Top Toolbar (Search & Sort) */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {/* Search input */}
              <div className="relative flex-1 sm:flex-none sm:min-w-[220px]">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white dark:bg-[#16241C] border border-gray-200 dark:border-[#273E30] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort Selector */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="py-2 px-3 text-xs sm:text-sm bg-white dark:bg-[#16241C] border border-gray-200 dark:border-[#273E30] rounded-2xl text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#075B2A] font-semibold"
              >
                <option value="popular">{t('sortPopular')}</option>
                <option value="price-asc">{t('sortPriceAsc')}</option>
                <option value="price-desc">{t('sortPriceDesc')}</option>
                <option value="rating">{t('sortRating')}</option>
              </select>

              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setIsFilterDrawerOpen(true)}
                className="lg:hidden p-2.5 bg-white dark:bg-[#16241C] border border-gray-200 dark:border-[#273E30] rounded-2xl text-gray-700 dark:text-gray-200 flex items-center gap-1.5 text-xs font-bold"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#075B2A] dark:text-[#35A853]" />
                <span>{t('filtersTitle')}</span>
              </button>
            </div>
          </div>

          {/* Quick Category Tabs Bar */}
          <div className="flex items-center gap-2 overflow-x-auto py-3 sm:py-4 scrollbar-none">
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchParams({});
              }}
              className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shadow-sm ${
                selectedCategory === 'all' && !filterParam
                  ? 'bg-[#075B2A] dark:bg-[#35A853] text-white'
                  : 'bg-[#CBE6BC] dark:bg-[#16241C] text-[#0B2E18] dark:text-gray-300 hover:bg-[#B8DCA5] dark:hover:bg-white/5 border border-[#075B2A]/20 dark:border-[#273E30]'
              }`}
            >
              {t('allProductsCount')} ({products.length})
            </button>

            {categories.map((cat) => {
              const name = lang === 'en' ? cat.nameEn : (lang === 'ru' ? cat.nameRu : cat.name);
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSearchParams({ category: cat.id });
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shadow-sm ${
                    isSelected
                      ? 'bg-[#075B2A] dark:bg-[#35A853] text-white'
                      : 'bg-[#CBE6BC] dark:bg-[#16241C] text-[#0B2E18] dark:text-gray-300 hover:bg-[#B8DCA5] dark:hover:bg-white/5 border border-[#075B2A]/20 dark:border-[#273E30]'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Layout with Sidebar Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8">
          
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-1 space-y-6">
            <div className="bg-[#D5EEC7] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-3xl p-6 shadow-soft space-y-6 sticky top-24">
              
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#075B2A] dark:text-[#35A853]" />
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">{t('filtersTitle')}</h3>
                </div>
                <button
                  onClick={resetAllFilters}
                  className="text-xs text-[#075B2A] dark:text-[#35A853] hover:underline flex items-center gap-1 font-semibold"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{t('clearFilters')}</span>
                </button>
              </div>

              {/* Price Range */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-gray-700 dark:text-gray-300">
                  <span>{t('maxPriceLabel')}:</span>
                  <span className="text-[#075B2A] dark:text-[#35A853] font-black">{formatUZS(priceRange)}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="150000"
                  step="5000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-[#075B2A] dark:accent-[#35A853] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-gray-400">
                  <span>5 000 UZS</span>
                  <span>150 000 UZS</span>
                </div>
              </div>

              {/* Availability Filter */}
              <div className="pt-4 border-t border-gray-100 dark:border-white/5">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyInStock}
                    onChange={(e) => setOnlyInStock(e.target.checked)}
                    className="w-4 h-4 rounded text-[#075B2A] focus:ring-[#075B2A] accent-[#075B2A]"
                  />
                  <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">
                    {t('onlyInStockLabel')}
                  </span>
                </label>
              </div>

              {/* Quick Tag Badges */}
              <div className="pt-4 border-t border-gray-100 dark:border-white/5 space-y-2">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{t('quickPicks')}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSearchParams({ filter: 'organic' })}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                      filterParam === 'organic'
                        ? 'bg-emerald-700 text-white'
                        : 'bg-emerald-50 dark:bg-emerald-950/40 text-[#075B2A] dark:text-[#35A853]'
                    }`}
                  >
                    🌿 {t('organicBadge')}
                  </button>
                  <button
                    onClick={() => setSearchParams({ filter: 'seasonal' })}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                      filterParam === 'seasonal'
                        ? 'bg-emerald-700 text-white'
                        : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    🍅 {t('seasonalBadge')}
                  </button>
                  <button
                    onClick={() => setSearchParams({ filter: 'sale' })}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                      filterParam === 'sale'
                        ? 'bg-rose-700 text-white'
                        : 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    🔥 {t('saleBadge')}
                  </button>
                </div>
              </div>

            </div>
          </aside>

          {/* Product Grid Area */}
          <main className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4 lg:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                  />
                ))}
              </div>
            ) : (
              /* Empty state */
              <div className="bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-8 sm:p-12 text-center space-y-4">
                <span className="text-5xl sm:text-6xl block">🔍</span>
                <h3 className="text-base sm:text-lg font-bold text-gray-800 dark:text-gray-200">
                  {t('noProductsFound')}
                </h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  {t('noProductsDesc')}
                </p>
                <button
                  onClick={resetAllFilters}
                  className="px-6 py-2.5 bg-[#075B2A] hover:bg-[#0A7A38] text-white rounded-2xl text-xs font-bold transition-colors shadow"
                >
                  {t('showAllProducts')}
                </button>
              </div>
            )}
          </main>

        </div>

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
