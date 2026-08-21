'use client';

import { ShieldCheck, RefreshCw, ExternalLink, User } from 'lucide-react';
import Link from 'next/link';

export default function AdminHeader({ user, loadAllData, loadingData, isDark }) {
  return (
    <div className={`flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 sm:gap-5 backdrop-blur-2xl border rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 mb-6 sm:mb-8 relative overflow-hidden transition-colors ${
      isDark 
        ? 'bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-950/90 border-slate-800 shadow-[0_0_50px_rgba(74,222,128,0.08)]' 
        : 'bg-white/95 border-slate-200 shadow-sm'
    }`}>
      {/* هاله نورانی پشت هدر */}
      <div className="absolute top-0 right-0 w-48 sm:w-72 h-48 sm:h-72 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* بخش آیکون و خوش‌آمدگویی */}
      <div className="flex items-center gap-3 sm:gap-4 relative z-10">
        <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center text-green-500 shadow-md shrink-0 ${
          isDark 
            ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/40 shadow-[0_0_25px_rgba(74,222,128,0.25)]' 
            : 'bg-emerald-50 border-emerald-300'
        }`}>
          <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" />
        </div>

        <div className="overflow-hidden">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className={`text-base sm:text-2xl lg:text-3xl font-black tracking-tight truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
              پنل مدیریت گیم‌هاب
            </h1>
            <span className={`text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full font-black shrink-0 border ${
              isDark 
                ? 'bg-green-500/20 text-green-400 border-green-500/40' 
                : 'bg-emerald-50 text-emerald-700 border-emerald-300'
            }`}>
              مدیر ارشد
            </span>
          </div>
          <p className={`text-xs sm:text-sm mt-1 leading-relaxed line-clamp-2 sm:line-clamp-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            خوش آمدید <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{user?.name || user?.username}</span> | مدیریت کامل کاتالوگ، کاربران و دیدگاه‌ها
          </p>
        </div>
      </div>

      {/* دکمه‌های اکشن بالا */}
      <div className={`flex items-center gap-2 sm:gap-3 relative z-10 pt-2 md:pt-0 border-t md:border-t-0 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
        <button
          onClick={loadAllData}
          disabled={loadingData}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl sm:rounded-2xl text-xs font-bold transition-all cursor-pointer border disabled:opacity-60 shrink-0 ${
            isDark 
              ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border-slate-700' 
              : 'bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-300 shadow-sm'
          }`}
        >
          <RefreshCw className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${loadingData ? 'animate-spin text-green-500' : ''}`} />
          <span>به‌روزرسانی داده‌ها</span>
        </button>

        <Link
          href="/"
          target="_blank"
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl sm:rounded-2xl text-xs font-bold transition-all text-center shrink-0 border ${
            isDark 
              ? 'bg-green-500/10 hover:bg-green-500/20 text-green-400 border-green-500/30 shadow-[0_0_15px_rgba(74,222,128,0.1)]' 
              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-300 shadow-sm'
          }`}
        >
          <span>مشاهده سایت</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
