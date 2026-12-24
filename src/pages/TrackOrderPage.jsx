import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Search, Package, CheckCircle2, Clock, Truck, Home, ArrowLeft, Phone, MapPin, AlertCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { formatUZS, formatDateTime } from '../utils/formatters';

export default function TrackOrderPage() {
  const { id } = useParams();
  const { orders, getOrderById } = useStore();
  const { t, lang } = useLanguage();

  const [searchId, setSearchId] = useState(id || 'ORD-1001');
  const [activeOrder, setActiveOrder] = useState(() => {
    return getOrderById(id) || getOrderById('ORD-1001') || orders[0] || null;
  });

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchId.trim()) return;
    const found = getOrderById(searchId.trim());
    setActiveOrder(found || null);
  };

  // Status mapping for the 4-stage stepper shown in mockup
  const stages = [
    { key: 'pending', label: t('stagePending'), desc: t('stagePendingDesc') },
    { key: 'preparing', label: t('stagePreparing'), desc: t('stagePreparingDesc') },
    { key: 'delivering', label: t('stageDelivering'), desc: t('stageDeliveringDesc') },
    { key: 'delivered', label: t('stageDelivered'), desc: t('stageDeliveredDesc') }
  ];

  // Helper to determine active stage level
  const getStageLevel = (status) => {
    switch (status) {
      case 'pending': return 1;
      case 'confirmed': return 1;
      case 'preparing': return 2;
      case 'delivering': return 3;
      case 'delivered': return 4;
      case 'cancelled': return -1;
      default: return 1;
    }
  };

  const currentLevel = activeOrder ? getStageLevel(activeOrder.status) : 0;

  const getStatusBadge = (status) => {
    switch (status) {
      case 'delivered':
        return lang === 'en' ? 'Delivered' : (lang === 'ru' ? 'Доставлен' : 'Yetkazildi');
      case 'delivering':
        return lang === 'en' ? 'Out for Delivery' : (lang === 'ru' ? 'В пути' : 'Yetkazilmoqda');
      case 'preparing':
        return lang === 'en' ? 'Preparing' : (lang === 'ru' ? 'Комплектуется' : 'Tayyorlanmoqda');
      case 'cancelled':
        return lang === 'en' ? 'Cancelled' : (lang === 'ru' ? 'Отменен' : 'Bekor qilingan');
      default:
        return lang === 'en' ? 'Order Placed' : (lang === 'ru' ? 'Заказ принят' : 'Qabul qilindi');
    }
  };

  return (
    <div className="py-6 sm:py-12 min-h-screen">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        
        {/* Header & Search Bar */}
        <div className="text-center space-y-3 sm:space-y-4">
          <span className="text-[11px] sm:text-xs font-bold text-[#35A853] uppercase tracking-wider">
            {t('realtimeTracking')}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-gray-900 dark:text-white">
            {t('trackTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            {t('trackSubtitle')}
          </p>

          {/* Search Box */}
          <form onSubmit={handleSearch} className="max-w-md mx-auto flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder={t('enterOrderId')}
                className="w-full pl-9 pr-3 py-2 sm:py-2.5 bg-white dark:bg-[#16241C] border border-gray-200 dark:border-[#273E30] rounded-xl sm:rounded-2xl text-xs sm:text-sm font-semibold uppercase focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
            <button
              type="submit"
              className="px-5 sm:px-6 py-2 sm:py-2.5 bg-[#075B2A] hover:bg-[#0A7A38] text-white text-xs sm:text-sm font-bold rounded-xl sm:rounded-2xl shadow transition-colors shrink-0"
            >
              {t('searchOrder')}
            </button>
          </form>
        </div>

        {/* Order Details View matching mockup */}
        {activeOrder ? (
          <div className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-soft space-y-6 sm:space-y-8">
            
            {/* Top Bar: Order ID & Status Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 sm:pb-6 border-b border-gray-100 dark:border-white/5 gap-4">
              <div className="flex items-center gap-3.5 sm:gap-4">
                {/* Truck icon badge from mockup */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-2xl sm:text-3xl shadow-sm">
                  🚚
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white">
                    #{activeOrder.id}
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {t('orderCreatedTime')}: {formatDateTime(activeOrder.createdAt)}
                  </p>
                </div>
              </div>

              {/* Status pill */}
              <div>
                <span className={`px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider inline-block ${
                  activeOrder.status === 'delivered'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : activeOrder.status === 'delivering'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                    : activeOrder.status === 'preparing'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    : activeOrder.status === 'cancelled'
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    : 'bg-gray-100 text-gray-800 dark:bg-white/10 dark:text-gray-300'
                }`}>
                  {getStatusBadge(activeOrder.status)}
                </span>
              </div>
            </div>

            {/* Stepper Timeline matching mockup */}
            <div className="space-y-6">
              <h3 className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-wider">
                {t('orderStagesTitle')}
              </h3>

              <div className="relative pl-6 sm:pl-8 space-y-6 sm:space-y-8 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-gray-200 dark:before:bg-white/10">
                {stages.map((stage, idx) => {
                  const stageNum = idx + 1;
                  const isDone = currentLevel >= stageNum;
                  const isCurrent = currentLevel === stageNum;

                  return (
                    <div key={stage.key} className="relative flex items-start gap-3 sm:gap-4">
                      {/* Check dot */}
                      <div className={`absolute -left-6 sm:-left-8 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                        isDone
                          ? 'bg-[#35A853] text-white shadow-md'
                          : 'bg-gray-100 dark:bg-[#101A14] border-2 border-gray-300 dark:border-gray-700 text-gray-400'
                      }`}>
                        {isDone ? <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" /> : stageNum}
                      </div>

                      {/* Stage info */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <h4 className={`text-xs sm:text-base font-bold ${
                            isDone ? 'text-gray-900 dark:text-white' : 'text-gray-400'
                          }`}>
                            {stage.label}
                          </h4>
                          {isCurrent && (
                            <span className="text-[10px] sm:text-[11px] font-bold text-[#35A853] bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full w-fit">
                              {t('currentStageBadge')}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          {stage.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Customer & Delivery Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-gray-100 dark:border-white/5">
              
              {/* Delivery Address */}
              <div className="p-4 rounded-xl sm:rounded-2xl bg-gray-50 dark:bg-[#101A14] space-y-1.5 sm:space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase">
                  <MapPin className="w-4 h-4 text-[#075B2A] dark:text-[#35A853]" />
                  <span>{t('deliveryAddress')}</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
                  {activeOrder.customer?.name}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  {activeOrder.customer?.address}
                </p>
                <p className="text-xs text-[#075B2A] dark:text-[#35A853] font-semibold">
                  {activeOrder.customer?.phone}
                </p>
              </div>

              {/* Courier Status */}
              <div className="p-4 rounded-xl sm:rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-500/20 space-y-1.5 sm:space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#075B2A] dark:text-[#35A853] uppercase">
                  <Truck className="w-4 h-4" />
                  <span>{t('courierInfoTitle')}</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
                  {t('courierName')}
                </p>
                <p className="text-xs text-gray-500">
                  {t('courierVehicle')}
                </p>
                <a
                  href="tel:+998712004545"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#075B2A] dark:text-[#35A853] hover:underline pt-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t('contactCourier')}</span>
                </a>
              </div>

            </div>

            {/* Order Items Table */}
            <div className="pt-5 sm:pt-6 border-t border-gray-100 dark:border-white/5 space-y-3">
              <h3 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
                {t('orderContents')}
              </h3>

              <div className="divide-y divide-gray-100 dark:divide-white/5">
                {activeOrder.items?.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between text-xs sm:text-sm">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 rounded-xl object-cover bg-gray-50 shrink-0"
                      />
                      <div>
                        <span className="font-bold text-gray-900 dark:text-white block">
                          {lang === 'en' && item.nameEn ? item.nameEn : item.name}
                        </span>
                        <span className="text-xs text-gray-400">
                          {item.quantity} {item.unit} × {formatUZS(item.price)}
                        </span>
                      </div>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {formatUZS(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Total Calculation */}
              <div className="pt-3 border-t border-gray-200 dark:border-[#273E30] flex justify-between items-baseline">
                <span className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300">{t('totalPayment')}:</span>
                <span className="text-xl sm:text-2xl font-black text-[#075B2A] dark:text-[#35A853]">
                  {formatUZS(activeOrder.total)}
                </span>
              </div>
            </div>

          </div>
        ) : (
          <div className="bg-[#DCF0CF] dark:bg-[#16241C] border border-[#075B2A]/25 dark:border-[#273E30] rounded-3xl p-8 sm:p-12 text-center space-y-3">
            <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
            <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
              {t('orderNotFound')}
            </h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              {t('orderNotFoundDesc')}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
