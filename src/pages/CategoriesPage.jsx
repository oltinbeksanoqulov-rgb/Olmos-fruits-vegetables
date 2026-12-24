import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';

export default function CategoriesPage() {
  const { categories, products } = useStore();
  const { t, lang } = useLanguage();

  return (
    <div className="py-6 sm:py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#35A853] uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>{t('categoriesHeader')}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-gray-900 dark:text-white">
            {t('categories')}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            {t('categoriesSub')}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {categories.map((cat) => {
            const count = products.filter(p => p.category === cat.id).length;
            const name = lang === 'en' ? cat.nameEn : (lang === 'ru' ? cat.nameRu : cat.name);

            return (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-b from-[#D5EEC7] to-[#C6E5B6] dark:bg-none dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] shadow-soft hover:shadow-soft-hover dark:hover:shadow-dark-hover transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Image Banner */}
                <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-gray-100 dark:bg-[#101A14]">
                  <img
                    src={cat.image}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Category Emoji Badge */}
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/90 dark:bg-[#16241C]/90 backdrop-blur-sm flex items-center justify-center text-xl sm:text-2xl shadow">
                    <span>{cat.icon}</span>
                  </div>

                  <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-white text-[11px] sm:text-xs font-bold bg-[#075B2A]/80 backdrop-blur-sm px-3 py-1 rounded-full">
                    {count} {t('categoryItemCount')}
                  </span>
                </div>

                {/* Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white group-hover:text-[#075B2A] dark:group-hover:text-[#35A853] transition-colors">
                      {name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                      {lang === 'en' && cat.descriptionEn ? cat.descriptionEn : (lang === 'ru' && cat.descriptionRu ? cat.descriptionRu : cat.description)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-bold text-[#075B2A] dark:text-[#35A853] pt-1 sm:pt-2">
                    <span>{t('viewProductsBtn')}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </div>
  );
}
