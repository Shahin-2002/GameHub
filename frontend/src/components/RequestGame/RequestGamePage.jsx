'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Gamepad2,
  Send,
  Sparkles,
  Layers,
  FileText,
  Monitor,
  Flame,
  CheckCircle2,
  ThumbsUp,
  Clock,
  Search,
  Loader2,
  HelpCircle,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { showSuccessAlert, showErrorAlert, showToast } from '@/utils/swal';

export default function RequestGamePage() {
  const { user, isLoggedIn } = useAuth();
  const { isDark } = useTheme();

  const [gameTitle, setGameTitle] = useState('');
  const [platform, setPlatform] = useState('PC');
  const [requestType, setRequestType] = useState('review');
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // فهرست درخواست‌های دریافت شده از دیتابیس
  const [requestsList, setRequestsList] = useState([]);
  const [isLoadingRequests, setIsLoadingRequests] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

  const platforms = [
    { id: 'PC', label: 'کامپیوتر (PC)' },
    { id: 'PS5', label: 'PlayStation 5' },
    { id: 'PS4', label: 'PlayStation 4' },
    { id: 'Xbox', label: 'Xbox Series X/S' },
    { id: 'Switch', label: 'Nintendo Switch' },
    { id: 'Mobile', label: 'موبایل (iOS/Android)' },
  ];

  const requestTypes = [
    { id: 'review', label: 'نقد و بررسی کامل تخصصی' },
    { id: 'specs', label: 'سیستم مورد نیاز و بنچمارک سخت‌افزار' },
    { id: 'guide', label: 'راهنمای مراحل و ترفندهای بازی' },
    { id: 'crack', label: 'بررسی وضعیت کرک و دانلود' },
  ];

  // دریافت لیست درخواست‌ها از بک‌اند
  const fetchRequests = useCallback(async () => {
    try {
      setIsLoadingRequests(true);
      const res = await fetch(`${API_URL}/game-requests`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setRequestsList(Array.isArray(data) ? data : []);
      }
    } catch {
      // ادامه در صورت قطعی موقت
    } finally {
      setIsLoadingRequests(false);
    }
  }, [API_URL]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  // هندلر لایک و رای دادن
  const handleVote = async (requestId) => {
    if (!isLoggedIn) {
      showErrorAlert(
        'ورود به حساب الزامی است',
        'برای رای دادن یا لغو رای به درخواست‌های بازی، لطفاً ابتدا وارد حساب کاربری خود شوید.'
      );
      return;
    }

    try {
      const res = await fetch(`${API_URL}/game-requests/${requestId}/vote`, {
        method: 'PUT',
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        showToast('success', data.message || 'رای شما ثبت شد!');
        setRequestsList((prev) =>
          prev.map((item) =>
            item._id === requestId
              ? { ...item, votes: data.votes, voters: data.voters || item.voters }
              : item
          )
        );
      } else {
        showErrorAlert('خطا', data.message || 'خطا در ثبت رای');
      }
    } catch {
      showErrorAlert('خطا', 'خطای شبکه در ثبت رای');
    }
  };

  // ارسال فرم ثبت درخواست جدید
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!gameTitle.trim()) {
      showErrorAlert('خطای ورودی', 'لطفاً نام بازی مورد نظر خود را وارد کنید.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/game-requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          title: gameTitle.trim(),
          platform,
          requestType,
          email: isLoggedIn && user?.email ? user.email : email,
          description: description.trim(),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        showSuccessAlert(
          'درخواست شما ثبت شد!',
          `درخواست بررسی بازی "${gameTitle}" با موفقیت در دیتابیس گیم‌هاب ثبت گردید و در پنل مدیریت قرار گرفت.`,
          'بسیار عالی'
        );

        setGameTitle('');
        setDescription('');
        fetchRequests();
      } else {
        showErrorAlert('خطا در ثبت', data.message || 'خطایی رخ داد.');
      }
    } catch {
      showErrorAlert('خطا', 'خطای شبکه در ارتباط با سرور.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return (
          <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${
            isDark 
              ? 'bg-green-500/15 text-green-400 border-green-500/30' 
              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
          }`}>
            تکمیل و منتشر شد
          </span>
        );
      case 'in-progress':
        return (
          <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${
            isDark 
              ? 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30' 
              : 'bg-amber-50 text-amber-700 border-amber-200'
          }`}>
            در حال نگارش
          </span>
        );
      case 'rejected':
        return (
          <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${
            isDark 
              ? 'bg-red-500/15 text-red-400 border-red-500/30' 
              : 'bg-rose-50 text-rose-700 border-rose-200'
          }`}>
            رد شده
          </span>
        );
      default:
        return (
          <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${
            isDark 
              ? 'bg-slate-800 text-slate-300 border-slate-700' 
              : 'bg-slate-100 text-slate-700 border-slate-200'
          }`}>
            در صف بررسی
          </span>
        );
    }
  };

  return (
    <div className={`min-h-screen bg-transparent relative ${isDark ? 'text-slate-100' : 'text-slate-800'}`} dir="rtl">
      {/* دکوراسیون پس‌زمینه نئونی */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-cyber-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-green-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-20 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* هدر صفحه */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-green-400/30 blur-xl rounded-full animate-pulse"></div>
              <Gamepad2 className="w-10 h-10 text-green-500 relative z-10" />
            </div>
          </div>
          <h1 className={`text-4xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight ${
            isDark 
              ? 'bg-gradient-to-l from-white via-green-100 to-white bg-clip-text text-transparent' 
              : 'text-slate-900'
          }`}>
            درخواست بررسی بازی
          </h1>
          <p className={`text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            بازی مورد نظرت رو هنوز توی گیم‌هاب پیدا نکردی؟ فرم زیر رو پر کن تا تیم ما در سریع‌ترین زمان ممکن نقد، مشخصات و راهنمای اون رو آماده کنه!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ستون فرم ارسال درخواست */}
          <div className={`lg:col-span-7 backdrop-blur-xl border rounded-3xl p-6 sm:p-8 shadow-lg transition-colors ${
            isDark 
              ? 'bg-slate-900/80 border-slate-800' 
              : 'bg-white/95 border-slate-200 shadow-sm'
          }`}>
            <div className={`flex items-center gap-3 mb-6 pb-4 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <Sparkles className="w-6 h-6 text-green-500" />
              <h2 className={`text-xl sm:text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>ثبت درخواست جدید</h2>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* نام بازی */}
              <div>
                <label className={`block text-xs sm:text-sm font-bold mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  نام بازی (انگلیسی یا فارسی) <span className="text-red-500">*</span>
                </label>
                <div className="relative group">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-500 transition-colors">
                    <Gamepad2 className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    value={gameTitle}
                    onChange={(e) => setGameTitle(e.target.value)}
                    placeholder="مثال: Resident Evil 4 Remake یا سایبرپانک"
                    className={`w-full pr-12 pl-4 py-3 rounded-xl border focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 text-sm transition-all duration-300 ${
                      isDark 
                        ? 'bg-slate-950/80 text-white border-slate-800 placeholder-slate-500' 
                        : 'bg-slate-50 text-slate-900 border-slate-200 placeholder-slate-400'
                    }`}
                    required
                  />
                </div>
              </div>

              {/* پلتفرم */}
              <div>
                <label className={`block text-xs sm:text-sm font-bold mb-2.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  پلتفرم مورد نظر:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {platforms.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPlatform(p.id)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 border cursor-pointer text-center ${
                        platform === p.id
                          ? 'bg-green-500/20 text-green-500 border-green-500/60 shadow-[0_0_15px_rgba(74,222,128,0.2)] font-black'
                          : isDark
                          ? 'bg-slate-950/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* نوع بررسی درخواستی */}
              <div>
                <label className={`block text-xs sm:text-sm font-bold mb-2.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  چه نوع محتوایی برات اولویت داره؟
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {requestTypes.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setRequestType(t.id)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 border cursor-pointer text-right flex items-center gap-2 ${
                        requestType === t.id
                          ? 'bg-green-500/20 text-green-500 border-green-500/60 font-black'
                          : isDark
                          ? 'bg-slate-950/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${
                          requestType === t.id ? 'bg-green-500 shadow-[0_0_8px_#4ade80]' : 'bg-slate-400'
                        }`}
                      ></div>
                      <span>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ایمیل کاربر (جهت اطلاع‌رسانی) */}
              <div>
                <label className={`block text-xs sm:text-sm font-bold mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  ایمیل شما (جهت اطلاع‌رسانی بعد از انتشار مطلب)
                </label>
                <input
                  type="email"
                  value={isLoggedIn && user?.email ? user.email : email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoggedIn && !!user?.email}
                  placeholder="ایمیل شما (اختیاری)"
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 text-sm transition-all duration-300 disabled:opacity-60 ${
                    isDark 
                      ? 'bg-slate-950/80 text-white border-slate-800 placeholder-slate-500' 
                      : 'bg-slate-50 text-slate-900 border-slate-200 placeholder-slate-400'
                  }`}
                />
              </div>

              {/* توضیحات تکمیلی */}
              <div>
                <label className={`block text-xs sm:text-sm font-bold mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  توضیحات یا نکته خاص (اختیاری)
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="مثلاً: نسخه دیلاکس بررسی بشه، یا تست روی گرافیک‌های میان‌رده برام مهمه..."
                  className={`w-full p-3.5 rounded-xl border focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 text-sm transition-all duration-300 resize-none ${
                    isDark 
                      ? 'bg-slate-950/80 text-white border-slate-800 placeholder-slate-500' 
                      : 'bg-slate-50 text-slate-900 border-slate-200 placeholder-slate-400'
                  }`}
                ></textarea>
              </div>

              {/* دکمه ارسال */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="relative mt-2 w-full bg-gradient-to-r cursor-pointer from-green-500 to-emerald-500 text-black py-3.5 rounded-xl font-black text-sm sm:text-base hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(74,222,128,0.3)] hover:shadow-[0_0_40px_rgba(74,222,128,0.5)] active:scale-[0.98] disabled:opacity-60"
              >
                <div className="flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>در حال ارسال درخواست...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>ارسال درخواست بررسی</span>
                    </>
                  )}
                </div>
              </button>
            </form>
          </div>

          {/* ستون درخواست‌های محبوب جامعه گیمرها */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className={`backdrop-blur-xl border rounded-3xl p-6 shadow-md transition-colors ${
              isDark 
                ? 'bg-slate-900/80 border-slate-800' 
                : 'bg-white/95 border-slate-200'
            }`}>
              <div className={`flex items-center justify-between mb-5 pb-3 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className="flex items-center gap-2.5">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <h3 className={`text-lg font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>درخواست‌های پرطرفدار</h3>
                </div>
                <button
                  onClick={fetchRequests}
                  className={`p-1.5 transition-colors cursor-pointer rounded-lg ${
                    isDark ? 'text-slate-400 hover:text-green-400 hover:bg-slate-800' : 'text-slate-500 hover:text-green-600 hover:bg-slate-100'
                  }`}
                  title="تازه‌سازی لیست"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoadingRequests ? 'animate-spin text-green-500' : ''}`} />
                </button>
              </div>

              <div className="flex flex-col gap-3 max-h-[480px] overflow-y-auto pr-1">
                {isLoadingRequests && (
                  <div className="p-8 text-center flex flex-col items-center gap-2 text-slate-400">
                    <Loader2 className="w-6 h-6 animate-spin text-green-500" />
                    <span className="text-xs">در حال بارگذاری درخواست‌ها...</span>
                  </div>
                )}

                {!isLoadingRequests && requestsList.length === 0 && (
                  <div className="p-8 text-center text-slate-500 text-xs">
                    هنوز درخواستی ثبت نشده است. اولین نفری باشید که بازی دلخواهتان را درخواست می‌دهید!
                  </div>
                )}

                {!isLoadingRequests &&
                  requestsList.map((req) => {
                    const currentUserId = user?._id || user?.id;
                    const hasVoted = Boolean(
                      currentUserId &&
                        Array.isArray(req.voters) &&
                        req.voters.some((v) => (v._id || v).toString() === currentUserId.toString())
                    );

                    return (
                      <div
                        key={req._id}
                        className={`p-3.5 rounded-2xl flex items-center justify-between gap-3 border transition-all ${
                          isDark 
                            ? 'bg-slate-950/70 border-slate-800/80 hover:border-slate-700' 
                            : 'bg-slate-50 border-slate-200 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col gap-1 overflow-hidden">
                          <div className="flex items-center gap-2">
                            <span className={`font-bold text-sm truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>{req.title}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-md shrink-0 border font-bold ${
                              isDark 
                                ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                                : 'bg-green-50 text-green-700 border-green-200'
                            }`}>
                              {req.platform}
                            </span>
                          </div>
                          <div className={`flex items-center gap-2 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            <span className="truncate">{req.requestTypeLabel || req.requestType}</span>
                            <span>•</span>
                            {getStatusBadge(req.status)}
                          </div>
                        </div>

                        <button
                          onClick={() => handleVote(req._id)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer border active:scale-95 ${
                            hasVoted
                              ? 'bg-green-500/20 text-green-500 border-green-500/50 shadow-[0_0_12px_rgba(74,222,128,0.2)] font-black'
                              : isDark
                              ? 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border-slate-800'
                              : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-100 border-slate-300 shadow-sm'
                          }`}
                          title={hasVoted ? 'برای لغو رای کلیک کنید' : 'رای دادن به این درخواست'}
                        >
                          <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted ? 'text-green-500 fill-green-500/20' : 'text-slate-400'}`} />
                          <span className={`font-mono ${hasVoted ? 'text-green-500 font-black' : isDark ? 'text-white' : 'text-slate-900'}`}>
                            {req.votes ?? 0}
                          </span>
                        </button>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* کارت راهنما (روند بررسی درخواست‌ها) */}
            <div className={`backdrop-blur-xl border rounded-3xl p-6 transition-colors shadow-sm ${
              isDark 
                ? 'bg-gradient-to-br from-green-500/10 via-slate-900/60 to-emerald-500/10 border-green-500/20' 
                : 'bg-gradient-to-br from-emerald-50/90 via-white to-green-50/90 border-emerald-200 text-slate-800'
            }`}>
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-black text-sm mb-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>روند بررسی درخواست‌ها</span>
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                درخواست‌هایی که بیشترین رای رو از طرف کاربران بگیرند، در اولویت هفتگی تیم نقد و بررسی گیم‌هاب قرار می‌گیرند.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
