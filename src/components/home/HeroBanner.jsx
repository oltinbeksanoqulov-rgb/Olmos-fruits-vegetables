import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function HeroBanner() {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: t('heroSlide1Title'),
      subtitle: t('heroSlide1Subtitle'),
      tagline: t('heroSlide1Tagline'),
      description: t('heroSlide1Desc'),
      image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1200&q=80",
      accent: t('heroSlide1Accent')
    },
    {
      title: t('heroSlide2Title'),
      subtitle: t('heroSlide2Subtitle'),
      tagline: t('heroSlide2Tagline'),
      description: t('heroSlide2Desc'),
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
      accent: t('heroSlide2Accent')
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeSlide] || slides[0];

  return (
    <section className="relative overflow-hidden pt-2 pb-6 sm:pt-4 sm:pb-10 lg:pt-6 lg:pb-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl sm:rounded-3xl lg:rounded-[36px] bg-gradient-to-br from-[#B4DC9F] via-[#C6E6B5] to-[#A4D28D] dark:from-[#132219] dark:via-[#16271D] dark:to-[#0F1B13] border border-[#075B2A]/25 dark:border-white/5 p-4 sm:p-7 lg:p-10 overflow-hidden shadow-lg shadow-[#075B2A]/15 transition-colors duration-300">
          
          {/* Background Ambient Glows */}
          <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-[#35A853]/30 dark:bg-[#35A853]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-60 sm:w-80 h-60 sm:h-80 bg-[#075B2A]/20 dark:bg-[#075B2A]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            
            {/* Left Column: Headlines & CTA */}
            <div className="lg:col-span-7 space-y-3 sm:space-y-4">
              
              {/* Pill badge */}
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#075B2A]/12 dark:bg-[#1E3126] border border-[#075B2A]/25 dark:border-[#35A853]/30 shadow-sm backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#075B2A] dark:text-[#35A853]" />
                <span className="text-[10px] sm:text-xs font-bold text-[#075B2A] dark:text-[#35A853] uppercase tracking-wider">
                  {current.accent}
                </span>
              </div>

              {/* Headline - refined, scaled down proportionally as requested */}
              <div className="space-y-1 sm:space-y-2">
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-gray-900 dark:text-white leading-[1.2] break-words">
                  <span className="text-[#075B2A] dark:text-[#35A853] block">
                    {current.title}
                  </span>
                  <span className="text-[#12331E] dark:text-gray-100 block">
                    {current.subtitle}
                  </span>
                </h1>
                <p className="text-xs sm:text-base md:text-lg font-bold text-[#1B4229] dark:text-gray-200 leading-snug">
                  {current.tagline}
                </p>
                <p className="text-xs sm:text-sm text-[#2A4D36] dark:text-gray-400 max-w-xl leading-relaxed">
                  {current.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <Link
                  to="/products"
                  className="px-4 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-[#075B2A] hover:bg-[#0A7A38] text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-[#075B2A]/25 hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95"
                >
                  <ShoppingCart className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  <span>{t('shopNow')}</span>
                </Link>

                <Link
                  to="/categories"
                  className="px-4 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-[#E0F3D5] dark:bg-[#1F3127]/80 hover:bg-[#ECF8E4] dark:hover:bg-[#253A2E] text-[#075B2A] dark:text-gray-100 border border-[#075B2A]/30 dark:border-white/10 font-bold text-xs sm:text-sm flex items-center gap-2 hover:-translate-y-0.5 transition-all shadow-sm active:scale-95"
                >
                  <span>{t('exploreProducts')}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#075B2A] dark:text-[#35A853]" />
                </Link>
              </div>

              {/* Mini bullet proofs */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-6 pt-1 text-[10px] sm:text-xs font-semibold text-[#1B4229] dark:text-gray-300">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#075B2A] dark:text-[#35A853] shrink-0" />
                  <span>{t('proofDelivery')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#075B2A] dark:text-[#35A853] shrink-0" />
                  <span>{t('proofQuality')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#075B2A] dark:text-[#35A853] shrink-0" />
                  <span>{t('proofPayment')}</span>
                </div>
              </div>

            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-md aspect-square rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 border-[#EAF6E3]/90 dark:border-white/10 group">
                <img
                  src={current.image}
                  alt="Olmos Fruit and Veg Fresh Harvest"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />

                {/* Floating badge 1: Top Rated */}
                <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 bg-[#DFF2D4]/95 dark:bg-[#16241C]/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-lg border border-[#075B2A]/20 dark:border-white/10 flex items-center gap-2 sm:gap-2.5 animate-in fade-in slide-in-from-top-2 duration-500">
                  <span className="text-lg sm:text-2xl">🍇</span>
                  <div>
                    <p className="text-[8px] sm:text-[10px] text-[#265436] dark:text-gray-400 font-semibold uppercase">{t('floatingBadge1Top')}</p>
                    <p className="text-[10px] sm:text-xs font-black text-[#0B2E18] dark:text-white leading-tight">{t('floatingBadge1Bottom')}</p>
                  </div>
                </div>

                {/* Floating badge 2: Delivery */}
                <div className="absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 bg-[#DFF2D4]/95 dark:bg-[#16241C]/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-lg border border-[#075B2A]/20 dark:border-white/10 flex items-center gap-2 sm:gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#B8E0A3] dark:bg-emerald-950 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] font-bold text-xs sm:text-base">
                    ⚡
                  </div>
                  <div>
                    <p className="text-[8px] sm:text-[10px] text-[#265436] dark:text-gray-400 font-semibold uppercase">{t('floatingBadge2Top')}</p>
                    <p className="text-[10px] sm:text-xs font-black text-[#0B2E18] dark:text-white leading-tight">{t('floatingBadge2Bottom')}</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center items-center gap-2 mt-4 sm:mt-6">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === idx
                    ? 'w-7 sm:w-8 bg-[#075B2A] dark:bg-[#35A853]'
                    : 'w-2 bg-[#075B2A]/25 dark:bg-white/20 hover:bg-[#075B2A]/45'
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
