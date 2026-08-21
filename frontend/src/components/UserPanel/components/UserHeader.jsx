'use client';

import { ShieldCheck, Calendar, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function UserHeader({ user, logout, avatar, isDark }) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
      {/* آواتار و مشخصات */}
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 text-center sm:text-right w-full md:w-auto">
        <div className="relative group shrink-0">
          <div className="absolute inset-0 bg-green-400/30 blur-xl rounded-2xl group-hover:bg-green-400/50 transition-all"></div>
          <div className={`w-16 h-16 sm:w-24 sm:h-24 rounded-2xl border-2 flex items-center justify-center text-3xl sm:text-5xl shadow-md relative z-10 ${isDark
              ? 'bg-slate-900 border-green-500/50 shadow-[0_0_25px_rgba(74,222,128,0.2)]'
              : 'bg-slate-100 border-green-500 shadow-sm'
            }`}>
            {avatar || '🎮'}
          </div>
        </div>

        <div className="w-full">
          <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-start mb-1.5">
            <h1 className={`text-lg sm:text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{user?.name || user?.username}</h1>
            {user?.role === 'ADMIN' ? (
              <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold flex items-center gap-1 border ${isDark
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-300'
                }`}>
                <ShieldCheck className="w-3.5 h-3.5" />
                مدیر سایت
              </span>
            ) : (
              <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold border ${isDark
                  ? 'bg-green-500/15 text-green-400 border-green-500/30'
                  : 'bg-green-50 text-green-700 border-green-300'
                }`}>
                گیمر گیم‌هاب
              </span>
            )}
          </div>
          <p className={`text-xs sm:text-sm font-mono break-all ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {user?.email} • @{user?.username}
          </p>
          <div className={`flex items-center gap-4 text-xs mt-2 justify-center sm:justify-start ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-green-500 shrink-0" />
              عضویت: {new Date(user?.createdAt || Date.now()).toLocaleDateString('fa-IR')}
            </span>
          </div>
        </div>
      </div>

      {/* دکمه‌های کنترلی */}
      <div className="flex items-center gap-2.5 sm:gap-3 w-full md:w-auto justify-center sm:justify-end">
        {user?.role === 'ADMIN' && (
          <Link
            href="/admin"
            className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 sm:gap-2 border ${isDark
                ? 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200 shadow-sm'
              }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span className="truncate">پنل مدیریت</span>
          </Link>
        )}

        <button
          onClick={logout}
          className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer border ${isDark
              ? 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border-rose-500/30'
              : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200 shadow-sm'
            }`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>خروج</span>
        </button>
      </div>
    </div>
  );
}
