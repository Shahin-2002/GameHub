'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Gamepad2,
  Home,
  Library,
  LogIn,
  UserPlus,
  FileText,
  User,
  LogOut,
  ChevronDown,
  ShieldCheck,
  LayoutDashboard,
  UserCircle,
  Info,
  HelpCircle,
  Send,
  BookOpen,
  Sun,
  Moon,
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const { user, isLoggedIn, logout } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();

  const navLinks = [
    { name: 'خانه', href: '/', icon: Home },
    { name: 'بازی‌ها', href: '/games', icon: Library },
    { name: 'بازی‌های کرک شده', href: '/cracked-games', icon: Gamepad2 },
    { name: 'داستان بازی‌ها', href: '/articles', icon: BookOpen },
    { name: 'درخواست بازی', href: '/request-game', icon: Send },
    { name: 'درباره ما', href: '/aboutus', icon: Info },
    { name: 'سوالات متداول', href: '/faq', icon: HelpCircle },
  ];

  // لینک‌های منوی دسکتاپ (بدون سوالات متداول برای چیدمان خلوت‌تر و سریع‌تر)
  const desktopNavLinks = navLinks.filter((link) => link.href !== '/faq');

  useEffect(() => {
    setMounted(true);
  }, []);

  // بستن منوی کشویی کاربر با کلیک بیرون
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 transition-colors duration-300" dir="rtl">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between h-16 sm:h-20 items-center gap-2">
            {/* سمت راست: لوگو + لینک‌های اصلی منو */}
            <div className="flex items-center gap-3 md:gap-5 xl:gap-8 min-w-0">
              {/* لوگو */}
              <Link
                href="/"
                className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer shrink-0"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-green-400/30 blur-xl rounded-full animate-pulse"></div>
                  <Gamepad2 className="w-8 h-8 sm:w-10 sm:h-10 text-green-400 relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                </div>
                <div className="shrink-0">
                  <span className="text-xl sm:text-2xl font-black text-slate-100 block leading-none">
                    گیم‌هاب
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-green-400 font-bold tracking-widest">
                    GAME HUB
                  </span>
                </div>
              </Link>

              {/* منو ناوبری دسکتاپ (بدون سوالات متداول) */}
              <div className="hidden md:flex items-center gap-0.5 lg:gap-1 xl:gap-1.5 flex-wrap">
                {desktopNavLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="relative px-2.5 py-1.5 lg:px-3 lg:py-2 xl:px-4 xl:py-2 text-slate-300 hover:text-white font-bold text-xs lg:text-[13px] xl:text-sm transition-all duration-300 group rounded-xl hover:bg-slate-800/50 shrink-0"
                    >
                      <div className="flex items-center gap-1.5 lg:gap-2">
                        <Icon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-slate-400 group-hover:text-green-400 transition-colors shrink-0" />
                        <span className="whitespace-nowrap">{link.name}</span>
                      </div>
                      <div className="absolute bottom-0 right-2.5 left-2.5 lg:right-3 lg:left-3 h-0.5 bg-green-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right shadow-[0_0_10px_rgba(74,222,128,0.8)]"></div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* سمت چپ: دکمه تغییر تم + بخش کاربری */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 shrink-0">
              {/* دکمه سوییچر تم (Dark / Light) */}
              <button
                onClick={toggleTheme}
                title={isDark ? "تغییر به تم روشن" : "تغییر به تم تاریک"}
                aria-label="تغییر تم"
                className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-green-500/50 flex items-center justify-center text-slate-300 hover:text-green-400 transition-all cursor-pointer shadow-sm active:scale-95 group shrink-0"
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-400 group-hover:-rotate-12 transition-transform" />
                )}
              </button>

              {/* بخش کاربری دسکتاپ و تبلت */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {isLoggedIn && user ? (
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="flex items-center gap-1.5 sm:gap-2.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 hover:border-green-500/50 rounded-xl transition-all duration-300 text-slate-200 cursor-pointer shadow-md group"
                    >
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-green-500/20 border border-green-500/40 flex items-center justify-center text-green-400 group-hover:scale-105 transition-transform shrink-0">
                        <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <div className="text-right hidden sm:block">
                        <span className="text-xs sm:text-sm font-black block text-slate-100 leading-tight truncate max-w-[100px] lg:max-w-[140px]">
                          {user.name || user.username}
                        </span>
                        <span className="text-[10px] text-green-400 font-bold block mt-0.5">
                          {user.role === 'ADMIN' ? 'مدیر سایت' : 'کاربر گیم‌هاب'}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 transition-transform duration-300 mr-0.5 ${
                          userDropdownOpen ? 'rotate-180 text-green-400' : ''
                        }`}
                      />
                    </button>

                    {/* منوی کشویی کاربر */}
                    {userDropdownOpen && (
                      <div className="absolute left-0 mt-2 w-56 sm:w-60 bg-slate-900/95 backdrop-blur-2xl border border-slate-700/80 rounded-2xl shadow-[0_15px_50px_rgba(0,0,0,0.5)] p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                        {/* مشخصات کاربر */}
                        <div className="px-3 py-2.5 border-b border-slate-800 mb-1">
                          <p className="text-[11px] text-slate-400">حساب کاربری</p>
                          <p className="text-sm font-black text-slate-100 truncate mt-0.5">{user.name || user.username}</p>
                          <p className="text-xs text-slate-400 font-mono truncate">{user.email}</p>
                        </div>

                        {/* دکمه پنل کاربری برای همه کاربران */}
                        <Link
                          href="/panel"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 text-slate-300 hover:text-slate-100 hover:bg-slate-800 rounded-xl transition-all text-xs font-bold"
                        >
                          <UserCircle className="w-4 h-4 text-green-400 shrink-0" />
                          <span>پنل کاربری من</span>
                        </Link>

                        {/* دکمه پنل مدیریت سایت مخصوص ادمین */}
                        {user.role === 'ADMIN' && (
                          <Link
                            href="/admin"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-xl transition-all text-xs font-bold my-1"
                          >
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>پنل مدیریت سایت</span>
                          </Link>
                        )}

                        <div className="h-[1px] bg-slate-800 my-1"></div>

                        {/* خروج */}
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all text-xs font-bold cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 shrink-0" />
                          <span>خروج از حساب</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="hidden sm:flex items-center gap-1.5 sm:gap-2">
                    <Link
                      href="/login"
                      className="px-3 py-1.5 sm:px-3.5 sm:py-2 text-slate-300 font-bold hover:text-white hover:bg-slate-800/80 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs sm:text-sm whitespace-nowrap"
                    >
                      <LogIn className="w-4 h-4 text-green-400" />
                      <span>ورود</span>
                    </Link>
                    <Link
                      href="/register"
                      className="px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-black rounded-xl hover:from-green-400 hover:to-emerald-400 transition-all duration-200 shadow-[0_0_20px_rgba(74,222,128,0.3)] text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>ثبت‌نام</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* دکمه منو موبایل و تبلت‌های کوچک */}
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-slate-300 hover:text-green-400 bg-slate-900/80 rounded-xl border border-slate-700/80 focus:outline-none transition-colors shrink-0"
                aria-label="منو"
              >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* خط سبز درخشان زیر نوار */}
        <div className="h-[1px] bg-gradient-to-l from-transparent via-green-500/50 to-transparent shadow-[0_0_10px_rgba(74,222,128,0.3)]"></div>
      </nav>

      {/* منو کشویی موبایل و تبلت */}
      <div
        className={`lg:hidden fixed top-0 right-0 w-80 max-w-[85vw] h-full z-50 shadow-[-10px_0_50px_rgba(0,0,0,0.8)] border-l transform transition-transform duration-300 ease-out flex flex-col justify-between ${
          isDark 
            ? 'bg-slate-950 border-slate-800 text-slate-100' 
            : 'bg-slate-50 border-slate-200 text-slate-800'
        }`}
        style={{
          transform: open ? 'translateX(0)' : 'translateX(100%)',
        }}
        dir="rtl"
      >
        <div className="overflow-y-auto">
          {/* هدر منو موبایل */}
          <div className={`flex items-center justify-between p-4 sm:p-5 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-green-500/10 rounded-xl border border-green-500/20">
                <Gamepad2 className="w-5 h-5 text-green-500" />
              </div>
              <span className="text-base font-black">منوی گیم‌هاب</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                aria-label="تغییر تم"
                className={`w-8 h-8 flex items-center justify-center rounded-xl border transition-colors ${
                  isDark 
                    ? 'bg-slate-900 border-slate-700 text-slate-300' 
                    : 'bg-white border-slate-200 text-slate-700 shadow-sm'
                }`}
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-500" />
                )}
              </button>
              <button
                onClick={() => setOpen(false)}
                className={`w-8 h-8 flex items-center justify-center rounded-xl border transition-colors ${
                  isDark 
                    ? 'bg-slate-800 text-slate-400 hover:text-white border-slate-700' 
                    : 'bg-white text-slate-500 hover:text-slate-900 border-slate-200 shadow-sm'
                }`}
                aria-label="بستن منو"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* اطلاعات کاربر در موبایل در صورت لاگین */}
          {isLoggedIn && user ? (
            <div className={`p-4 border-b flex flex-col gap-2.5 ${
              isDark ? 'border-slate-800 bg-slate-900/60' : 'border-slate-200 bg-white'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/20 border border-green-500/40 flex items-center justify-center text-green-500 shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="flex flex-col truncate">
                  <span className="text-sm font-black truncate">{user.name || user.username}</span>
                  <span className="text-xs text-slate-500 font-mono truncate">{user.email}</span>
                </div>
              </div>

              {/* دکمه‌های پنل‌ها در منوی موبایل */}
              <div className="flex flex-col gap-1.5 mt-1">
                <Link
                  href="/panel"
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl border transition-colors ${
                    isDark 
                      ? 'text-slate-300 hover:text-white bg-slate-800/80 border-slate-700' 
                      : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                  }`}
                >
                  <UserCircle className="w-4 h-4 text-green-500" />
                  <span>پنل کاربری من</span>
                </Link>

                {user.role === 'ADMIN' && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 rounded-xl"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>پنل مدیریت سایت</span>
                  </Link>
                )}
              </div>
            </div>
          ) : null}

          {/* لینک‌های منو موبایل */}
          <div className="flex flex-col gap-1 p-3 sm:p-4">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`group flex items-center gap-3 px-3.5 py-2.5 font-bold text-xs sm:text-sm rounded-xl transition-all duration-200 ${
                    isDark 
                      ? 'text-slate-300 hover:text-white hover:bg-slate-900/80' 
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/70'
                  }`}
                  onClick={() => setOpen(false)}
                >
                  <div className="w-8 h-8 flex items-center justify-center bg-green-500/10 group-hover:bg-green-500/20 rounded-lg transition-all duration-200 border border-green-500/20 group-hover:border-green-500/40 shrink-0">
                    <Icon className="w-4 h-4 text-green-500" />
                  </div>
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* پایین منو موبایل */}
        <div className={`p-4 border-t ${
          isDark ? 'border-slate-800 bg-slate-950/90' : 'border-slate-200 bg-white'
        }`}>
          {isLoggedIn && user ? (
            <button
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="w-full px-4 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 font-bold rounded-xl border border-red-500/30 transition-all flex items-center justify-center gap-2 text-xs cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>خروج از حساب کاربری</span>
            </button>
          ) : (
            <div className="flex flex-col gap-2">
              <Link
                href="/login"
                className={`px-4 py-2.5 font-bold rounded-xl transition-all duration-200 text-center border flex items-center justify-center gap-2 text-xs ${
                  isDark 
                    ? 'bg-slate-900 text-slate-200 hover:text-white hover:bg-slate-800 border-slate-700' 
                    : 'bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200'
                }`}
                onClick={() => setOpen(false)}
              >
                <LogIn className="w-4 h-4 text-green-500" />
                <span>ورود به حساب کاربری</span>
              </Link>
              <Link
                href="/register"
                className="px-4 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-black rounded-xl hover:from-green-400 hover:to-emerald-400 transition-all duration-200 shadow-[0_0_20px_rgba(74,222,128,0.3)] text-center flex items-center justify-center gap-2 text-xs"
                onClick={() => setOpen(false)}
              >
                <UserPlus className="w-4 h-4" />
                <span>ثبت‌نام رایگان</span>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* اورلی تاریک پس‌زمینه در موبایل */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </>
  );
}
