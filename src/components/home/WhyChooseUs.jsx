import React from 'react';
import { CheckCircle2, ShieldCheck, Zap, CreditCard, Headphones } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const reasons = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#075B2A] dark:text-[#35A853]" />,
      title: t('feature1Title'),
      desc: t('feature1Desc')
    },
    {
      icon: <Zap className="w-6 h-6 text-[#075B2A] dark:text-[#35A853]" />,
      title: t('feature2Title'),
      desc: t('feature2Desc')
    },
    {
      icon: <CreditCard className="w-6 h-6 text-[#075B2A] dark:text-[#35A853]" />,
      title: t('feature3Title'),
      desc: t('feature3Desc')
    },
    {
      icon: <Headphones className="w-6 h-6 text-[#075B2A] dark:text-[#35A853]" />,
      title: t('feature4Title'),
      desc: t('feature4Desc')
    }
  ];

  return (
    <section className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-black text-[#0B2E18] dark:text-white mb-6">
          {t('whyChooseUs')}
        </h2>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {reasons.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-5 rounded-3xl bg-gradient-to-br from-[#BFE2AE] to-[#D5EDC8] dark:bg-none dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] shadow-soft hover:shadow-soft-hover dark:hover:shadow-dark-hover transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#075B2A]/15 dark:bg-emerald-950/50 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#075B2A] dark:text-[#35A853] shrink-0" />
                  <h3 className="font-bold text-sm sm:text-base text-[#0B2E18] dark:text-gray-100 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-[#235234] dark:text-gray-400 mt-0.5 font-medium">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
