import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Mail, ShieldCheck, Truck, Headphones, Award } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t, lang } = useLanguage();

  return (
    <footer className="bg-[#C4E3B3] dark:bg-[#121E17] border-t border-[#075B2A]/20 dark:border-white/5 transition-colors duration-300">
      
      {/* Top Value Badges Bar */}
      <div className="border-b border-[#075B2A]/20 dark:border-white/5 py-6 sm:py-8 bg-[#B2D99D] dark:bg-[#16241C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#075B2A]/15 dark:bg-emerald-950/60 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] shrink-0">
                <Award className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white truncate">{t('footFeature1Title')}</h4>
                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 truncate">{t('footFeature1Desc')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#075B2A]/15 dark:bg-emerald-950/60 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] shrink-0">
                <Truck className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white truncate">{t('footFeature2Title')}</h4>
                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 truncate">{t('footFeature2Desc')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#075B2A]/15 dark:bg-emerald-950/60 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] shrink-0">
                <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white truncate">{t('footFeature3Title')}</h4>
                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 truncate">{t('footFeature3Desc')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#075B2A]/15 dark:bg-emerald-950/60 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] shrink-0">
                <Headphones className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white truncate">{t('footFeature4Title')}</h4>
                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 truncate">{t('footFeature4Desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="large" />
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed max-w-sm">
              {t('footerDesc')}
            </p>
            <div className="pt-2">
              <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">
                {t('supportedPaymentMethods')}
              </p>
              <div className="flex flex-wrap gap-2 items-center">
                <span className="px-3 py-1 bg-[#E2F3D7] dark:bg-white/5 border border-[#075B2A]/25 dark:border-white/10 rounded-lg text-xs font-bold text-[#075B2A] dark:text-emerald-400">
                  {lang === 'en' ? 'Cash on Delivery' : (lang === 'ru' ? 'Наличные при получении' : 'Naqd to\'lov')}
                </span>
                <span className="px-3 py-1 bg-[#E2F3D7] dark:bg-white/5 border border-[#075B2A]/25 dark:border-white/10 rounded-lg text-xs font-bold text-[#1B4229] dark:text-gray-300">
                  {lang === 'en' ? 'Pay at End of Month (100,000 UZS+)' : (lang === 'ru' ? 'Оплата в конце месяца (от 100 000 UZS)' : 'Oy oxirida to\'lash (100 000 UZS+)')}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              {t('quickLinks')}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/products" className="text-gray-600 dark:text-gray-400 hover:text-[#075B2A] dark:hover:text-[#35A853] transition-colors">
                  {t('products')}
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-600 dark:text-gray-400 hover:text-[#075B2A] dark:hover:text-[#35A853] transition-colors">
                  {t('categories')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-[#075B2A] dark:hover:text-[#35A853] transition-colors">
                  {t('aboutUs')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 dark:text-gray-400 hover:text-[#075B2A] dark:hover:text-[#35A853] transition-colors">
                  {t('contact')}
                </Link>
              </li>
              <li>
                <Link to="/track" className="text-gray-600 dark:text-gray-400 hover:text-[#075B2A] dark:hover:text-[#35A853] transition-colors font-medium">
                  {t('trackOrder')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              {t('categories')}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/products?category=fruits" className="text-gray-600 dark:text-gray-400 hover:text-[#075B2A] dark:hover:text-[#35A853] transition-colors">
                  🍎 {lang === 'en' ? 'Fruits' : (lang === 'ru' ? 'Фрукты' : 'Mevalar')}
                </Link>
              </li>
              <li>
                <Link to="/products?category=vegetables" className="text-gray-600 dark:text-gray-400 hover:text-[#075B2A] dark:hover:text-[#35A853] transition-colors">
                  🥦 {lang === 'en' ? 'Vegetables' : (lang === 'ru' ? 'Овощи' : 'Sabzavotlar')}
                </Link>
              </li>
              <li>
                <Link to="/products?filter=organic" className="text-gray-600 dark:text-gray-400 hover:text-[#075B2A] dark:hover:text-[#35A853] transition-colors">
                  🌿 {lang === 'en' ? 'Organic Products' : (lang === 'ru' ? 'Органические продукты' : 'Organik mahsulotlar')}
                </Link>
              </li>
              <li>
                <Link to="/products?filter=seasonal" className="text-gray-600 dark:text-gray-400 hover:text-[#075B2A] dark:hover:text-[#35A853] transition-colors">
                  🍅 {lang === 'en' ? 'Seasonal Harvest' : (lang === 'ru' ? 'Сезонные продукты' : 'Mavsumiy hosil')}
                </Link>
              </li>
              <li>
                <Link to="/products?category=greens" className="text-gray-600 dark:text-gray-400 hover:text-[#075B2A] dark:hover:text-[#35A853] transition-colors">
                  🥬 {lang === 'en' ? 'Fresh Greens' : (lang === 'ru' ? 'Свежая зелень' : 'Yangi ko\'katlar')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              {t('contact')}
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5 text-gray-600 dark:text-gray-400">
                <MapPin className="w-4 h-4 text-[#075B2A] dark:text-[#35A853] shrink-0 mt-0.5" />
                <span>{lang === 'en' ? 'Tashkent, Yunusabad district, Amir Temur avenue 120' : (lang === 'ru' ? 'Ташкент, Юнусабадский район, пр-т Амира Темура 120' : 'Toshkent sh., Yunusobod tumani, Amir Temur shox ko\'chasi, 120')}</span>
              </li>
              <li className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
                <Phone className="w-4 h-4 text-[#075B2A] dark:text-[#35A853] shrink-0" />
                <a href="tel:+998712004545" className="hover:text-[#075B2A] dark:hover:text-[#35A853] font-medium">
                  +998 (71) 200-45-45
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
                <Mail className="w-4 h-4 text-[#075B2A] dark:text-[#35A853] shrink-0" />
                <a href="mailto:info@olmosfruit.uz" className="hover:text-[#075B2A] dark:hover:text-[#35A853]">
                  info@olmosfruit.uz
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4 text-[#075B2A] dark:text-[#35A853] shrink-0" />
                <span>{t('workingHours')}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#075B2A]/15 dark:border-white/5 mt-10 sm:mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#356144] dark:text-gray-400">
          <p>© {new Date().getFullYear()} OLMOS FRUIT & VEG. {t('allRightsReserved')}</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-[#075B2A] dark:hover:text-[#35A853]">{t('privacyPolicy')}</Link>
            <Link to="/about" className="hover:text-[#075B2A] dark:hover:text-[#35A853]">{t('termsOfService')}</Link>
            <Link to="/admin" className="font-semibold text-[#075B2A] dark:text-[#35A853] hover:underline">
              {t('adminPanel')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
