'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Users,
  Eye,
  Calendar,
  Compass,
  ArrowUpRight,
  RefreshCw,
  Globe,
  Flame,
  Clock,
  UserCheck,
  ExternalLink,
} from 'lucide-react';

export default function AdminAnalyticsTab() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

  const fetchStats = async () => {
    try {
      setRefreshing(true);
      const res = await fetch(`${API_URL}/analytics/stats`, {
        credentials: 'include',
      });
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch {
      // ادامه
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-400">
        <RefreshCw className="w-8 h-8 text-green-400 animate-spin" />
        <span className="text-sm font-bold">در حال پردازش و استخراج آمار ترافیک...</span>
      </div>
    );
  }

  const summary = data?.summary || {
    totalVisits: 0,
    todayVisits: 0,
    yesterdayVisits: 0,
    totalUniqueIps: 0,
    todayUniqueIps: 0,
  };

  const topPages = data?.topPages || [];
  const dailyTrend = data?.dailyTrend || [];
  const recentHits = data?.recentHits || [];

  // بیشترین مقدار برای محاسبه ارتفاع بار چارت
  const maxTrend = Math.max(...dailyTrend.map((d) => d.visits), 1);

  return (
    <div className="flex flex-col gap-5 sm:gap-8 animate-in fade-in duration-300">
      {/* هدر بخش همراه با دکمه تازه‌سازی */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/40 p-4 rounded-2xl border border-slate-800">
        <div>
          <h2 className="text-lg sm:text-2xl font-black text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 shrink-0" />
            <span>تحلیل ترافیک و آمار بازدیدهای زنده</span>
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
            آمار تفکیکی و مستمر از ترافیک واقعی، صفحات پربازدید و کاربران
          </p>
        </div>
        <button
          onClick={fetchStats}
          disabled={refreshing}
          className="self-start sm:self-auto flex items-center justify-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-green-500/40 rounded-xl text-xs font-bold transition-all cursor-pointer active:scale-95 disabled:opacity-50 w-full sm:w-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-green-400 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'در حال دریافت...' : 'بروزرسانی آمار'}</span>
        </button>
      </div>

      {/* کارت‌های آماری کلیدی */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* ۱. بازدید امروز */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 relative overflow-hidden group hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] transition-all flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/10 rounded-full blur-2xl group-hover:bg-green-500/20 transition-all"></div>
          <div>
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <span className="text-slate-400 text-[11px] sm:text-xs font-bold">امروز</span>
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shrink-0">
                <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </div>
            <div className="text-xl sm:text-3xl font-black text-white mb-1 font-mono tracking-tight">
              {summary.todayVisits.toLocaleString('fa-IR')}
            </div>
          </div>
          <p className="text-[10px] sm:text-[11px] text-green-400 font-bold truncate">
            {summary.todayUniqueIps.toLocaleString('fa-IR')} آی‌پی یکتا
          </p>
        </div>

        {/* ۲. بازدید دیروز */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 relative overflow-hidden group hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all"></div>
          <div>
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <span className="text-slate-400 text-[11px] sm:text-xs font-bold">دیروز</span>
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </div>
            <div className="text-xl sm:text-3xl font-black text-white mb-1 font-mono tracking-tight">
              {summary.yesterdayVisits.toLocaleString('fa-IR')}
            </div>
          </div>
          <p className="text-[10px] sm:text-[11px] text-blue-400 font-bold truncate">
            آمار ۲۴ ساعت گذشته
          </p>
        </div>

        {/* ۳. کل بازدیدها */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 relative overflow-hidden group hover:border-amber-500/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] transition-all flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all"></div>
          <div>
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <span className="text-slate-400 text-[11px] sm:text-xs font-bold">کل بازدیدها</span>
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </div>
            <div className="text-xl sm:text-3xl font-black text-white mb-1 font-mono tracking-tight">
              {summary.totalVisits.toLocaleString('fa-IR')}
            </div>
          </div>
          <p className="text-[10px] sm:text-[11px] text-amber-400 font-bold truncate">
            مجموع از ابتدا
          </p>
        </div>

        {/* ۴. بازدیدکنندگان یکتا */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 relative overflow-hidden group hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all"></div>
          <div>
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <span className="text-slate-400 text-[11px] sm:text-xs font-bold">کاربران یکتا</span>
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                <Users className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </div>
            <div className="text-xl sm:text-3xl font-black text-white mb-1 font-mono tracking-tight">
              {summary.totalUniqueIps.toLocaleString('fa-IR')}
            </div>
          </div>
          <p className="text-[10px] sm:text-[11px] text-purple-400 font-bold truncate">
            مخاطبان منحصر‌به‌فرد
          </p>
        </div>
      </div>

      {/* نمودار میله‌ای روند بازدید ۷ روز اخیر */}
      <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="flex items-center gap-2">
            <div className="p-1.5 sm:p-2 bg-green-500/10 rounded-xl border border-green-500/20 text-green-400">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h3 className="text-sm sm:text-lg font-black text-white">روند ترافیک در ۷ روز گذشته</h3>
          </div>
          <span className="text-[10px] sm:text-xs text-slate-400 font-mono">روزانه</span>
        </div>

        <div className="overflow-x-auto pb-2 scrollbar-none">
          <div className="grid grid-cols-7 gap-1.5 sm:gap-4 items-end h-40 sm:h-48 pt-6 pb-2 border-b border-slate-800 min-w-[300px]">
            {dailyTrend.map((item, idx) => {
              const heightPercent = Math.max(Math.round((item.visits / maxTrend) * 100), 8);
              const dateLabel = item.date.slice(5); // MM-DD

              return (
                <div key={idx} className="flex flex-col items-center gap-1.5 sm:gap-2 h-full justify-end group">
                  <span className="text-[9px] sm:text-xs text-slate-300 font-mono font-bold group-hover:text-green-400 transition-colors">
                    {item.visits}
                  </span>
                  <div className="w-full max-w-[28px] sm:max-w-[42px] bg-slate-800 rounded-t-lg sm:rounded-t-xl overflow-hidden h-full flex items-end">
                    <div
                      style={{ height: `${heightPercent}%` }}
                      className="w-full bg-gradient-to-t from-emerald-600 via-green-500 to-green-400 rounded-t-lg sm:rounded-t-xl group-hover:from-emerald-500 group-hover:to-green-300 transition-all duration-500 shadow-[0_0_15px_rgba(74,222,128,0.3)]"
                    ></div>
                  </div>
                  <span className="text-[9px] sm:text-xs text-slate-400 font-mono mt-1">
                    {dateLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* دو ستونه: پربازدیدترین صفحات + آخرین رویدادهای زنده */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* ۱. پربازدیدترین صفحات */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="p-1.5 sm:p-2 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400">
                  <Flame className="w-4 h-4" />
                </div>
                <h3 className="text-sm sm:text-base font-black text-white">محبوب‌ترین صفحات سایت</h3>
              </div>
              <span className="text-[10px] sm:text-xs text-slate-500 font-mono">
                {topPages.length} صفحه
              </span>
            </div>

            {/* کانتینر اسکرول‌خور با ارتفاع محدود */}
            <div className="max-h-[340px] sm:max-h-[380px] overflow-y-auto pl-1.5 scrollbar-thin">
              <div className="divide-y divide-slate-800/80">
                {topPages.length === 0 ? (
                  <p className="text-xs text-slate-500 py-12 text-center">هنوز بازدیدی ثبت نشده است.</p>
                ) : (
                  topPages.map((page, idx) => (
                    <div key={idx} className="py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3 text-xs group">
                      <Link
                        href={page.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`مشاهده صفحه ${page.path}`}
                        className="flex items-center gap-2 min-w-0 flex-1 hover:text-green-400 transition-colors"
                      >
                        <span className="w-5 h-5 rounded-md bg-slate-800 text-slate-400 font-mono font-bold flex items-center justify-center text-[10px] shrink-0 group-hover:bg-green-500/20 group-hover:text-green-400 transition-colors">
                          {idx + 1}
                        </span>
                        <span className="font-mono text-slate-200 group-hover:text-green-400 truncate dir-ltr text-right text-[11px] sm:text-xs flex items-center gap-1.5 underline-offset-4 group-hover:underline">
                          <span>{page.path}</span>
                          <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 text-green-400" />
                        </span>
                      </Link>
                      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
                        <span className="hidden sm:inline text-slate-400 text-[11px]">
                          {page.uniqueCount} کاربر
                        </span>
                        <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 font-mono font-bold text-[10px] sm:text-xs shadow-[0_0_10px_rgba(74,222,128,0.1)]">
                          {page.count} بازدید
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ۲. لاگ زنده آخرین بازدیدها */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="p-1.5 sm:p-2 bg-blue-500/10 rounded-xl border border-blue-500/20 text-blue-400">
                  <Globe className="w-4 h-4" />
                </div>
                <h3 className="text-sm sm:text-base font-black text-white">آخرین رویدادهای زنده (Live Hits)</h3>
              </div>
              <span className="text-[10px] sm:text-xs text-slate-500 font-mono">
                {recentHits.length} رویداد اخیر
              </span>
            </div>

            {/* کانتینر اسکرول‌خور با ارتفاع محدود */}
            <div className="max-h-[340px] sm:max-h-[380px] overflow-y-auto pl-1.5 scrollbar-thin">
              <div className="divide-y divide-slate-800/80">
                {recentHits.length === 0 ? (
                  <p className="text-xs text-slate-500 py-12 text-center">هنوز بازدیدی ثبت نشده است.</p>
                ) : (
                  recentHits.map((hit, idx) => {
                    const time = new Date(hit.createdAt).toLocaleTimeString('fa-IR', {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    });

                    return (
                      <div key={idx} className="py-2 sm:py-2.5 flex items-center justify-between gap-2 text-xs group">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          {hit.userId ? (
                            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                              <UserCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            </div>
                          ) : (
                            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-slate-800 text-slate-400 flex items-center justify-center shrink-0">
                              <Globe className="w-3.5 h-3.5" />
                            </div>
                          )}
                          <div className="truncate flex-1">
                            <Link
                              href={hit.path}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-slate-300 group-hover:text-green-400 block truncate dir-ltr text-right text-[11px] sm:text-xs transition-colors hover:underline"
                            >
                              {hit.path}
                            </Link>
                            <span className="text-[9px] sm:text-[10px] text-slate-500 truncate block">
                              {hit.userId ? hit.userId.name || hit.userId.username : `IP: ${hit.ip}`}
                            </span>
                          </div>
                        </div>
                        <span className="text-[10px] sm:text-[11px] text-slate-400 font-mono shrink-0">
                          {time}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
