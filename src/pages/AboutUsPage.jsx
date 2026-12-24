import React from 'react';
import { Award, Leaf, Users, ShieldCheck, HeartHandshake, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function AboutUsPage() {
  const { t } = useLanguage();

  return (
    <div className="py-8 sm:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hero Banner */}
        <div className="relative rounded-3xl lg:rounded-[40px] bg-gradient-to-r from-[#075B2A] to-[#0A7A38] text-white p-8 sm:p-14 overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-black uppercase tracking-wider">
              {t('aboutStoryTag')}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black leading-tight">
              {t('aboutStoryTitle')}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              {t('aboutStoryDesc')}
            </p>
          </div>
          <span className="absolute -bottom-10 -right-10 text-[180px] opacity-15 pointer-events-none select-none">
            🍇
          </span>
        </div>

        {/* 3 Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-[#C6E6B7] to-[#DCF0CF] dark:bg-none dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] shadow-soft space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-[#075B2A] dark:text-[#35A853]">
              <Leaf className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {t('aboutVal1Title')}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {t('aboutVal1Desc')}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-gradient-to-br from-[#C6E6B7] to-[#DCF0CF] dark:bg-none dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] shadow-soft space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-[#075B2A] dark:text-[#35A853]">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {t('aboutVal2Title')}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {t('aboutVal2Desc')}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-gradient-to-br from-[#C6E6B7] to-[#DCF0CF] dark:bg-none dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] shadow-soft space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-[#075B2A] dark:text-[#35A853]">
              <HeartHandshake className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {t('aboutVal3Title')}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {t('aboutVal3Desc')}
            </p>
          </div>
        </div>

        {/* Stats Counter */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#B8DEA5] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl sm:text-4xl font-black text-[#075B2A] dark:text-[#35A853]">50 000+</p>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-semibold mt-1">{t('statCustomersLabel')}</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-black text-[#075B2A] dark:text-[#35A853]">150+</p>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-semibold mt-1">{t('statProductsLabel')}</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-black text-[#075B2A] dark:text-[#35A853]">{t('statDeliveryVal')}</p>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-semibold mt-1">{t('statDeliveryLabel')}</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-black text-[#075B2A] dark:text-[#35A853]">4.9 / 5.0</p>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-semibold mt-1">{t('statRatingLabel')}</p>
          </div>
        </div>

      </div>
    </div>
  );
}
