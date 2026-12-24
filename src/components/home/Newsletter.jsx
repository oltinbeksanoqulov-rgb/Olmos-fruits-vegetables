import React, { useState } from 'react';
import { Mail, Check, Sparkles } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { addToast } = useToast();
  const { t, lang } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      const err = lang === 'en' ? 'Please enter a valid email address' : (lang === 'ru' ? 'Пожалуйста, введите корректный email' : 'Iltimos to\'g\'ri email manzil kiriting');
      addToast(err, 'error');
      return;
    }
    setSubscribed(true);
    const msg = lang === 'en' ? 'Congratulations! You joined Olmos Exclusive Club!' : (lang === 'ru' ? 'Поздравляем! Вы подписались на эксклюзивный клуб Olmos!' : 'Tabriklaymiz! Siz OLMOS maxsus chegirmalar klubiga a\'zo bo\'ldingiz!');
    addToast(msg, 'success');
  };

  return (
    <section className="py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl sm:rounded-3xl lg:rounded-[36px] bg-[#075B2A] text-white p-6 sm:p-12 overflow-hidden shadow-xl text-center space-y-5 sm:space-y-6">
          
          {/* Subtle background circles */}
          <div className="absolute -top-12 -left-12 w-60 h-60 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-60 h-60 bg-[#35A853]/30 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-xl mx-auto space-y-2 sm:space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs font-bold text-emerald-300 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('newsletterBadge')}</span>
            </div>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-black">
              {t('newsletterTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-md mx-auto">
              {t('newsletterDesc')}
            </p>
          </div>

          {/* Form */}
          <div className="relative z-10 max-w-md mx-auto">
            {subscribed ? (
              <div className="flex items-center justify-center gap-2 p-3.5 bg-white/15 backdrop-blur-sm rounded-2xl text-emerald-200 font-bold text-xs sm:text-sm">
                <Check className="w-5 h-5 text-emerald-300" />
                <span>{t('newsletterSuccess')}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('emailPlaceholder')}
                    className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white text-gray-900 rounded-xl sm:rounded-2xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 placeholder-gray-400 font-medium"
                    required
                  />
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 sm:py-3 bg-[#35A853] hover:bg-emerald-400 text-gray-950 font-black text-xs sm:text-sm rounded-xl sm:rounded-2xl transition-all shadow-md active:scale-95 shrink-0"
                >
                  {t('subscribe')}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
