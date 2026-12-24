import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Settings,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  Search,
  Filter,
  TrendingUp,
  Clock,
  DollarSign,
  CheckCircle,
  Truck,
  AlertCircle,
  X,
  ExternalLink,
  Database,
  RefreshCw,
  Sun,
  Moon,
  ChevronRight,
  User,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck
} from 'lucide-react';
import Logo from '../components/common/Logo';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { useTheme } from '../context/ThemeContext';
import { formatUZS, formatCompactUZS, formatDateTime, getPaymentMethodLabel } from '../utils/formatters';

export default function AdminDashboardPage() {
  const {
    products,
    categories,
    orders,
    storeSettings,
    addProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    updateOrderStatus,
    updateSettings,
    resetDatabase
  } = useStore();
  const { currentUser, isAdmin, loginAdmin, logout } = useAuth();
  const { t, lang } = useLanguage();
  const { addToast } = useToast();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  // Admin login credentials state
  const [adminLoginInput, setAdminLoginInput] = useState('');
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminAuthError, setAdminAuthError] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);

  // Admin section navigation
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'products', 'orders', 'customers', 'settings'

  // Search & Filter state
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');

  // Product Add/Edit Modal
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    nameEn: '',
    category: 'fruits',
    price: '',
    originalPrice: '',
    unit: 'kg',
    stock: 50,
    image: '',
    origin: 'Toshkent',
    description: '',
    isTop: false,
    isOrganic: false,
    isSeasonal: false
  });

  // KPI Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const pendingCount = orders.filter(o => o.status === 'pending' || o.status === 'preparing').length;
  const totalProductsCount = products.length;
  const totalOrdersCount = orders.length;

  // Real customers aggregated from actual orders
  const realCustomers = Object.values(
    orders.reduce((acc, ord) => {
      const phone = (ord.customer?.phone || '').trim();
      const name = (ord.customer?.name || 'Mijoz').trim();
      const key = phone ? phone.replace(/\D/g, '') : name.toLowerCase();
      if (!key) return acc;
      if (!acc[key]) {
        acc[key] = { name, phone: phone || '—', ordersCount: 0, spent: 0 };
      }
      acc[key].ordersCount += 1;
      acc[key].spent += ord.total || 0;
      return acc;
    }, {})
  );

  // Filtered lists
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    (p.nameEn && p.nameEn.toLowerCase().includes(productSearch.toLowerCase()))
  );

  const filteredOrders = orders.filter(o => {
    if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) return false;
    if (orderSearch.trim()) {
      const q = orderSearch.toLowerCase();
      const matchId = o.id.toLowerCase().includes(q);
      const matchName = o.customer?.name?.toLowerCase().includes(q);
      const matchPhone = o.customer?.phone?.includes(q);
      if (!matchId && !matchName && !matchPhone) return false;
    }
    return true;
  });

  // Modal handlers
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      nameEn: '',
      category: 'fruits',
      price: '',
      originalPrice: '',
      unit: 'kg',
      stock: 50,
      image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80',
      origin: 'Farg\'ona vodiysi',
      description: '',
      isTop: false,
      isOrganic: false,
      isSeasonal: false
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      nameEn: prod.nameEn || '',
      category: prod.category,
      price: prod.price,
      originalPrice: prod.originalPrice || '',
      unit: prod.unit,
      stock: prod.stock,
      image: prod.image,
      origin: prod.origin || '',
      description: prod.description || '',
      isTop: !!prod.isTop,
      isOrganic: !!prod.isOrganic,
      isSeasonal: !!prod.isSeasonal
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) {
      addToast('Iltimos nom va narxni kiriting', 'error');
      return;
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, productForm);
      addToast('Mahsulot muvaffaqiyatli yangilandi!', 'success');
    } else {
      addProduct(productForm);
      addToast('Yangi mahsulot do\'konga qo\'shildi!', 'success');
    }
    setIsProductModalOpen(false);
  };

  const handleDeleteProduct = (id, name) => {
    if (window.confirm(`Haqiqatan ham "${name}" mahsulotini o'chirmoqchimisiz?`)) {
      deleteProduct(id);
      addToast('Mahsulot o\'chirildi', 'info');
    }
  };

  const handleAdminLoginSubmit = (e) => {
    e.preventDefault();
    setAdminAuthError('');
    if (!adminLoginInput.trim() || !adminPasswordInput.trim()) {
      setAdminAuthError('Iltimos, login va parolni kiriting');
      return;
    }
    const res = loginAdmin(adminLoginInput, adminPasswordInput);
    if (res.success) {
      addToast('Admin paneliga xush kelibsiz!', 'success');
      setAdminLoginInput('');
      setAdminPasswordInput('');
    } else {
      setAdminAuthError(res.error || 'Login yoki parol noto\'g\'ri!');
      addToast('Login yoki parol noto\'g\'ri!', 'error');
    }
  };

  // If user is not admin, provide secure login gate with required Login & Password
  if (!isAdmin) {
    return (
      <div className="py-16 min-h-[80vh] flex items-center justify-center">
        <div className="w-full max-w-md mx-auto px-4">
          <div className="bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] mx-auto shadow-sm">
                <LayoutDashboard className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-black text-gray-900 dark:text-white">
                Admin Boshqaruv Paneli
              </h2>
              <p className="text-xs text-gray-500">
                Kirish uchun administrator logini va parolini kiriting
              </p>
            </div>

            {adminAuthError && (
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 text-xs font-semibold animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{adminAuthError}</span>
              </div>
            )}

            <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Admin Logini *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={adminLoginInput}
                    onChange={(e) => {
                      setAdminLoginInput(e.target.value);
                      if (adminAuthError) setAdminAuthError('');
                    }}
                    placeholder="Loginni kiriting"
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                  />
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Maxfiy Parol *
                </label>
                <div className="relative">
                  <input
                    type={showAdminPassword ? "text" : "password"}
                    required
                    value={adminPasswordInput}
                    onChange={(e) => {
                      setAdminPasswordInput(e.target.value);
                      if (adminAuthError) setAdminAuthError('');
                    }}
                    placeholder="Parolni kiriting"
                    className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                  />
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <button
                    type="button"
                    onClick={() => setShowAdminPassword(!showAdminPassword)}
                    className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showAdminPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#075B2A] hover:bg-[#0A7A38] text-white font-bold rounded-2xl text-sm shadow-lg shadow-[#075B2A]/25 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin paneliga kirish</span>
              </button>
            </form>

            <div className="pt-2 text-center space-y-2">
              <Link to="/" className="text-xs text-gray-500 hover:text-[#075B2A] dark:hover:text-[#35A853] hover:underline font-medium">
                ← Bosh sahifaga qaytish
              </Link>
              <p className="text-[10px] text-gray-400">
                Ushbu bo'lim faqat OLMOS FRUIT & VEG ma'murlari uchun mo'ljallangan.
              </p>
            </div>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F8EC] dark:bg-[#0E1611] text-gray-800 dark:text-gray-100 flex flex-col md:flex-row transition-colors duration-300">
      
      {/* 1. Admin Sidebar matching mockup */}
      <aside className="w-full md:w-64 bg-[#075B2A] dark:bg-[#132018] text-white flex flex-col justify-between p-6 shrink-0 shadow-xl">
        <div className="space-y-8">
          
          {/* Brand Logo in Admin Bar */}
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-black text-lg">
                🌿
              </div>
              <div>
                <span className="font-black text-base tracking-tight block leading-tight">OLMOS</span>
                <span className="text-[10px] tracking-widest text-emerald-200 uppercase font-semibold">FRUIT & VEG</span>
              </div>
            </Link>

            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              title="Mavzuni almashtirish"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'overview'
                  ? 'bg-white text-[#075B2A] shadow-md'
                  : 'text-emerald-100 hover:bg-white/10'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Boshqaruv paneli</span>
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'products'
                  ? 'bg-white text-[#075B2A] shadow-md'
                  : 'text-emerald-100 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <Package className="w-4 h-4" />
                <span>Mahsulotlar</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                activeTab === 'products' ? 'bg-[#075B2A] text-white' : 'bg-white/20 text-white'
              }`}>
                {products.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'orders'
                  ? 'bg-white text-[#075B2A] shadow-md'
                  : 'text-emerald-100 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4" />
                <span>Buyurtmalar</span>
              </div>
              {pendingCount > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full font-black bg-amber-400 text-gray-900">
                  {pendingCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('customers')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'customers'
                  ? 'bg-white text-[#075B2A] shadow-md'
                  : 'text-emerald-100 hover:bg-white/10'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Mijozlar</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'settings'
                  ? 'bg-white text-[#075B2A] shadow-md'
                  : 'text-emerald-100 hover:bg-white/10'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Sozlamalar</span>
            </button>
          </nav>

        </div>

        {/* Sidebar Footer: User and Storefront link */}
        <div className="pt-6 border-t border-white/10 space-y-3">
          <Link
            to="/"
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors"
          >
            <span>Do'konga qaytish</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-rose-200 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Chiqish</span>
          </button>
        </div>
      </aside>

      {/* 2. Main Admin View */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Top Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
                {activeTab === 'overview' && 'Boshqaruv paneli'}
                {activeTab === 'products' && 'Mahsulotlar boshqaruvi'}
                {activeTab === 'orders' && 'Buyurtmalar ro\'yxati'}
                {activeTab === 'customers' && 'Mijozlar bazasi'}
                {activeTab === 'settings' && 'Tizim va baza sozlamalari'}
              </h1>
              <p className="text-xs text-gray-500 mt-0.5">
                OLMOS FRUIT & VEG elektron tijorat platformasi
              </p>
            </div>

            <div className="flex items-center gap-3">
              {activeTab === 'products' && (
                <button
                  onClick={handleOpenAddProduct}
                  className="px-4 py-2.5 bg-[#075B2A] hover:bg-[#0A7A38] text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-md active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>Yangi mahsulot</span>
                </button>
              )}

              <div className="flex items-center gap-2 bg-white dark:bg-[#16241C] border border-gray-200 dark:border-[#273E30] px-3.5 py-1.5 rounded-2xl shadow-sm text-xs font-bold text-gray-700 dark:text-gray-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Real-time Faol</span>
              </div>
            </div>
          </div>

          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              
              {/* 4 Stat KPI Cards matching mockup */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                
                {/* 1. Orders */}
                <div className="p-6 rounded-3xl bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] shadow-soft flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-[#075B2A] dark:text-[#35A853] shrink-0">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
                      {totalOrdersCount}
                    </h3>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                      {t('totalOrders')}
                    </p>
                  </div>
                </div>

                {/* 2. Revenue */}
                <div className="p-6 rounded-3xl bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] shadow-soft flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-950/60 flex items-center justify-center text-green-700 dark:text-green-400 shrink-0">
                    <TrendingUp className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
                      {totalRevenue > 0 ? formatCompactUZS(totalRevenue) : '0 UZS'}
                    </h3>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                      {t('totalRevenue')}
                    </p>
                  </div>
                </div>

                {/* 3. Products */}
                <div className="p-6 rounded-3xl bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] shadow-soft flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-amber-700 dark:text-amber-400 shrink-0">
                    <Package className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
                      {totalProductsCount}
                    </h3>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                      {t('totalProductsCount')}
                    </p>
                  </div>
                </div>

                {/* 4. Pending */}
                <div className="p-6 rounded-3xl bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] shadow-soft flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-orange-100 dark:bg-orange-950/60 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
                      {pendingCount}
                    </h3>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                      {t('pendingOrdersCount')}
                    </p>
                  </div>
                </div>

              </div>

              {/* Chart and Recent Orders Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Savdo statistikasi (Sales Overview Visual Chart) matching mockup */}
                <div className="lg:col-span-7 bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-6 sm:p-8 shadow-soft space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-gray-900 dark:text-white">
                        {t('salesStatistics')}
                      </h3>
                      <p className="text-xs text-gray-400">Haftalik va oylik daromad o'sishi</p>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300">
                      30 kun
                    </span>
                  </div>

                  {/* SVG Line / Area Graph */}
                  <div className="h-56 w-full pt-4">
                    <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
                      <defs>
                        <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#35A853" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#35A853" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      {/* Grid lines */}
                      <line x1="0" y1="40" x2="500" y2="40" stroke="currentColor" strokeOpacity="0.06" />
                      <line x1="0" y1="90" x2="500" y2="90" stroke="currentColor" strokeOpacity="0.06" />
                      <line x1="0" y1="140" x2="500" y2="140" stroke="currentColor" strokeOpacity="0.06" />
                      
                      {/* Area Fill */}
                      <path
                        d="M0 160 Q 60 140, 120 150 T 240 100 T 360 110 T 500 50 L 500 190 L 0 190 Z"
                        fill="url(#salesGrad)"
                      />

                      {/* Smooth Trend Line */}
                      <path
                        d="M0 160 Q 60 140, 120 150 T 240 100 T 360 110 T 500 50"
                        fill="none"
                        stroke="#35A853"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />

                      {/* Sparkle Points */}
                      <circle cx="240" cy="100" r="5" fill="#075B2A" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="500" cy="50" r="5" fill="#35A853" stroke="#FFFFFF" strokeWidth="2" />
                    </svg>
                  </div>

                  <div className="flex justify-between text-[11px] text-gray-400 font-medium pt-2">
                    <span>1-kun</span>
                    <span>7-kun</span>
                    <span>14-kun</span>
                    <span>21-kun</span>
                    <span>Bugun</span>
                  </div>
                </div>

                {/* So'nggi buyurtmalar (Recent Orders) matching mockup */}
                <div className="lg:col-span-5 bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-6 shadow-soft space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/5 pb-3">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white">
                      {t('recentOrders')}
                    </h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs text-[#075B2A] dark:text-[#35A853] font-bold hover:underline"
                    >
                      Barchasi →
                    </button>
                  </div>

                  {orders.length === 0 ? (
                    <div className="py-8 text-center space-y-2 text-gray-400">
                      <ShoppingBag className="w-8 h-8 mx-auto opacity-40 text-emerald-600" />
                      <p className="text-xs font-bold text-gray-600 dark:text-gray-400">Hozircha buyurtmalar yo'q</p>
                      <p className="text-[11px] text-gray-400">Xaridorlar buyurtma berganda bu yerda real vaqtda paydo bo'ladi.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100 dark:divide-white/5">
                      {orders.slice(0, 5).map((order) => (
                        <div key={order.id} className="py-3 flex items-center justify-between text-xs sm:text-sm">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-gray-900 dark:text-white">
                                #{order.id}
                              </span>
                              <span className="text-gray-400 text-xs">
                                {order.customer?.name}
                              </span>
                            </div>
                            <span className="font-black text-[#075B2A] dark:text-[#35A853]">
                              {formatUZS(order.total)}
                            </span>
                          </div>

                          <div>
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                              order.status === 'delivering' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' :
                              order.status === 'preparing' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                              'bg-gray-100 text-gray-800 dark:bg-white/10 dark:text-gray-300'
                            }`}>
                              {order.status === 'delivering' ? 'Yetkazilmoqda' :
                               order.status === 'preparing' ? 'Bajarilmoqda' :
                               order.status === 'delivered' ? 'Yetkazildi' : 'Tasdiqlangan'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: PRODUCT MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              
              {/* Product Search & Filter Bar */}
              <div className="bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-4 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative w-full sm:w-80">
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Mahsulot nomini qidirish..."
                    className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                  />
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>

                <div className="text-xs text-gray-500 font-semibold">
                  Jami mahsulotlar: <strong>{products.length}</strong> ta
                </div>
              </div>

              {/* Products Table */}
              <div className="bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl overflow-hidden shadow-soft">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#F8FAF3] dark:bg-[#101A14] border-b border-gray-100 dark:border-white/5 text-gray-500 font-bold uppercase text-[11px]">
                      <tr>
                        <th className="py-4 px-6">Mahsulot</th>
                        <th className="py-4 px-6">Kategoriya</th>
                        <th className="py-4 px-6">Narx</th>
                        <th className="py-4 px-6">Ombordagi qoldiq</th>
                        <th className="py-4 px-6">Holat</th>
                        <th className="py-4 px-6 text-right">Amallar</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-emerald-50/40 dark:hover:bg-white/5 transition-colors">
                          <td className="py-3 px-6">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-11 h-11 rounded-xl object-cover bg-gray-50 shrink-0"
                              />
                              <div>
                                <p className="font-bold text-gray-900 dark:text-white">{p.name}</p>
                                <p className="text-[11px] text-gray-400">{p.origin || 'O\'zbekiston'}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-6">
                            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-[#075B2A] dark:text-[#35A853]">
                              {p.category}
                            </span>
                          </td>
                          <td className="py-3 px-6 font-bold text-gray-900 dark:text-white">
                            {formatUZS(p.price)} / {p.unit}
                          </td>
                          <td className="py-3 px-6">
                            <input
                              type="number"
                              value={p.stock}
                              onChange={(e) => updateStock(p.id, e.target.value)}
                              className="w-20 px-2 py-1 text-xs rounded-lg border border-gray-200 dark:border-[#273E30] bg-gray-50 dark:bg-[#101A14] font-bold text-center"
                            />
                          </td>
                          <td className="py-3 px-6">
                            {p.stock > 0 ? (
                              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                                <CheckCircle className="w-3.5 h-3.5" />
                                <span>Mavjud</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-rose-500 font-bold text-xs">
                                <AlertCircle className="w-3.5 h-3.5" />
                                <span>Tugagan</span>
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleOpenEditProduct(p)}
                                className="p-2 text-gray-500 hover:text-[#075B2A] rounded-lg hover:bg-emerald-50 dark:hover:bg-white/5"
                                title="Tahrirlash"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p.id, p.name)}
                                className="p-2 text-gray-500 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20"
                                title="O'chirish"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: ORDER MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              
              {/* Order Filters */}
              <div className="bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-4 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative w-full sm:w-80">
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Buyurtma ID, ism yoki telefon..."
                    className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#075B2A]"
                  />
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>

                {/* Status Filter */}
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="px-3.5 py-2 text-xs sm:text-sm bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] rounded-2xl font-bold text-gray-700 dark:text-gray-300"
                >
                  <option value="all">Barcha holatlar</option>
                  <option value="pending">Kutilmoqda (Pending)</option>
                  <option value="confirmed">Tasdiqlangan (Confirmed)</option>
                  <option value="preparing">Tayyorlanmoqda (Preparing)</option>
                  <option value="delivering">Yetkazilmoqda (Delivering)</option>
                  <option value="delivered">Yetkazildi (Delivered)</option>
                  <option value="cancelled">Bekor qilingan (Cancelled)</option>
                </select>
              </div>

              {/* Orders List */}
              <div className="space-y-4">
                {filteredOrders.length === 0 ? (
                  <div className="bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-12 text-center text-gray-400 space-y-2">
                    <ShoppingBag className="w-12 h-12 mx-auto opacity-40 text-emerald-600" />
                    <h4 className="text-base font-bold text-gray-700 dark:text-gray-300">Hozircha buyurtmalar mavjud emas</h4>
                    <p className="text-xs text-gray-400">Xaridorlar buyurtma berganda bu yerda avtomatik real vaqtda paydo bo'ladi.</p>
                  </div>
                ) : (
                  filteredOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-6 shadow-soft space-y-4"
                    >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-white/5">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-lg text-gray-900 dark:text-white">
                            #{ord.id}
                          </span>
                          <span className="text-xs text-gray-400">
                            {formatDateTime(ord.createdAt)}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5">
                          Mijoz: <strong>{ord.customer?.name}</strong> • {ord.customer?.phone}
                        </p>
                      </div>

                      {/* Live Status Changer Dropdown */}
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold text-gray-400">Holatni o'zgartirish:</span>
                        <select
                          value={ord.status}
                          onChange={(e) => {
                            updateOrderStatus(ord.id, e.target.value);
                            addToast(`Buyurtma #${ord.id} holati yangilandi!`, 'success');
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider focus:outline-none ${
                            ord.status === 'delivered' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                            ord.status === 'delivering' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' :
                            ord.status === 'preparing' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                            ord.status === 'cancelled' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' :
                            'bg-gray-100 text-gray-800 dark:bg-white/10 dark:text-gray-300'
                          }`}
                        >
                          <option value="pending">Kutilmoqda</option>
                          <option value="confirmed">Tasdiqlangan</option>
                          <option value="preparing">Tayyorlanmoqda</option>
                          <option value="delivering">Yetkazilmoqda</option>
                          <option value="delivered">Yetkazildi</option>
                          <option value="cancelled">Bekor qilingan</option>
                        </select>
                      </div>
                    </div>

                    {/* Address & Items */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-3 rounded-2xl bg-gray-50 dark:bg-[#101A14]">
                        <p className="text-gray-400 font-bold uppercase mb-1">Yetkazish manzili</p>
                        <p className="text-gray-900 dark:text-white font-medium">{ord.customer?.address}</p>
                        {ord.customer?.notes && (
                          <p className="text-amber-600 dark:text-amber-400 mt-1 italic">Izoh: {ord.customer.notes}</p>
                        )}
                      </div>

                      <div className="p-3 rounded-2xl bg-gray-50 dark:bg-[#101A14] flex flex-col justify-between">
                        <div>
                          <p className="text-gray-400 font-bold uppercase mb-1">To'lov</p>
                          <p className="text-gray-900 dark:text-white">To'lov turi: <strong>{getPaymentMethodLabel(ord.paymentMethod, lang)}</strong></p>
                        </div>
                        <p className="text-sm font-black text-[#075B2A] dark:text-[#35A853] mt-2">
                          Jami summa: {formatUZS(ord.total)}
                        </p>
                      </div>
                    </div>

                    {/* Items chips */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {ord.items?.map((it, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-gray-100 dark:bg-white/5 text-xs text-gray-700 dark:text-gray-300">
                          <span>{it.name}</span>
                          <strong className="text-[#075B2A] dark:text-[#35A853]">({it.quantity} {it.unit})</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            </div>
          )}

          {/* TAB 4: CUSTOMERS */}
          {activeTab === 'customers' && (
            <div className="bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-6 shadow-soft space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Ro'yxatdan o'tgan mijozlar
                </h3>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300">
                  {realCustomers.length} ta
                </span>
              </div>
              {realCustomers.length === 0 ? (
                <div className="py-12 text-center space-y-2 text-gray-400">
                  <Users className="w-12 h-12 mx-auto opacity-40 text-emerald-600" />
                  <h4 className="text-base font-bold text-gray-700 dark:text-gray-300">
                    Hozircha mijozlar yo'q
                  </h4>
                  <p className="text-xs text-gray-400">
                    Xaridorlar buyurtma berganda ularning ma'lumotlari bu yerda avtomatik paydo bo'ladi.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100 dark:divide-white/5">
                  {realCustomers.map((c, idx) => (
                    <div key={idx} className="py-3.5 flex items-center justify-between text-xs sm:text-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center font-bold text-[#075B2A] dark:text-[#35A853]">
                          {(c.name || 'M').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white">{c.name}</p>
                          <p className="text-gray-400">{c.phone}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900 dark:text-white">{c.ordersCount} ta buyurtma</p>
                        <p className="text-[#075B2A] dark:text-[#35A853] font-black">{formatUZS(c.spent)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SETTINGS & DATABASE CONFIG */}
          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Store Logistics Settings */}
              <div className="bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-6 sm:p-8 shadow-soft space-y-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/5 pb-3">
                  Yetkazib berish parametrlari
                </h3>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Standart yetkazib berish narxi (UZS)
                  </label>
                  <input
                    type="number"
                    value={storeSettings.standardDeliveryFee}
                    onChange={(e) => updateSettings({ standardDeliveryFee: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Bepul yetkazib berish chegarasi (UZS)
                  </label>
                  <input
                    type="number"
                    value={storeSettings.freeDeliveryThreshold}
                    onChange={(e) => updateSettings({ freeDeliveryThreshold: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Aloqa telefoni
                  </label>
                  <input
                    type="text"
                    value={storeSettings.phone}
                    onChange={(e) => updateSettings({ phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] text-sm font-medium"
                  />
                </div>
              </div>

              {/* Realtime Database & Cloud Sync Settings */}
              <div className="bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-6 sm:p-8 shadow-soft space-y-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-white/5 pb-3 flex items-center gap-2">
                  <Database className="w-5 h-5 text-[#35A853]" />
                  <span>Ma'lumotlar bazasi va Real-time</span>
                </h3>

                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-500/30 space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-bold text-[#075B2A] dark:text-[#35A853]">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                    <span>Real-time Multi-Tab & Cloud Sync Faol</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">
                    Admin tomonidan qilingan har bir o'zgarish (narx, mahsulot, buyurtma holati) barcha xaridor oynalarida darhol sinxronlashadi.
                  </p>
                </div>

                <div className="pt-2">
                  <p className="text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Boshlang'ich test ma'lumotlarini tiklash
                  </p>
                  <button
                    onClick={() => {
                      if (window.confirm("Barcha ma'lumotlarni boshlang'ich holatga qaytarmoqchimisiz?")) {
                        resetDatabase();
                        addToast('Ma\'lumotlar bazasi muvaffaqiyatli tiklandi!', 'success');
                      }
                    }}
                    className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/30 dark:hover:bg-rose-900/40 text-rose-700 dark:text-rose-400 font-bold text-xs rounded-xl flex items-center gap-2 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Baza ma'lumotlarini qayta yuklash (Reset Seed)</span>
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>
      </main>

      {/* Add / Edit Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-xl bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsProductModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              {editingProduct ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo\'shish'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Mahsulot nomi (O'zbekcha) *
                  </label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    placeholder="Qizil olma"
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Nomi (Inglizcha)
                  </label>
                  <input
                    type="text"
                    value={productForm.nameEn}
                    onChange={(e) => setProductForm({ ...productForm, nameEn: e.target.value })}
                    placeholder="Red Apples"
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Kategoriya *
                  </label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] font-bold"
                  >
                    <option value="fruits">Mevalar</option>
                    <option value="vegetables">Sabzavotlar</option>
                    <option value="greens">Ko'katlar</option>
                    <option value="dried">Quruq mevalar</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Narx (UZS) *
                  </label>
                  <input
                    type="number"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    placeholder="18000"
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    O'lchov birligi *
                  </label>
                  <select
                    value={productForm.unit}
                    onChange={(e) => setProductForm({ ...productForm, unit: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30]"
                  >
                    <option value="kg">kg</option>
                    <option value="dona">dona</option>
                    <option value="bog'lam">bog'lam</option>
                    <option value="paket">paket</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Ombordagi qoldiq miqdor
                  </label>
                  <input
                    type="number"
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Yetishtirilgan hudud
                  </label>
                  <input
                    type="text"
                    value={productForm.origin}
                    onChange={(e) => setProductForm({ ...productForm, origin: e.target.value })}
                    placeholder="Farg'ona, Parkent, Samarqand..."
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Rasm havolasi (URL)
                </label>
                <input
                  type="url"
                  value={productForm.image}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Tavsif
                </label>
                <textarea
                  rows={2}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-[#101A14] border border-gray-200 dark:border-[#273E30]"
                />
              </div>

              <div className="flex gap-4 pt-1">
                <label className="flex items-center gap-1.5 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isTop}
                    onChange={(e) => setProductForm({ ...productForm, isTop: e.target.checked })}
                    className="text-[#075B2A] accent-[#075B2A]"
                  />
                  <span>TOP mahsulot</span>
                </label>

                <label className="flex items-center gap-1.5 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isOrganic}
                    onChange={(e) => setProductForm({ ...productForm, isOrganic: e.target.checked })}
                    className="text-[#075B2A] accent-[#075B2A]"
                  />
                  <span>Organik</span>
                </label>

                <label className="flex items-center gap-1.5 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isSeasonal}
                    onChange={(e) => setProductForm({ ...productForm, isSeasonal: e.target.checked })}
                    className="text-[#075B2A] accent-[#075B2A]"
                  />
                  <span>Mavsumiy</span>
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#075B2A] hover:bg-[#0A7A38] text-white text-xs font-bold rounded-xl shadow"
                >
                  {t('saveChanges')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
