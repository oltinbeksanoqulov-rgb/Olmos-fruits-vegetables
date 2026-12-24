import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Check, ShieldCheck, Banknote, CalendarClock, ArrowRight, ArrowLeft, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import {
  formatUZS,
  formatUzPhoneInput,
  handleNumericKeyDown,
  isValidUzPhone,
  getPaymentMethodLabel
} from '../utils/formatters';

const PAY_LATER_MIN_AMOUNT = 100000;

export default function CheckoutPage() {
  const { items, subtotal, deliveryFee, discountAmount, total, clearCart } = useCart();
  const { createOrder } = useStore();
  const { currentUser } = useAuth();
  const { t, lang } = useLanguage();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Step state (1: Details, 2: Payment, 3: Confirmation)
  const [step, setStep] = useState(1);

  // Form State
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(() => formatUzPhoneInput(currentUser?.phone || ''));
  const [address, setAddress] = useState(currentUser?.address || '');
  const [district, setDistrict] = useState('Yunusobod');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash'); // 'cash', 'end_of_month'
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canPayEndOfMonth = total >= PAY_LATER_MIN_AMOUNT;
  const remainingForPayLater = Math.max(0, PAY_LATER_MIN_AMOUNT - total);

  // Automatically revert to cash if total drops below 100,000 UZS
  useEffect(() => {
    if (paymentMethod === 'end_of_month' && !canPayEndOfMonth) {
      setPaymentMethod('cash');
    }
  }, [paymentMethod, canPayEndOfMonth]);

  // If cart is empty, redirect
  if (items.length === 0) {
    return (
      <div className="py-16 text-center min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-xl font-bold">{t('emptyCartTitle')}</h2>
        <p className="text-xs text-gray-500">{t('emptyCartDesc')}</p>
        <Link to="/products" className="px-6 py-2.5 bg-[#075B2A] text-white rounded-xl text-xs font-bold">
          {t('startShopping')}
        </Link>
      </div>
    );
  }

  const handlePhoneChange = (e) => {
    setPhone(formatUzPhoneInput(e.target.value));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      const err = lang === 'en' ? 'Please enter your full name' : (lang === 'ru' ? 'Пожалуйста, введите ваше имя' : 'Iltimos, ismingizni kiriting');
      addToast(err, 'error');
      return;
    }
    if (!isValidUzPhone(phone)) {
      addToast(t('phoneValidationError'), 'error');
      return;
    }
    if (!address.trim()) {
      const err = lang === 'en' ? 'Please enter your delivery address' : (lang === 'ru' ? 'Пожалуйста, укажите адрес доставки' : 'Iltimos, yetkazib berish manzilini kiriting');
      addToast(err, 'error');
      return;
    }
    setStep(2);
  };

  const handleSelectEndOfMonth = () => {
    if (!canPayEndOfMonth) {
      addToast(t('payEndOfMonthError'), 'error');
      return;
    }
    setPaymentMethod('end_of_month');
  };

  const handlePlaceOrder = async () => {
    if (paymentMethod === 'end_of_month' && !canPayEndOfMonth) {
      addToast(t('payEndOfMonthError'), 'error');
      setPaymentMethod('cash');
      setStep(2);
      return;
    }
    setIsSubmitting(true);
    try {
      const orderPayload = {
        customer: {
          name: fullName.trim(),
          phone: phone.trim(),
          district,
          address: `${district}, ${address.trim()}`,
          notes: notes.trim(),
          userId: currentUser?.id || 'guest'
        },
        items: items.map(i => ({
          id: i.id,
          name: i.name,
          price: i.price,
          unit: i.unit,
          quantity: i.quantity,
          image: i.image
        })),
        subtotal,
        deliveryFee,
        discount: discountAmount,
        total,
        paymentMethod
      };

      const newOrder = createOrder(orderPayload);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Safe fallback
      }

      clearCart();
      const successOrderMsg = lang === 'en'
        ? `Order placed successfully! ID: ${newOrder.id}`
        : (lang === 'ru' ? `Заказ успешно оформлен! ID: ${newOrder.id}` : `Buyurtmangiz qabul qilindi! ID: ${newOrder.id}`);
      addToast(successOrderMsg, 'success');
      navigate(`/order/${newOrder.id}`);
    } catch (err) {
      console.error(err);
      const failMsg = lang === 'en' ? 'Error submitting order' : (lang === 'ru' ? 'Ошибка при оформлении заказа' : 'Buyurtma yuborishda xatolik yuz berdi');
      addToast(failMsg, 'error');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-6 sm:py-12 min-h-screen">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
            {t('checkoutTitle')}
          </h1>
          
          {/* 3-Step Progress Bar matching mockup */}
          <div className="flex items-center justify-center gap-3 sm:gap-8 mt-4 sm:mt-6">
            
            {/* Step 1 */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step >= 1 ? 'bg-[#075B2A] text-white shadow-md' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > 1 ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : '1'}
              </div>
              <span className={`text-[11px] sm:text-sm font-bold ${
                step === 1 ? 'text-[#075B2A] dark:text-[#35A853]' : 'text-gray-400'
              }`}>
                {t('stepDetails')}
              </span>
            </div>

            <div className={`h-0.5 w-6 sm:w-16 ${step >= 2 ? 'bg-[#075B2A]' : 'bg-gray-200'}`} />

            {/* Step 2 */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step >= 2 ? 'bg-[#075B2A] text-white shadow-md' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > 2 ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : '2'}
              </div>
              <span className={`text-[11px] sm:text-sm font-bold ${
                step === 2 ? 'text-[#075B2A] dark:text-[#35A853]' : 'text-gray-400'
              }`}>
                {t('stepPayment')}
              </span>
            </div>

            <div className={`h-0.5 w-6 sm:w-16 ${step >= 3 ? 'bg-[#075B2A]' : 'bg-gray-200'}`} />

            {/* Step 3 */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step === 3 ? 'bg-[#075B2A] text-white shadow-md' : 'bg-gray-200 text-gray-500'
              }`}>
                3
              </div>
              <span className={`text-[11px] sm:text-sm font-bold ${
                step === 3 ? 'text-[#075B2A] dark:text-[#35A853]' : 'text-gray-400'
              }`}>
                {t('stepConfirmation')}
              </span>
            </div>

          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          
          {/* Left: Input Form or Step View */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-soft">
              
              {step === 1 && (
                <form onSubmit={handleNextStep} className="space-y-4">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/5 pb-3">
                    {t('deliveryInfoTitle')}
                  </h3>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      {t('fullName')} *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={lang === 'en' ? 'Full name' : (lang === 'ru' ? 'Имя и фамилия' : 'To\'liq ismingiz')}
                      className="w-full px-4 py-2.5 rounded-xl sm:rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-xs sm:text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      {t('phoneNumber')} *
                    </label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      maxLength={17}
                      required
                      value={phone}
                      onChange={handlePhoneChange}
                      onKeyDown={handleNumericKeyDown}
                      placeholder="+998 90 123 45 67"
                      className="w-full px-4 py-2.5 rounded-xl sm:rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-xs sm:text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                        {t('cityDistrict')}
                      </label>
                      <select
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl sm:rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-xs sm:text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                      >
                        <option value="Yunusobod">{lang === 'en' ? 'Tashkent, Yunusabad' : (lang === 'ru' ? 'Ташкент, Юнусабад' : 'Toshkent, Yunusobod')}</option>
                        <option value="Mirzo Ulug'bek">{lang === 'en' ? 'Tashkent, Mirzo Ulugbek' : (lang === 'ru' ? 'Ташкент, Мирзо-Улугбек' : 'Toshkent, Mirzo Ulug\'bek')}</option>
                        <option value="Chilonzor">{lang === 'en' ? 'Tashkent, Chilanzar' : (lang === 'ru' ? 'Ташкент, Чиланзар' : 'Toshkent, Chilonzor')}</option>
                        <option value="Shayxontohur">{lang === 'en' ? 'Tashkent, Shaykhontohur' : (lang === 'ru' ? 'Ташкент, Шайхантахур' : 'Toshkent, Shayxontohur')}</option>
                        <option value="Yakkasaroy">{lang === 'en' ? 'Tashkent, Yakkasaray' : (lang === 'ru' ? 'Ташкент, Яккасарай' : 'Toshkent, Yakkasaroy')}</option>
                        <option value="Mirobod">{lang === 'en' ? 'Tashkent, Mirabad' : (lang === 'ru' ? 'Ташкент, Мирабад' : 'Toshkent, Mirobod')}</option>
                        <option value="Olmazor">{lang === 'en' ? 'Tashkent, Almazar' : (lang === 'ru' ? 'Ташкент, Алмазар' : 'Toshkent, Olmazor')}</option>
                        <option value="Uchtepa">{lang === 'en' ? 'Tashkent, Uchtepa' : (lang === 'ru' ? 'Ташкент, Учтепа' : 'Toshkent, Uchtepa')}</option>
                        <option value="Sergeli">{lang === 'en' ? 'Tashkent, Sergeli' : (lang === 'ru' ? 'Ташкент, Сергели' : 'Toshkent, Sergeli')}</option>
                        <option value="Yashnobod">{lang === 'en' ? 'Tashkent, Yashnabad' : (lang === 'ru' ? 'Ташкент, Яшнабад' : 'Toshkent, Yashnobod')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                        {t('deliveryTime')}
                      </label>
                      <select className="w-full px-4 py-2.5 rounded-xl sm:rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-xs sm:text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]">
                        <option>{t('timeOption1')}</option>
                        <option>{t('timeOption2')}</option>
                        <option>{t('timeOption3')}</option>
                        <option>{t('timeOption4')}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      {t('deliveryAddress')} *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t('addressPlaceholder')}
                      className="w-full px-4 py-2.5 rounded-xl sm:rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-xs sm:text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      {t('additionalNotes')}
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t('notesPlaceholder')}
                      className="w-full px-4 py-2.5 rounded-xl sm:rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-xs sm:text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                    />
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 bg-[#075B2A] hover:bg-[#0A7A38] text-white font-bold rounded-xl sm:rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md"
                    >
                      <span>{t('proceedToPayment')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/5 pb-3">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                      {t('selectPaymentTitle')}
                    </h3>
                    <button
                      onClick={() => setStep(1)}
                      className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 font-semibold"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{t('changeAddress')}</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {/* Cash on Delivery */}
                    <label
                      onClick={() => setPaymentMethod('cash')}
                      className={`flex items-center justify-between p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border cursor-pointer transition-all ${
                        paymentMethod === 'cash'
                          ? 'border-[#075B2A] bg-emerald-50/50 dark:bg-emerald-950/20 ring-1 ring-[#075B2A]'
                          : 'border-gray-200 dark:border-[#273E30] hover:bg-gray-50 dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] shrink-0">
                          <Banknote className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white">
                            {t('cashOnDelivery')}
                          </p>
                          <p className="text-[11px] sm:text-xs text-gray-500">
                            {t('cashDesc')}
                          </p>
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'cash'}
                        onChange={() => setPaymentMethod('cash')}
                        className="text-[#075B2A] focus:ring-[#075B2A] shrink-0"
                      />
                    </label>

                    {/* Pay at End of Month (Minimum 100,000 UZS) */}
                    <label
                      onClick={handleSelectEndOfMonth}
                      className={`flex flex-col gap-2.5 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border transition-all ${
                        !canPayEndOfMonth
                          ? 'border-gray-200 dark:border-[#273E30] bg-gray-50/70 dark:bg-white/[0.02] opacity-75 cursor-not-allowed'
                          : paymentMethod === 'end_of_month'
                          ? 'border-[#075B2A] bg-emerald-50/50 dark:bg-emerald-950/20 ring-1 ring-[#075B2A] cursor-pointer'
                          : 'border-gray-200 dark:border-[#273E30] hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            canPayEndOfMonth
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-[#075B2A] dark:text-[#35A853]'
                              : 'bg-gray-200 dark:bg-white/10 text-gray-500 dark:text-gray-400'
                          }`}>
                            <CalendarClock className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white">
                                {t('payEndOfMonth')}
                              </p>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                canPayEndOfMonth
                                  ? 'bg-emerald-100 text-[#075B2A] dark:bg-emerald-950 dark:text-[#35A853]'
                                  : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400'
                              }`}>
                                100 000 UZS+
                              </span>
                            </div>
                            <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5">
                              {t('payEndOfMonthDesc')}
                            </p>
                          </div>
                        </div>
                        <input
                          type="radio"
                          name="paymentMethod"
                          disabled={!canPayEndOfMonth}
                          checked={paymentMethod === 'end_of_month'}
                          onChange={handleSelectEndOfMonth}
                          className="text-[#075B2A] focus:ring-[#075B2A] disabled:cursor-not-allowed shrink-0"
                        />
                      </div>

                      {!canPayEndOfMonth && (
                        <div className="flex items-start gap-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/50 px-3 py-2 text-[11px] sm:text-xs text-amber-800 dark:text-amber-300">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>
                            {t('payEndOfMonthMin')} — {lang === 'en'
                              ? `add ${formatUZS(remainingForPayLater)} more to enable.`
                              : lang === 'ru'
                              ? `добавьте ещё ${formatUZS(remainingForPayLater)}, чтобы выбрать.`
                              : `yana ${formatUZS(remainingForPayLater)} qo'shing.`}
                          </span>
                        </div>
                      )}
                    </label>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <button
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl border border-gray-200 dark:border-[#273E30] text-xs font-bold text-gray-700 dark:text-gray-300"
                    >
                      {t('back')}
                    </button>
                    <button
                      onClick={() => {
                        if (paymentMethod === 'end_of_month' && !canPayEndOfMonth) {
                          addToast(t('payEndOfMonthError'), 'error');
                          setPaymentMethod('cash');
                          return;
                        }
                        setStep(3);
                      }}
                      className="px-6 py-2.5 sm:px-8 sm:py-3.5 bg-[#075B2A] hover:bg-[#0A7A38] text-white font-bold rounded-xl sm:rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-md"
                    >
                      <span>{t('proceedToConfirmation')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/5 pb-3">
                    {t('confirmOrderTitle')}
                  </h3>

                  <div className="p-4 rounded-xl sm:rounded-2xl bg-gray-50 dark:bg-[#101A14] space-y-2 text-xs sm:text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">{t('recipient')}:</span>
                      <span className="font-bold text-gray-900 dark:text-white">{fullName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">{t('phoneLabel')}:</span>
                      <span className="font-bold text-gray-900 dark:text-white">{phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">{t('addressLabel')}:</span>
                      <span className="font-bold text-gray-900 dark:text-white text-right max-w-xs">{district}, {address}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">{t('paymentMethod')}:</span>
                      <span className="font-bold text-[#075B2A] dark:text-[#35A853]">
                        {getPaymentMethodLabel(paymentMethod, lang)}
                      </span>
                    </div>
                    {notes && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">{t('notesLabel')}:</span>
                        <span className="text-gray-700 dark:text-gray-300 italic">{notes}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 shrink-0 text-[#35A853]" />
                    <span>{t('guaranteeNotice')}</span>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <button
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl border border-gray-200 dark:border-[#273E30] text-xs font-bold text-gray-700 dark:text-gray-300"
                    >
                      {t('back')}
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      disabled={isSubmitting}
                      className="px-6 py-2.5 sm:px-8 sm:py-3.5 bg-[#075B2A] hover:bg-[#0A7A38] text-white font-black rounded-xl sm:rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-[#075B2A]/30 active:scale-95 transition-all"
                    >
                      {isSubmitting ? (
                        <span>{t('submitting')}</span>
                      ) : (
                        <>
                          <span>{t('placeOrder')}</span>
                          <Check className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Right: Order Summary Sidebar */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-soft space-y-4">
              <h3 className="text-base font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/5 pb-3">
                {t('orderSummary')} ({items.length})
              </h3>

              {/* Items Breakdown matching mockup */}
              <div className="max-h-72 overflow-y-auto space-y-3 pr-1 divide-y divide-gray-100 dark:divide-white/5">
                {items.map((item) => (
                  <div key={item.id} className="pt-2 first:pt-0 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 rounded-xl object-cover bg-gray-50 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-gray-800 dark:text-gray-200 truncate">
                          {lang === 'en' && item.nameEn ? item.nameEn : item.name}
                        </p>
                        <p className="text-gray-400">
                          {item.quantity} {item.unit} × {formatUZS(item.price)}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white shrink-0">
                      {formatUZS(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-gray-100 dark:border-white/5 pt-3 space-y-2 text-xs">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>{t('itemsTotal')}:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{formatUZS(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                    <span>{t('discount')}:</span>
                    <span>-{formatUZS(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>{t('deliveryFee')}:</span>
                  <span>{deliveryFee === 0 ? <strong className="text-emerald-600">{t('freeDelivery')}</strong> : formatUZS(deliveryFee)}</span>
                </div>
                <div className="border-t border-gray-200 dark:border-[#273E30] pt-2 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{t('totalAmount')}:</span>
                  <span className="text-xl font-black text-[#075B2A] dark:text-[#35A853]">{formatUZS(total)}</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
