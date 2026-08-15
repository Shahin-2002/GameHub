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
import { showSuccessAlert, showErrorAlert, showToast } from '@/utils/swal';

export default function RequestGamePage() {
  const { user, isLoggedIn } = useAuth();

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
        return <span className="text-[10px] px-2 py-0.5 bg-green-500/15 text-green-400 border border-green-500/30 rounded-md font-bold">تکمیل و منتشر شد</span>;
      case 'in-progress':
        return <span className="text-[10px] px-2 py-0.5 bg-yellow-500/15 text-yellow-400 border border-yellow-500/30 rounded-md font-bold">در حال نگارش</span>;
      case 'rejected':
        return <span className="text-[10px] px-2 py-0.5 bg-red-500/15 text-red-400 border border-red-500/30 rounded-md font-bold">رد شده</span>;
      default:
        return <span className="text-[10px] px-2 py-0.5 bg-gray-800 text-gray-300 border border-gray-700 rounded-md font-bold">در صف بررسی</span>;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* دکوراسیون پس‌زمینه نئونی */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* هدر صفحه */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-green-400/30 blur-xl rounded-full animate-pulse"></div>
              <Gamepad2 className="w-10 h-10 text-green-400 relative z-10" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 bg-gradient-to-l from-white via-green-100 to-white bg-clip-text text-transparent leading-tight">
            درخواست بررسی بازی
          </h1>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            بازی مورد نظرت رو هنوز توی گیم‌هاب پیدا نکردی؟ فرم زیر رو پر کن تا تیم ما در سریع‌ترین زمان ممکن نقد، مشخصات و راهنمای اون رو آماده کنه!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ستون فرم ارسال درخواست */}
          <div className="lg:col-span-7 bg-gray-900/40 backdrop-blur-xl border border-green-500/20 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(74,222,128,0.08)]">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-800">
              <Sparkles className="w-6 h-6 text-green-400" />
              <h2 className="text-xl sm:text-2xl font-black text-white">ثبت درخواست جدید</h2>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* نام بازی */}
              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2">
                  نام بازی (انگلیسی یا فارسی) <span className="text-red-400">*</span>
                </label>
                <div className="relative group">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-green-400 transition-colors">
                    <Gamepad2 className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    value={gameTitle}
                    onChange={(e) => setGameTitle(e.target.value)}
                    placeholder="مثال: Resident Evil 4 Remake یا سایبرپانک"
                    className="w-full bg-gray-950/80 text-white pr-12 pl-4 py-3 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300"
                    required
                  />
                </div>
              </div>

              {/* پلتفرم */}
              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2.5">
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
                          ? 'bg-green-500/20 text-green-400 border-green-500/60 shadow-[0_0_15px_rgba(74,222,128,0.2)]'
                          : 'bg-gray-950/60 text-gray-400 border-gray-800 hover:border-gray-700 hover:text-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* نوع بررسی درخواستی */}
              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2.5">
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
                          ? 'bg-green-500/20 text-green-400 border-green-500/60'
                          : 'bg-gray-950/60 text-gray-400 border-gray-800 hover:border-gray-700 hover:text-white'
                      }`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${
                          requestType === t.id ? 'bg-green-400 shadow-[0_0_8px_#4ade80]' : 'bg-gray-600'
                        }`}
                      ></div>
                      <span>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ایمیل کاربر (جهت اطلاع‌رسانی) */}
              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2">
                  ایمیل شما (جهت اطلاع‌رسانی بعد از انتشار مطلب)
                </label>
                <input
                  type="email"
                  value={isLoggedIn && user?.email ? user.email : email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoggedIn && !!user?.email}
                  placeholder="ایمیل شما (اختیاری)"
                  className="w-full bg-gray-950/80 text-white px-4 py-3 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300 disabled:opacity-60"
                />
              </div>

              {/* توضیحات تکمیلی */}
              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2">
                  توضیحات یا نکته خاص (اختیاری)
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="مثلاً: نسخه دیلاکس بررسی بشه، یا تست روی گرافیک‌های میان‌رده برام مهمه..."
                  className="w-full bg-gray-950/80 text-white p-3.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300 resize-none"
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
            <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-800">
                <div className="flex items-center gap-2.5">
                  <Flame className="w-5 h-5 text-orange-400" />
                  <h3 className="text-lg font-black text-white">درخواست‌های پرطرفدار</h3>
                </div>
                <button
                  onClick={fetchRequests}
                  className="text-gray-400 hover:text-green-400 p-1.5 transition-colors cursor-pointer"
                  title="تازه‌سازی لیست"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoadingRequests ? 'animate-spin text-green-400' : ''}`} />
                </button>
              </div>

              <div className="flex flex-col gap-3 max-h-[480px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-800">
                {isLoadingRequests && (
                  <div className="p-8 text-center text-gray-400 flex flex-col items-center gap-2">
                    <Loader2 className="w-6 h-6 animate-spin text-green-400" />
                    <span className="text-xs">در حال بارگذاری درخواست‌ها...</span>
                  </div>
                )}

                {!isLoadingRequests && requestsList.length === 0 && (
                  <div className="p-8 text-center text-gray-500 text-xs">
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
                        className="p-3.5 bg-gray-950/70 border border-gray-800/80 rounded-2xl flex items-center justify-between gap-3 hover:border-gray-700 transition-all"
                      >
                        <div className="flex flex-col gap-1 overflow-hidden">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white truncate">{req.title}</span>
                            <span className="text-[10px] px-2 py-0.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-md shrink-0">
                              {req.platform}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-400">
                            <span className="truncate">{req.requestTypeLabel || req.requestType}</span>
                            <span>•</span>
                            {getStatusBadge(req.status)}
                          </div>
                        </div>

                        <button
                          onClick={() => handleVote(req._id)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer border active:scale-95 ${
                            hasVoted
                              ? 'bg-green-500/20 text-green-400 border-green-500/50 shadow-[0_0_12px_rgba(74,222,128,0.2)]'
                              : 'bg-gray-900 text-gray-300 hover:text-white hover:bg-gray-800 border-gray-800'
                          }`}
                          title={hasVoted ? 'برای لغو رای کلیک کنید' : 'رای دادن به این درخواست'}
                        >
                          <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted ? 'text-green-400 fill-green-400/20' : 'text-gray-400'}`} />
                          <span className={`font-mono ${hasVoted ? 'text-green-400 font-black' : 'text-white'}`}>
                            {req.votes ?? 0}
                          </span>
                        </button>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* کارت راهنما */}
            <div className="bg-gradient-to-br from-green-500/10 via-gray-900/40 to-emerald-500/10 backdrop-blur-xl border border-green-500/20 rounded-3xl p-6">
              <div className="flex items-center gap-2 text-green-400 font-bold text-sm mb-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>روند بررسی درخواست‌ها</span>
              </div>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                درخواست‌هایی که بیشترین رای رو از طرف کاربران بگیرند، در اولویت هفتگی تیم نقد و بررسی گیم‌هاب قرار می‌گیرند.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
