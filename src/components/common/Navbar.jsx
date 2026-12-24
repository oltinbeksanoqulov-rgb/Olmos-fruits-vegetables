import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Heart, Menu, X, Shield, Package, LogOut, ChevronRight } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { formatUZS } from '../../utils/formatters';

export default function Navbar() {
  const { totalItemsCount, openCart } = useCart();
  const { wishlistCount } = useWishlist();
  const { currentUser, isAdmin, logout } = useAuth();
  const { products } = useStore();
  const { t, lang } = useLanguage();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const searchRef = useRef(null);
  const userMenuRef = useRef(null);

  // Close popups on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter products for quick search popup
  const searchResults = searchQuery.trim()
    ? products.filter(p => {
        const query = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(query) ||
          (p.nameEn && p.nameEn.toLowerCase().includes(query)) ||
          p.category.toLowerCase().includes(query)
        );
      }).slice(0, 5)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const navLinks = [
    { to: '/', label: t('home') },
    { to: '/products', label: t('products') },
    { to: '/categories', label: t('categories') },
    { to: '/about', label: t('aboutUs') },
    { to: '/contact', label: t('contact') },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-r from-[#075B2A] via-[#096E34] to-[#075B2A] dark:from-[#0E1A13]/95 dark:via-[#112017]/95 dark:to-[#0E1A13]/95 glass-nav border-b border-[#35A853]/30 dark:border-white/10 shadow-md shadow-[#075B2A]/15 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* 1. Left: Brand Logo */}
          <div className="flex items-center gap-6">
            <Logo inverted />
          </div>

          {/* 2. Middle: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-all duration-200 relative py-1 ${
                    isActive
                      ? 'text-white dark:text-[#35A853] font-bold after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#7CE89A] dark:after:bg-[#35A853] after:rounded-full'
                      : 'text-emerald-100 dark:text-gray-300 hover:text-white dark:hover:text-[#35A853]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* 3. Middle-Right: Search Bar with live dropdown */}
          <div className="hidden md:flex flex-1 max-w-sm relative" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="w-full relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                placeholder={t('searchPlaceholder')}
                className="w-full pl-10 pr-4 py-2 text-sm bg-white/15 hover:bg-white/20 focus:bg-white dark:bg-[#16241C] dark:focus:bg-[#1A2B21] border border-white/25 dark:border-[#273E30] rounded-full focus:outline-none focus:ring-2 focus:ring-[#7CE89A] dark:focus:ring-[#35A853] text-white focus:text-gray-800 dark:text-gray-100 dark:focus:text-gray-100 placeholder-emerald-100/80 focus:placeholder-gray-400 dark:placeholder-gray-500 transition-all shadow-sm"
              />
              <Search className="w-4 h-4 text-emerald-100/90 dark:text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </form>

            {/* Quick Live Search Results Dropdown */}
            {isSearchOpen && searchQuery.trim() && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#16241C] rounded-2xl shadow-xl border border-gray-100 dark:border-[#273E30] overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="p-2 border-b border-gray-100 dark:border-white/5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-3">
                  {t('resultsTitle')}
                </div>
                {searchResults.length > 0 ? (
                  <div className="divide-y divide-gray-100 dark:divide-white/5">
                    {searchResults.map(prod => (
                      <Link
                        key={prod.id}
                        to={`/products?search=${encodeURIComponent(prod.name)}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center gap-3 p-2.5 hover:bg-emerald-50/50 dark:hover:bg-white/5 transition-colors"
                      >
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-10 h-10 object-cover rounded-xl"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">
                            {lang === 'en' && prod.nameEn ? prod.nameEn : (lang === 'ru' && prod.nameRu ? prod.nameRu : prod.name)}
                          </p>
                          <p className="text-xs text-[#075B2A] dark:text-[#35A853] font-bold">
                            {formatUZS(prod.price)} / {prod.unit}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    ))}
                    <div className="p-2 text-center bg-gray-50 dark:bg-white/5">
                      <button
                        onClick={handleSearchSubmit}
                        className="text-xs font-semibold text-[#075B2A] dark:text-[#35A853] hover:underline"
                      >
                        {t('viewAllResults')} →
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
                    {t('nothingFound')}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 4. Right: Action Buttons (Cart, Wishlist, User, Theme, Lang) */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Switcher */}
            <LanguageToggle inverted className="hidden sm:block" />

            {/* Dark / Light Mode Switch */}
            <ThemeToggle inverted />

            {/* Wishlist Button */}
            <Link
              to="/products?filter=wishlist"
              className="p-2 rounded-full text-emerald-100 hover:text-white hover:bg-white/15 dark:text-gray-300 dark:hover:bg-white/10 relative transition-all active:scale-95"
              title="Sevimlilar"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md animate-pulse-subtle">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Cart Button with counter badge */}
            <button
              onClick={openCart}
              type="button"
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#E8F6E0] hover:bg-white dark:bg-[#16241C] border border-white/40 dark:border-[#273E30] text-[#075B2A] dark:text-gray-100 hover:border-white dark:hover:border-[#35A853] transition-all shadow-sm active:scale-95 relative"
              title={t('cart')}
            >
              <ShoppingCart className="w-5 h-5 text-[#075B2A] dark:text-[#35A853]" />
              <span className="hidden sm:inline text-xs font-bold">{t('cart')}</span>
              {totalItemsCount > 0 && (
                <span className="bg-[#075B2A] dark:bg-[#35A853] text-white text-xs font-black px-2 py-0.5 rounded-full shadow-sm animate-pulse-subtle">
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* User Account Dropdown */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="p-2 rounded-full text-emerald-100 hover:text-white hover:bg-white/15 dark:text-gray-300 dark:hover:bg-white/10 transition-all active:scale-95"
                title={currentUser ? currentUser.name : t('login')}
              >
                {currentUser?.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover border-2 border-[#075B2A] dark:border-[#35A853]"
                  />
                ) : (
                  <User className="w-5 h-5" />
                )}
              </button>

              {/* User Dropdown Menu */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#16241C] border border-gray-100 dark:border-[#273E30] rounded-2xl shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  {currentUser ? (
                    <>
                      <div className="px-4 py-2 border-b border-gray-100 dark:border-white/5">
                        <p className="text-xs text-gray-400">{t('hello')},</p>
                        <p className="text-sm font-bold text-gray-800 dark:text-gray-100 truncate">
                          {currentUser.name}
                        </p>
                        <span className="inline-block mt-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 uppercase tracking-wider">
                          {currentUser.role === 'admin' ? t('adminRole') : t('customerRole')}
                        </span>
                      </div>

                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#075B2A] dark:text-[#35A853] font-bold hover:bg-emerald-50 dark:hover:bg-white/5 transition-colors"
                        >
                          <Shield className="w-4 h-4" />
                          <span>{t('adminDashboard')}</span>
                        </Link>
                      )}

                      <Link
                        to="/account"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                      >
                        <User className="w-4 h-4 text-gray-400" />
                        <span>{t('profile')}</span>
                      </Link>

                      <Link
                        to="/track"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                      >
                        <Package className="w-4 h-4 text-gray-400" />
                        <span>{t('trackOrder')}</span>
                      </Link>

                      <div className="border-t border-gray-100 dark:border-white/5 mt-1 pt-1">
                        <button
                          onClick={() => {
                            logout();
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>{t('logout')}</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="p-2 space-y-1">
                      <Link
                        to="/account"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="block w-full py-2 px-3 text-center text-sm font-bold text-white bg-[#075B2A] hover:bg-[#0A7A38] rounded-xl transition-colors shadow-sm"
                      >
                        {t('login')} / {t('register')}
                      </Link>
                      <Link
                        to="/admin"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center justify-center gap-1.5 py-1.5 px-3 text-center text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-[#075B2A] dark:hover:text-[#35A853]"
                      >
                        <Shield className="w-3.5 h-3.5" />
                        <span>{t('adminLoginPrompt')}</span>
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-emerald-100 hover:text-white hover:bg-white/15 dark:text-gray-300 dark:hover:bg-white/10"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-9 pr-4 py-2 text-sm bg-white/15 focus:bg-white dark:bg-[#16241C] border border-white/25 dark:border-[#273E30] rounded-full focus:outline-none focus:ring-2 focus:ring-[#7CE89A] text-white focus:text-gray-800 dark:text-gray-100 placeholder-emerald-100/80 focus:placeholder-gray-400"
            />
            <Search className="w-4 h-4 text-emerald-100/90 dark:text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </form>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-white/15 dark:border-white/5 py-4 space-y-2 animate-in slide-in-from-top-4 duration-200">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-white text-[#075B2A] dark:bg-[#35A853] dark:text-white'
                      : 'text-emerald-50 dark:text-gray-300 hover:bg-white/10 dark:hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-2 border-t border-white/15 dark:border-white/5 flex items-center justify-between px-4">
              <span className="text-sm font-medium text-emerald-100 dark:text-gray-400">
                {lang === 'en' ? 'Language:' : (lang === 'ru' ? 'Язык:' : 'Til:')}
              </span>
              <LanguageToggle inverted />
            </div>
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-white bg-white/15 dark:text-[#35A853] dark:bg-emerald-950/40"
              >
                <Shield className="w-5 h-5" />
                <span>{t('adminDashboard')}</span>
              </Link>
            )}
          </div>
        )}

      </div>
    </header>
  );
}
