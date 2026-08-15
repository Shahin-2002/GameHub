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
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const { user, isLoggedIn, logout } = useAuth();

  const navLinks = [
    { name: 'خانه', href: '/', icon: Home },
    { name: 'بازی‌ها', href: '/games', icon: Library },
    { name: 'بازی‌های کرک شده', href: '/cracked-games', icon: Gamepad2 },
    { name: 'مقاله‌ها', href: '/articles', icon: FileText },
    { name: 'درخواست بازی', href: '/request-game', icon: Send },
    { name: 'درباره ما', href: '/aboutus', icon: Info },
    { name: 'سوالات متداول', href: '/faq', icon: HelpCircle },
  ];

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
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800/80" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* سمت راست: لوگو + لینک‌های اصلی منو */}
            <div className="flex items-center gap-8">
              {/* لوگو */}
              <Link
                href="/"
                className="flex items-center gap-3 group cursor-pointer"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-green-400/30 blur-xl rounded-full animate-pulse"></div>
                  <Gamepad2 className="w-10 h-10 text-green-400 relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                </div>
                <div>
                  <span className="text-2xl font-black text-white block leading-none">
                    گیم‌هاب
                  </span>
                  <span className="text-[10px] text-green-400 font-semibold tracking-widest">
                    GAME HUB
                  </span>
                </div>
              </Link>

              {/* منو ناوبری دسکتاپ */}
              <div className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="relative px-4 py-2 text-gray-300 hover:text-white font-bold text-sm transition-all duration-300 group rounded-xl hover:bg-gray-900/60"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-gray-400 group-hover:text-green-400 transition-colors" />
                        <span>{link.name}</span>
                      </div>
                      <div className="absolute bottom-0 right-3 left-3 h-0.5 bg-green-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right shadow-[0_0_10px_rgba(74,222,128,0.8)]"></div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* سمت چپ: نام کاربر لاگین شده یا دکمه‌های ورود/ثبت‌نام */}
            <div className="flex items-center gap-3">
              {/* بخش کاربری دسکتاپ */}
              <div className="hidden md:flex items-center gap-2">
                {isLoggedIn && user ? (
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="flex items-center gap-2.5 px-3.5 py-2 bg-gray-900/90 hover:bg-gray-800/90 border border-green-500/30 hover:border-green-400/60 rounded-xl transition-all duration-300 text-white cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.1)] group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-green-500/20 border border-green-500/40 flex items-center justify-center text-green-400 group-hover:scale-105 transition-transform">
                        <User className="w-4 h-4" />
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold block text-white leading-tight">
                          {user.name || user.username}
                        </span>
                        <span className="text-[10px] text-green-400 font-semibold block">
                          {user.role === 'ADMIN' ? 'مدیر سایت' : 'کاربر گیم‌هاب'}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-400 transition-transform duration-300 mr-1 ${
                          userDropdownOpen ? 'rotate-180 text-green-400' : ''
                        }`}
                      />
                    </button>

                    {/* منوی کشویی کاربر */}
                    {userDropdownOpen && (
                      <div className="absolute left-0 mt-2 w-60 bg-gray-950/95 backdrop-blur-xl border border-green-500/20 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                        {/* مشخصات کاربر */}
                        <div className="px-3 py-2.5 border-b border-gray-800/80 mb-1">
                          <p className="text-[11px] text-gray-400">حساب کاربری</p>
                          <p className="text-sm font-bold text-white truncate mt-0.5">{user.name || user.username}</p>
                          <p className="text-xs text-gray-400 font-mono truncate">{user.email}</p>
                        </div>

                        {/* دکمه پنل کاربری برای همه کاربران */}
                        <Link
                          href="/panel"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900 rounded-xl transition-all text-xs font-bold"
                        >
                          <UserCircle className="w-4 h-4 text-green-400" />
                          <span>پنل کاربری من</span>
                        </Link>

                        {/* دکمه پنل مدیریت سایت مخصوص ادمین */}
                        {user.role === 'ADMIN' && (
                          <Link
                            href="/admin"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-xl transition-all text-xs font-bold my-1"
                          >
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            <span>پنل مدیریت سایت</span>
                          </Link>
                        )}

                        <div className="h-[1px] bg-gray-800/80 my-1"></div>

                        {/* خروج */}
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all text-xs font-bold cursor-pointer"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>خروج از حساب</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="px-4 py-2 text-gray-300 font-bold hover:text-white hover:bg-gray-900/60 rounded-xl transition-all duration-300 flex items-center gap-2 text-sm"
                    >
                      <LogIn className="w-4 h-4 text-green-400" />
                      <span>ورود</span>
                    </Link>
                    <Link
                      href="/register"
                      className="px-5 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-black rounded-xl hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:shadow-[0_0_25px_rgba(74,222,128,0.5)] text-sm flex items-center gap-2"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>ثبت‌نام</span>
                    </Link>
                  </>
                )}
              </div>

              {/* دکمه منو موبایل */}
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden relative w-11 h-11 flex items-center justify-center text-gray-300 hover:text-green-400 bg-gray-900/60 rounded-xl border border-gray-800 focus:outline-none transition-colors"
                aria-label="منو"
              >
                {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* خط سبز درخشان زیر نوار */}
        <div className="h-[1px] bg-gradient-to-l from-transparent via-green-500/50 to-transparent shadow-[0_0_10px_rgba(74,222,128,0.3)]"></div>
      </nav>

      {/* منو موبایل */}
      <div
        className={`md:hidden fixed top-0 right-0 w-80 h-full bg-gray-950 z-50 shadow-[-10px_0_50px_rgba(0,0,0,0.8)] border-l border-gray-800/80 transform transition-transform duration-300 ease-out flex flex-col justify-between ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        dir="rtl"
      >
        <div>
          {/* هدر منو موبایل */}
          <div className="flex items-center justify-between p-5 border-b border-gray-800">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-xl border border-green-500/20">
                <Gamepad2 className="w-6 h-6 text-green-400" />
              </div>
              <span className="text-lg font-black text-white">منوی ناوبری</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-900 text-gray-400 hover:text-white border border-gray-800"
              aria-label="بستن منو"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* اطلاعات کاربر در موبایل در صورت لاگین */}
          {isLoggedIn && user && (
            <div className="p-4 border-b border-gray-800 bg-gray-900/40 flex flex-col gap-2.5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/20 border border-green-500/40 flex items-center justify-center text-green-400">
                  <User className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white">{user.name || user.username}</span>
                  <span className="text-xs text-gray-400 font-mono truncate">{user.email}</span>
                </div>
              </div>

              {/* دکمه‌های پنل‌ها در منوی موبایل */}
              <div className="flex flex-col gap-1.5 mt-1">
                <Link
                  href="/panel"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-gray-300 hover:text-white bg-gray-900/80 rounded-xl border border-gray-800"
                >
                  <UserCircle className="w-4 h-4 text-green-400" />
                  <span>پنل کاربری من</span>
                </Link>

                {user.role === 'ADMIN' && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>پنل مدیریت سایت</span>
                  </Link>
                )}
              </div>
            </div>
          )}

          {/* لینک‌های منو موبایل */}
          <div className="flex flex-col gap-1.5 p-4">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="group flex items-center gap-3.5 px-4 py-3 text-gray-300 font-bold text-sm hover:text-white hover:bg-gray-900/80 rounded-xl transition-all duration-200"
                  onClick={() => setOpen(false)}
                >
                  <div className="w-9 h-9 flex items-center justify-center bg-green-500/10 group-hover:bg-green-500/20 rounded-lg transition-all duration-200 border border-green-500/20 group-hover:border-green-400/50">
                    <Icon className="w-4 h-4 text-green-400" />
                  </div>
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* پایین منو موبایل */}
        <div className="p-4 border-t border-gray-800/80 bg-gray-950/80">
          {isLoggedIn && user ? (
            <button
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="w-full px-4 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold rounded-xl border border-red-500/30 transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>خروج از حساب کاربری</span>
            </button>
          ) : (
            <div className="flex flex-col gap-2.5">
              <Link
                href="/login"
                className="px-4 py-3 bg-gray-900 text-gray-300 hover:text-white font-bold rounded-xl hover:bg-gray-800 transition-all duration-200 text-center border border-gray-800 flex items-center justify-center gap-2 text-sm"
                onClick={() => setOpen(false)}
              >
                <LogIn className="w-4 h-4 text-green-400" />
                <span>ورود به حساب کاربری</span>
              </Link>
              <Link
                href="/register"
                className="px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-black rounded-xl hover:from-green-400 hover:to-emerald-400 transition-all duration-200 shadow-[0_0_20px_rgba(74,222,128,0.3)] text-center flex items-center justify-center gap-2 text-sm"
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
          className="md:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </>
  );
}
