import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';

export default function CategoryPills() {
  const { categories } = useStore();
  const { t, lang } = useLanguage();

  return (
    <section className="py-3 sm:py-8">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
          {categories.slice(0, 4).map((cat) => {
            const name = (lang === 'en' ? cat.nameEn : (lang === 'ru' ? cat.nameRu : cat.name)) || cat.name;
            const targetUrl = cat.id === 'organic' || cat.id === 'seasonal'
              ? `/products?filter=${cat.id}`
              : `/products?category=${cat.id}`;

            return (
              <Link
                key={cat.id}
                to={targetUrl}
                className="group flex items-center justify-between p-2 sm:p-4 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#BFE2AE] to-[#D4ECC6] dark:bg-none dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] hover:border-[#075B2A]/60 dark:hover:border-[#35A853]/40 shadow-soft hover:shadow-soft-hover dark:hover:shadow-dark-hover transition-all duration-300 hover:-translate-y-0.5 active:scale-98 overflow-hidden"
              >
                <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                  {/* Category Emoji Icon */}
                  <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#075B2A]/15 dark:bg-[#1F3127] flex items-center justify-center text-base sm:text-2xl shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <span>{cat.icon}</span>
                  </div>

                  {/* Text Container */}
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[11px] sm:text-sm md:text-base text-[#0B2E18] dark:text-gray-100 group-hover:text-[#075B2A] dark:group-hover:text-[#35A853] transition-colors leading-tight line-clamp-2 break-words">
                      {name}
                    </h3>
                    <p className="text-[9px] sm:text-xs text-[#235234] dark:text-gray-500 mt-0.5 whitespace-nowrap font-medium">
                      {cat.count || 10}+ {t('categoryItemCount')}
                    </p>
                  </div>
                </div>

                {/* Arrow hidden on mobile to give text 100% space without truncation */}
                <div className="hidden sm:flex w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-[#075B2A]/15 dark:bg-white/5 group-hover:bg-[#075B2A] group-hover:text-white dark:group-hover:bg-[#35A853] items-center justify-center text-[#075B2A] dark:text-gray-400 transition-all shrink-0 ml-1">
                  <ChevronRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
