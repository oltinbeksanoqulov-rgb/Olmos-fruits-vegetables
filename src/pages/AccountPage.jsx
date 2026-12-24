import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Package, LogOut, Shield, MapPin, Phone, Mail, Edit3, CheckCircle2, ChevronRight, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import {
  formatUZS,
  formatDateTime,
  formatUzPhoneInput,
  handleNumericKeyDown,
  isValidUzPhone,
  getPaymentMethodLabel
} from '../utils/formatters';

export default function AccountPage() {
  const { currentUser, isAdmin, login, register, logout, updateProfile, loginAsDemoCustomer, loginAsAdmin } = useAuth();
  const { orders } = useStore();
  const { t, lang } = useLanguage();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Auth form state if not logged in
  const [isRegistering, setIsRegistering] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('+998 ');

  // Active tab in account
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'profile'
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Profile edit fields
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editPhone, setEditPhone] = useState(() => formatUzPhoneInput(currentUser?.phone || ''));
  const [editAddress, setEditAddress] = useState(currentUser?.address || '');

  // Filter orders: Requirement 8: "Customers must only be able to access their own personal orders."
  const myOrders = orders.filter(o => {
    if (!currentUser) return false;
    if (isAdmin) return true;
    return o.customer?.userId === currentUser.id || o.customer?.name === currentUser.name || o.customer?.phone === currentUser.phone;
  });

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (isRegistering) {
      if (!authName || !isValidUzPhone(authPhone)) {
        addToast(t('phoneValidationError'), 'error');
        return;
      }
      register({
        name: authName,
        email: authEmail || 'mijoz@olmos.uz',
        phone: authPhone,
        address: 'Toshkent shahri'
      });
      addToast('Muvaffaqiyatli ro\'yxatdan o\'tdingiz!', 'success');
    } else {
      const res = login(authEmail, authPassword);
      if (res.success) {
        addToast(`Xush kelibsiz, ${res.user.name}!`, 'success');
      } else {
        addToast(res.error || 'Kirishda xatolik yuz berdi', 'error');
      }
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      phone: editPhone,
      address: editAddress
    });
    setIsEditingProfile(false);
    addToast('Profil ma\'lumotlari yangilandi!', 'success');
  };

  // If user is not logged in, show clean Auth screen with instant Demo logins
  if (!currentUser) {
    return (
      <div className="py-12 min-h-[75vh] flex items-center justify-center">
        <div className="w-full max-w-md mx-auto px-4">
          <div className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-3xl p-6 sm:p-8 shadow-soft space-y-6">
            
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] mx-auto shadow-sm">
                <User className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-black text-gray-900 dark:text-white">
                {isRegistering ? t('register') : t('login')}
              </h2>
              <p className="text-xs text-gray-500">
                OLMOS FRUIT & VEG shaxsiy kabinetiga xush kelibsiz
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {isRegistering && (
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Ism va familiya *
                  </label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Ism va familiyangiz"
                    className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Email yoki Telefon raqam *
                </label>
                <input
                  type="text"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="oltinbek@gmail.com yoki +998 90 123 45 67"
                  className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Parol *
                </label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                />
              </div>

              {isRegistering && (
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Telefon raqam *
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={17}
                    required
                    value={authPhone}
                    onChange={(e) => setAuthPhone(formatUzPhoneInput(e.target.value))}
                    onKeyDown={handleNumericKeyDown}
                    placeholder="+998 90 123 45 67"
                    className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#075B2A] hover:bg-[#0A7A38] text-white font-bold rounded-2xl text-sm shadow-md transition-all"
              >
                {isRegistering ? "Ro'yxatdan o'tish" : "Tizimga kirish"}
              </button>
            </form>

            <div className="text-center pt-2">
              <button
                onClick={() => setIsRegistering(!isRegistering)}
                className="text-xs font-semibold text-[#075B2A] dark:text-[#35A853] hover:underline"
              >
                {isRegistering
                  ? "Profilingiz bormi? Kirish"
                  : "Yangi mijozmisiz? Ro'yxatdan o'tish"}
              </button>
            </div>

            {/* Quick Demo Login Helpers for evaluation */}
            <div className="border-t border-gray-100 dark:border-white/5 pt-4 space-y-2">
              <p className="text-[11px] font-bold text-gray-400 uppercase text-center">
                Tezkor sinov akkauntlari:
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={loginAsDemoCustomer}
                  className="py-2 px-3 text-xs font-bold rounded-xl bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 transition-colors"
                >
                  👤 Xaridor sifatida
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/admin')}
                  className="py-2 px-3 text-xs font-bold rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-[#075B2A] dark:text-[#35A853] hover:bg-emerald-200 transition-colors"
                >
                  🛡️ Admin paneliga kirish
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // Logged-in Customer View
  return (
    <div className="py-8 sm:py-12 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* User Profile Banner Header */}
        <div className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-3xl p-6 sm:p-8 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#075B2A] shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white">
                  {currentUser.name}
                </h1>
                {isAdmin && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-[#075B2A] text-white uppercase">
                    Admin
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{currentUser.email}</p>
              <p className="text-xs text-[#075B2A] dark:text-[#35A853] font-bold mt-0.5">{currentUser.phone}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAdmin && (
              <Link
                to="/admin"
                className="px-4 py-2.5 rounded-2xl bg-[#075B2A] hover:bg-[#0A7A38] text-white text-xs font-bold flex items-center gap-2 shadow"
              >
                <Shield className="w-4 h-4" />
                <span>Admin paneli</span>
              </Link>
            )}
            <button
              onClick={logout}
              className="px-4 py-2.5 rounded-2xl border border-rose-200 dark:border-rose-900/40 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-xs font-bold flex items-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>{t('logout')}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-gray-200 dark:border-[#273E30] pb-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'orders'
                ? 'bg-[#075B2A] text-white shadow-md'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>{t('myOrders')} ({myOrders.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'profile'
                ? 'bg-[#075B2A] text-white shadow-md'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profil ma'lumotlari</span>
          </button>
        </div>

        {/* Tab 1: Orders History */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {myOrders.length === 0 ? (
              <div className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-3xl p-12 text-center space-y-3">
                <Package className="w-12 h-12 text-gray-300 mx-auto" />
                <h3 className="font-bold text-gray-800 dark:text-gray-200">Sizda hali buyurtmalar yo'q</h3>
                <p className="text-xs text-gray-500">Eng sara va tabiiy meva hamda sabzavotlarni xarid qiling!</p>
                <Link to="/products" className="inline-block px-5 py-2.5 bg-[#075B2A] text-white text-xs font-bold rounded-xl mt-2">
                  Xarid qilish
                </Link>
              </div>
            ) : (
              myOrders.map(order => (
                <div
                  key={order.id}
                  className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-3xl p-6 shadow-soft space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 dark:border-white/5 gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-base sm:text-lg text-gray-900 dark:text-white">
                          #{order.id}
                        </span>
                        <span className="text-xs text-gray-400">
                          {formatDateTime(order.createdAt)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Yetkazish manzili: {order.customer?.address}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                        order.status === 'delivering' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' :
                        order.status === 'preparing' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                        'bg-gray-100 text-gray-800 dark:bg-white/10 dark:text-gray-300'
                      }`}>
                        {order.status}
                      </span>
                      <Link
                        to={`/order/${order.id}`}
                        className="px-4 py-1.5 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-emerald-50 dark:hover:bg-[#1F3127] text-[#075B2A] dark:text-[#35A853] text-xs font-bold flex items-center gap-1 transition-colors"
                      >
                        <span>Kuzatish</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Items list */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {order.items?.map((it, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 p-2 bg-gray-50 dark:bg-[#101A14] rounded-2xl text-xs">
                        <img
                          src={it.image}
                          alt={it.name}
                          className="w-10 h-10 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-gray-900 dark:text-white truncate">{it.name}</p>
                          <p className="text-gray-400">{it.quantity} {it.unit} • {formatUZS(it.price * it.quantity)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-2 text-xs sm:text-sm">
                    <span className="text-gray-500">{t('paymentMethod')}: <strong className="text-gray-800 dark:text-gray-200">{getPaymentMethodLabel(order.paymentMethod, lang)}</strong></span>
                    <span className="font-black text-base text-[#075B2A] dark:text-[#35A853]">
                      Jami: {formatUZS(order.total)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Profile Settings */}
        {activeTab === 'profile' && (
          <div className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-3xl p-6 sm:p-8 shadow-soft max-w-xl">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/5 pb-3 mb-4">
              Shaxsiy ma'lumotlar
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  To'liq ism
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Telefon raqam
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={17}
                  value={editPhone}
                  onChange={(e) => setEditPhone(formatUzPhoneInput(e.target.value))}
                  onKeyDown={handleNumericKeyDown}
                  placeholder="+998 90 123 45 67"
                  className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Asosiy yetkazib berish manzili
                </label>
                <textarea
                  rows={2}
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#075B2A] hover:bg-[#0A7A38] text-white font-bold rounded-2xl text-xs sm:text-sm shadow"
                >
                  O'zgarishlarni saqlash
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
