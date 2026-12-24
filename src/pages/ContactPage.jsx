import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { formatUzPhoneInput, handleNumericKeyDown, isValidUzPhone } from '../utils/formatters';

export default function ContactPage() {
  const { t, lang } = useLanguage();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    phone: '+998 ',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.message) {
      const err = lang === 'en' ? 'Please fill in all fields' : (lang === 'ru' ? 'Пожалуйста, заполните все поля' : 'Iltimos hamma maydonlarni to\'ldiring');
      addToast(err, 'error');
      return;
    }
    if (!isValidUzPhone(form.phone)) {
      addToast(t('phoneValidationError'), 'error');
      return;
    }
    setIsSent(true);
    const successMsg = lang === 'en'
      ? 'Your message has been sent successfully! Our operator will contact you shortly.'
      : (lang === 'ru' ? 'Ваше сообщение успешно отправлено! Наш оператор скоро свяжется с вами.' : 'Xabaringiz muvaffaqiyatli yuborildi! Tez orada operatorimiz bog\'lanadi.');
    addToast(successMsg, 'success');
  };

  return (
    <div className="py-8 sm:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#35A853] uppercase tracking-wider">
            {t('contactAlwaysHere')}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
            {t('contact')}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            {t('contactSub')}
          </p>
        </div>

        {/* 2 Columns: Contact Information & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#C6E6B7] to-[#DCF0CF] dark:bg-none dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] shadow-soft flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 dark:text-white">{t('contactStoreTitle')}</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1">
                  {t('contactStoreAddress')}
                </p>
                <p className="text-xs text-gray-400 mt-1">{t('contactStoreLandmark')}</p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#C6E6B7] to-[#DCF0CF] dark:bg-none dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] shadow-soft flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 dark:text-white">{t('contactPhonesTitle')}</h3>
                <p className="text-sm font-bold text-[#075B2A] dark:text-[#35A853] mt-1">
                  +998 (71) 200-45-45
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{t('contactSupport24')}</p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#C6E6B7] to-[#DCF0CF] dark:bg-none dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] shadow-soft flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 dark:text-white">{t('contactHoursTitle')}</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1">
                  {t('contactHoursDesc')}
                </p>
                <p className="text-xs text-[#35A853] font-semibold mt-1">{t('contactHoursBadge')}</p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#C6E6B7] to-[#DCF0CF] dark:bg-none dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] shadow-soft flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 dark:text-white">{t('contactEmailTitle')}</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1">
                  info@olmosfruit.uz • Telegram: @olmosfruit_admin
                </p>
              </div>
            </div>

          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-3xl p-6 sm:p-10 shadow-soft">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {t('contactFormTitle')}
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                {t('contactFormSub')}
              </p>

              {isSent ? (
                <div className="p-8 text-center bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-500/30 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#35A853] mx-auto" />
                  <h4 className="text-lg font-bold text-emerald-900 dark:text-emerald-200">
                    {t('contactFormSuccessTitle')}
                  </h4>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400">
                    {t('contactFormSuccessDesc')}
                  </p>
                  <button
                    onClick={() => {
                      setIsSent(false);
                      setForm({ name: '', phone: '+998 ', message: '' });
                    }}
                    className="text-xs font-bold text-[#075B2A] dark:text-[#35A853] underline pt-2"
                  >
                    {t('contactFormNewMsg')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      {t('contactFormNameLabel')}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={t('contactFormNamePlaceholder')}
                      className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      {t('contactFormPhoneLabel')}
                    </label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      maxLength={17}
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: formatUzPhoneInput(e.target.value) })}
                      onKeyDown={handleNumericKeyDown}
                      placeholder="+998 90 123 45 67"
                      className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      {t('contactFormMsgLabel')}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={t('contactFormMsgPlaceholder')}
                      className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#075B2A] hover:bg-[#0A7A38] text-white font-bold rounded-2xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#075B2A]/20 transition-all active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t('contactFormSendBtn')}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
