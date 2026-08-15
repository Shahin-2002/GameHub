'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  User,
  Shield,
  Heart,
  MessageSquare,
  Send,
  Settings,
  Lock,
  Mail,
  Phone,
  Calendar,
  LogOut,
  Sparkles,
  Gamepad2,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  Flame,
  Bookmark,
  Edit3,
  Loader2,
  Trash2,
  Layers,
  ThumbsUp,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { showSuccessAlert, showErrorAlert, showToast } from '@/utils/swal';

export default function UserPanel() {
  const router = useRouter();
  const { user, isLoggedIn, isLoading: isAuthLoading, logout, fetchUser } = useAuth();

  const [activeTab, setActiveTab] = useState('overview'); // overview, bookmarks, requests, comments, settings
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoadingDashboard, setIsLoadingDashboard] = useState(true);

  // فرم ویرایش اطلاعات کاربری
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    avatar: '',
  });
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

  // بررسی وضعیت ورود
  useEffect(() => {
    if (!isAuthLoading && !isLoggedIn) {
      router.push('/login');
    }
  }, [isLoggedIn, isAuthLoading, router]);

  // دریافت اطلاعات کامل داشبورد
  const fetchDashboard = useCallback(async () => {
    try {
      setIsLoadingDashboard(true);
      const res = await fetch(`${API_URL}/users/dashboard`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setDashboardData(data);
        if (data.user) {
          setFormData((prev) => ({
            ...prev,
            name: data.user.name || '',
            username: data.user.username || '',
            email: data.user.email || '',
            phone: data.user.phone || '',
            avatar: data.user.avatar || '',
          }));
        }
      }
    } catch {
      // خطا در شبکه
    } finally {
      setIsLoadingDashboard(false);
    }
  }, [API_URL]);

  useEffect(() => {
    if (isLoggedIn) {
      fetchDashboard();
    }
  }, [isLoggedIn, fetchDashboard]);

  // حذف از علاقه‌مندی‌ها
  const handleRemoveBookmark = async (gameId) => {
    try {
      const res = await fetch(`${API_URL}/users/bookmarks/${gameId}`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        showToast('success', data.message || 'از علاقه‌مندی‌ها حذف شد');
        fetchDashboard();
      } else {
        showErrorAlert('خطا', data.message || 'خطایی رخ داد');
      }
    } catch {
      showErrorAlert('خطا', 'خطای شبکه در حذف علاقه‌مندی');
    }
  };

  // ارسال فرم ویرایش پروفایل
  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    if (formData.password && formData.password !== formData.confirmPassword) {
      showErrorAlert('خطا', 'رمز عبور جدید و تکرار آن یکسان نیستند.');
      return;
    }

    setIsUpdatingProfile(true);

    try {
      const payload = {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        phone: formData.phone,
        avatar: formData.avatar,
      };

      if (formData.password && formData.password.trim()) {
        payload.password = formData.password.trim();
      }

      const res = await fetch(`${API_URL}/users`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        showSuccessAlert(
          'ویرایش موفقیت‌آمیز',
          'اطلاعات حساب کاربری شما با موفقیت به‌روزرسانی شد.',
          'متوجه شدم'
        );
        setFormData((prev) => ({ ...prev, password: '', confirmPassword: '' }));
        fetchUser();
        fetchDashboard();
      } else {
        showErrorAlert('خطا در ذخیره‌سازی', data.message || 'خطایی رخ داد.');
      }
    } catch {
      showErrorAlert('خطا', 'خطای شبکه در ارتباط با سرور.');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return (
          <span className="text-[10px] px-2.5 py-1 bg-green-500/15 text-green-400 border border-green-500/30 rounded-lg font-bold">
            منتشر شد
          </span>
        );
      case 'in-progress':
        return (
          <span className="text-[10px] px-2.5 py-1 bg-yellow-500/15 text-yellow-400 border border-yellow-500/30 rounded-lg font-bold">
            در حال بررسی
          </span>
        );
      case 'rejected':
        return (
          <span className="text-[10px] px-2.5 py-1 bg-red-500/15 text-red-400 border border-red-500/30 rounded-lg font-bold">
            رد شده
          </span>
        );
      default:
        return (
          <span className="text-[10px] px-2.5 py-1 bg-gray-800 text-gray-300 border border-gray-700 rounded-lg font-bold">
            در صف بررسی
          </span>
        );
    }
  };

  const avatarOptions = [
    '🎮', '👾', '🚀', '🧙‍♂️', '🥷', '🤖', '👑', '⚡', '🔥', '🛡️', '🎯', '🐉'
  ];

  if (isAuthLoading || (isLoggedIn && isLoadingDashboard && !dashboardData)) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center pt-20" dir="rtl">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/30 flex items-center justify-center animate-pulse">
            <Gamepad2 className="w-8 h-8 text-green-400" />
          </div>
          <span className="text-gray-400 text-sm font-bold flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-green-400" />
            در حال بارگذاری پنل کاربری...
          </span>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) return null;

  const stats = dashboardData?.stats || {
    totalBookmarks: 0,
    totalRequests: 0,
    totalComments: 0,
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* هدر اطلاعات پروفایل کاربر */}
        <div className="bg-gradient-to-r from-gray-900/80 via-gray-950/90 to-gray-900/80 backdrop-blur-xl border border-green-500/20 rounded-3xl p-6 sm:p-8 mb-8 shadow-[0_0_50px_rgba(74,222,128,0.08)]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* آواتار و نام */}
            <div className="flex items-center gap-5 text-center sm:text-right">
              <div className="relative group">
                <div className="absolute inset-0 bg-green-400/30 blur-xl rounded-2xl group-hover:bg-green-400/50 transition-all"></div>
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gray-900 border-2 border-green-500/50 flex items-center justify-center text-4xl sm:text-5xl shadow-[0_0_25px_rgba(74,222,128,0.2)] relative z-10">
                  {formData.avatar || '🎮'}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2.5 justify-center sm:justify-start mb-1.5">
                  <h1 className="text-xl sm:text-2xl font-black text-white">{user?.name || user?.username}</h1>
                  {user?.role === 'ADMIN' ? (
                    <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-lg text-xs font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      مدیر سایت
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 bg-green-500/15 text-green-400 border border-green-500/30 rounded-lg text-xs font-bold">
                      گیمر گیم‌هاب
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-gray-400 font-mono">
                  {user?.email} • @{user?.username}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mt-2 justify-center sm:justify-start">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-green-400" />
                    عضویت: {new Date(user?.createdAt || Date.now()).toLocaleDateString('fa-IR')}
                  </span>
                </div>
              </div>
            </div>

            {/* دکمه‌های کنترلی هدر */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-center">
              {user?.role === 'ADMIN' && (
                <Link
                  href="/admin"
                  className="px-4 py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>ورود به پنل مدیریت</span>
                </Link>
              )}

              <button
                onClick={logout}
                className="px-4 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            </div>
          </div>

          {/* نوار کارت‌های آماری سریع */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-800/80">
            {/* علاقه‌مندی‌ها */}
            <div
              onClick={() => setActiveTab('bookmarks')}
              className="p-4 bg-gray-950/60 hover:bg-gray-900/60 border border-gray-800 hover:border-green-500/40 rounded-2xl transition-all cursor-pointer flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 group-hover:scale-110 transition-transform">
                  <Bookmark className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block">بازی‌های نشان شده</span>
                  <span className="text-lg font-black text-white font-mono">{stats.totalBookmarks} بازی</span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-green-400 transition-colors" />
            </div>

            {/* درخواست‌های بازی */}
            <div
              onClick={() => setActiveTab('requests')}
              className="p-4 bg-gray-950/60 hover:bg-gray-900/60 border border-gray-800 hover:border-green-500/40 rounded-2xl transition-all cursor-pointer flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 group-hover:scale-110 transition-transform">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block">درخواست‌های ثبت شده</span>
                  <span className="text-lg font-black text-white font-mono">{stats.totalRequests} درخواست</span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-green-400 transition-colors" />
            </div>

            {/* نظرات و نقدها */}
            <div
              onClick={() => setActiveTab('comments')}
              className="p-4 bg-gray-950/60 hover:bg-gray-900/60 border border-gray-800 hover:border-green-500/40 rounded-2xl transition-all cursor-pointer flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-400 group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block">دیدگاه‌ها و نظرات</span>
                  <span className="text-lg font-black text-white font-mono">{stats.totalComments} دیدگاه</span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-green-400 transition-colors" />
            </div>
          </div>
        </div>

        {/* ساختار گرید ناوبری تب‌ها و محتوا */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ستون تب‌ها و منوی کناری */}
          <div className="lg:col-span-4 flex flex-col gap-3 bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-4 sm:p-5">
            <span className="text-xs font-bold text-gray-400 px-3 pt-1 pb-2">بخش‌های پنل کاربری</span>

            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center justify-between p-3.5 rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer border ${
                activeTab === 'overview'
                  ? 'bg-green-500/20 text-green-400 border-green-500/50 shadow-[0_0_20px_rgba(74,222,128,0.15)]'
                  : 'bg-gray-950/60 text-gray-400 border-gray-800/80 hover:text-white hover:border-gray-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <Gamepad2 className="w-4 h-4" />
                <span>نمای کلی داشبورد</span>
              </div>
              <Sparkles className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveTab('bookmarks')}
              className={`flex items-center justify-between p-3.5 rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer border ${
                activeTab === 'bookmarks'
                  ? 'bg-green-500/20 text-green-400 border-green-500/50 shadow-[0_0_20px_rgba(74,222,128,0.15)]'
                  : 'bg-gray-950/60 text-gray-400 border-gray-800/80 hover:text-white hover:border-gray-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <Bookmark className="w-4 h-4" />
                <span>نشان‌شده‌ها و علاقه‌مندی‌ها</span>
              </div>
              <span className="px-2 py-0.5 bg-gray-900 text-gray-400 rounded-md text-xs font-mono font-bold">
                {stats.totalBookmarks}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('requests')}
              className={`flex items-center justify-between p-3.5 rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer border ${
                activeTab === 'requests'
                  ? 'bg-green-500/20 text-green-400 border-green-500/50 shadow-[0_0_20px_rgba(74,222,128,0.15)]'
                  : 'bg-gray-950/60 text-gray-400 border-gray-800/80 hover:text-white hover:border-gray-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <Send className="w-4 h-4" />
                <span>درخواست‌های بررسی من</span>
              </div>
              <span className="px-2 py-0.5 bg-gray-900 text-gray-400 rounded-md text-xs font-mono font-bold">
                {stats.totalRequests}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('comments')}
              className={`flex items-center justify-between p-3.5 rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer border ${
                activeTab === 'comments'
                  ? 'bg-green-500/20 text-green-400 border-green-500/50 shadow-[0_0_20px_rgba(74,222,128,0.15)]'
                  : 'bg-gray-950/60 text-gray-400 border-gray-800/80 hover:text-white hover:border-gray-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4" />
                <span>نظرات و فعالیت‌های من</span>
              </div>
              <span className="px-2 py-0.5 bg-gray-900 text-gray-400 rounded-md text-xs font-mono font-bold">
                {stats.totalComments}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center justify-between p-3.5 rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer border ${
                activeTab === 'settings'
                  ? 'bg-green-500/20 text-green-400 border-green-500/50 shadow-[0_0_20px_rgba(74,222,128,0.15)]'
                  : 'bg-gray-950/60 text-gray-400 border-gray-800/80 hover:text-white hover:border-gray-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <Settings className="w-4 h-4" />
                <span>ویرایش اطلاعات و رمز عبور</span>
              </div>
              <Edit3 className="w-4 h-4" />
            </button>

            {/* کارت دسترسی سریع به ثبت درخواست */}
            <div className="mt-4 p-4 bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/20 rounded-2xl">
              <div className="flex items-center gap-2 text-green-400 text-xs font-bold mb-1.5">
                <Flame className="w-4 h-4" />
                <span>درخواست بازی جدید</span>
              </div>
              <p className="text-gray-400 text-[11px] leading-relaxed mb-3">
                بازی مورد علاقه‌ات هنوز نقد نشده؟ درخواستی ثبت کن تا بررسی بشه.
              </p>
              <Link
                href="/request-game"
                className="block text-center py-2 bg-green-500 hover:bg-green-400 text-black font-black rounded-xl text-xs transition-all shadow-[0_0_15px_rgba(74,222,128,0.2)]"
              >
                ثبت درخواست جدید
              </Link>
            </div>
          </div>

          {/* ستون محتوای تب فعال */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* ===================== ۱. نمای کلی داشبورد ===================== */}
            {activeTab === 'overview' && (
              <div className="flex flex-col gap-6">
                {/* پیام خوش‌آمدگویی */}
                <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <Sparkles className="w-6 h-6 text-green-400" />
                    <h2 className="text-lg sm:text-xl font-black text-white">خوش آمدید به پنل گیم‌هاب</h2>
                  </div>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    از این بخش می‌توانید بازی‌های نشان‌شده خود را مدیریت کنید، وضعیت درخواست‌های نقد و بررسی ارسالی‌تان را دنبال نمایید و اطلاعات پروفایل خود را به‌روزرسانی کنید.
                  </p>
                </div>

                {/* آخرین بازی‌های نشان شده */}
                <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-800">
                    <div className="flex items-center gap-2">
                      <Bookmark className="w-5 h-5 text-pink-400" />
                      <h3 className="text-base font-black text-white">آخرین بازی‌های نشان‌شده</h3>
                    </div>
                    <button
                      onClick={() => setActiveTab('bookmarks')}
                      className="text-xs text-green-400 hover:underline cursor-pointer"
                    >
                      مشاهده همه ({stats.totalBookmarks})
                    </button>
                  </div>

                  {(dashboardData?.bookmarks || []).length === 0 ? (
                    <div className="text-center py-8 text-gray-500 text-xs flex flex-col items-center gap-3">
                      <Bookmark className="w-8 h-8 text-gray-700" />
                      <span>شما هنوز هیچ بازی‌ای را به لیست نشان‌شده‌های خود اضافه نکرده‌اید.</span>
                      <Link
                        href="/games"
                        className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white rounded-xl border border-gray-800 text-xs font-bold transition-all"
                      >
                        کاتالوگ بازی‌ها
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {dashboardData.bookmarks.slice(0, 4).map((game) => (
                        <div
                          key={game._id}
                          className="p-3 bg-gray-950/80 border border-gray-800/80 rounded-2xl flex items-center gap-3 hover:border-gray-700 transition-all group"
                        >
                          <div className="w-14 h-16 rounded-xl overflow-hidden bg-gray-900 border border-gray-800 shrink-0">
                            <img
                              src={
                                game.image?.startsWith('http')
                                  ? game.image
                                  : `http://localhost:5000/games/covers/${game.image || 'default-game.jpg'}`
                              }
                              alt={game.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div className="flex flex-col gap-1 flex-1 overflow-hidden">
                            <Link
                              href={`/games/${game.slug || game._id}`}
                              className="font-bold text-sm text-white truncate hover:text-green-400 transition-colors"
                            >
                              {game.title}
                            </Link>
                            <span className="text-[11px] text-gray-400 truncate">
                              {game.category?.title || (game.genres && game.genres[0]) || 'بازی'}
                            </span>
                            <div className="flex items-center gap-1 text-[11px] text-green-400 font-bold">
                              ★ امتیاز: {game.siteScore || game.ratingAverage || '8.5'}
                            </div>
                          </div>
                          <button
                            onClick={() => handleRemoveBookmark(game._id)}
                            className="p-2 text-gray-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-colors cursor-pointer"
                            title="حذف از نشان‌شده‌ها"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* آخرین درخواست‌های ارسالی */}
                <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-800">
                    <div className="flex items-center gap-2">
                      <Send className="w-5 h-5 text-green-400" />
                      <h3 className="text-base font-black text-white">آخرین درخواست‌های بررسی شما</h3>
                    </div>
                    <button
                      onClick={() => setActiveTab('requests')}
                      className="text-xs text-green-400 hover:underline cursor-pointer"
                    >
                      مشاهده همه ({stats.totalRequests})
                    </button>
                  </div>

                  {(dashboardData?.requests || []).length === 0 ? (
                    <div className="text-center py-8 text-gray-500 text-xs">
                      هنوز هیچ درخواست نقد و بررسی‌ای ثبت نکرده‌اید.
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2.5">
                      {dashboardData.requests.slice(0, 3).map((req) => (
                        <div
                          key={req._id}
                          className="p-3.5 bg-gray-950/80 border border-gray-800/80 rounded-2xl flex items-center justify-between gap-3"
                        >
                          <div className="flex flex-col gap-1">
                            <span className="font-bold text-sm text-white">{req.title}</span>
                            <div className="flex items-center gap-2 text-xs text-gray-400">
                              <span>پلتفرم: {req.platform}</span>
                              <span>•</span>
                              <span>👍 {req.votes || 1} رای</span>
                            </div>
                          </div>
                          {getStatusBadge(req.status)}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ===================== ۲. بازی‌های نشان‌شده (Bookmarks) ===================== */}
            {activeTab === 'bookmarks' && (
              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
                  <div className="flex items-center gap-3">
                    <Bookmark className="w-6 h-6 text-pink-400" />
                    <h2 className="text-lg sm:text-xl font-black text-white">بازی‌های نشان‌شده و مورد علاقه</h2>
                  </div>
                  <span className="text-xs text-gray-400 font-mono font-bold">
                    {stats.totalBookmarks} بازی ذخیره شده
                  </span>
                </div>

                {(dashboardData?.bookmarks || []).length === 0 ? (
                  <div className="text-center py-16 text-gray-500 text-xs flex flex-col items-center gap-3">
                    <Bookmark className="w-12 h-12 text-gray-700" />
                    <span className="text-sm">هیچ بازی‌ای در لیست نشان‌شده‌های شما نیست.</span>
                    <p className="text-gray-600 max-w-sm">
                      در صفحه بررسی هر بازی با کلیک روی دکمه بوکمارک می‌توانید بازی را برای دسترسی سریع ذخیره کنید.
                    </p>
                    <Link
                      href="/games"
                      className="mt-2 px-5 py-2.5 bg-green-500 text-black font-black rounded-xl text-xs hover:bg-green-400 transition-all shadow-[0_0_20px_rgba(74,222,128,0.2)]"
                    >
                      مشاهده کاتالوگ بازی‌ها
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {dashboardData.bookmarks.map((game) => (
                      <div
                        key={game._id}
                        className="p-4 bg-gray-950/90 border border-gray-800/90 rounded-2xl flex items-center justify-between gap-4 hover:border-green-500/40 transition-all group"
                      >
                        <div className="flex items-center gap-3.5 overflow-hidden">
                          <div className="w-16 h-20 rounded-xl overflow-hidden bg-gray-900 border border-gray-800 shrink-0">
                            <img
                              src={
                                game.image?.startsWith('http')
                                  ? game.image
                                  : `http://localhost:5000/games/covers/${game.image || 'default-game.jpg'}`
                              }
                              alt={game.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>

                          <div className="flex flex-col gap-1 overflow-hidden">
                            <Link
                              href={`/games/${game.slug || game._id}`}
                              className="font-bold text-sm text-white truncate hover:text-green-400 transition-colors"
                            >
                              {game.title}
                            </Link>
                            <span className="text-xs text-gray-400 truncate">
                              {game.category?.title || (game.genres && game.genres.join('، ')) || 'بازی'}
                            </span>
                            <div className="flex items-center gap-2 text-xs pt-1">
                              <span className="text-green-400 font-bold font-mono">
                                ★ {game.siteScore || game.ratingAverage || '8.5'}
                              </span>
                              <span className="text-gray-600">•</span>
                              <span className="text-gray-400 text-[11px]">
                                {game.platforms ? game.platforms.slice(0, 2).join(', ') : 'PC'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleRemoveBookmark(game._id)}
                          className="p-2 text-gray-500 hover:text-red-400 rounded-xl hover:bg-red-500/10 transition-colors cursor-pointer shrink-0"
                          title="حذف از نشان‌شده‌ها"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ===================== ۳. درخواست‌های بررسی بازی ===================== */}
            {activeTab === 'requests' && (
              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
                  <div className="flex items-center gap-3">
                    <Send className="w-6 h-6 text-green-400" />
                    <h2 className="text-lg sm:text-xl font-black text-white">درخواست‌های ثبت‌شده توسط شما</h2>
                  </div>
                  <Link
                    href="/request-game"
                    className="px-3.5 py-1.5 bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/40 rounded-xl text-xs font-bold transition-all"
                  >
                    + درخواست جدید
                  </Link>
                </div>

                {(dashboardData?.requests || []).length === 0 ? (
                  <div className="text-center py-16 text-gray-500 text-xs flex flex-col items-center gap-3">
                    <Send className="w-10 h-10 text-gray-700" />
                    <span className="text-sm">هنوز هیچ درخواست بررسی بازی‌ای ثبت نکرده‌اید.</span>
                    <Link
                      href="/request-game"
                      className="mt-2 px-5 py-2.5 bg-green-500 text-black font-black rounded-xl text-xs hover:bg-green-400 transition-all shadow-[0_0_20px_rgba(74,222,128,0.2)]"
                    >
                      ثبت اولین درخواست
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {dashboardData.requests.map((req) => (
                      <div
                        key={req._id}
                        className="p-4 bg-gray-950/80 border border-gray-800/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-2.5">
                            <span className="font-bold text-base text-white">{req.title}</span>
                            <span className="text-[11px] px-2.5 py-0.5 bg-gray-900 text-green-400 border border-gray-800 rounded-md font-mono">
                              {req.platform}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-gray-400">
                            <span>نوع: {req.requestTypeLabel || req.requestType}</span>
                            <span>•</span>
                            <span>👍 {req.votes || 1} رای جمع‌آوری شده</span>
                            <span>•</span>
                            <span>تاریخ: {new Date(req.createdAt).toLocaleDateString('fa-IR')}</span>
                          </div>
                          {req.description && (
                            <p className="text-gray-300 text-xs bg-gray-900/50 p-2.5 rounded-xl border border-gray-800/60 mt-1 leading-relaxed">
                              {req.description}
                            </p>
                          )}
                        </div>

                        <div className="shrink-0 flex items-center justify-between sm:justify-end gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-800">
                          {getStatusBadge(req.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ===================== ۴. نظرات و فعالیت‌ها ===================== */}
            {activeTab === 'comments' && (
              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-6 h-6 text-yellow-400" />
                    <h2 className="text-lg sm:text-xl font-black text-white">دیدگاه‌ها و نظرات ثبت‌شده شما</h2>
                  </div>
                  <span className="text-xs text-gray-400 font-mono font-bold">
                    {stats.totalComments} دیدگاه
                  </span>
                </div>

                {(dashboardData?.comments || []).length === 0 ? (
                  <div className="text-center py-16 text-gray-500 text-xs flex flex-col items-center gap-3">
                    <MessageSquare className="w-10 h-10 text-gray-700" />
                    <span className="text-sm">هنوز هیچ دیدگاهی برای بازی‌ها ثبت نکرده‌اید.</span>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {dashboardData.comments.map((cmt) => (
                      <div
                        key={cmt._id}
                        className="p-4 bg-gray-950/80 border border-gray-800/80 rounded-2xl flex flex-col gap-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Gamepad2 className="w-4 h-4 text-green-400" />
                            {cmt.game ? (
                              <Link
                                href={`/games/${cmt.game.slug || cmt.game._id}`}
                                className="font-bold text-sm text-white hover:text-green-400 transition-colors"
                              >
                                بازی: {cmt.game.title}
                              </Link>
                            ) : (
                              <span className="font-bold text-sm text-gray-400">بازی حذف شده</span>
                            )}
                          </div>
                          <span className="text-[11px] text-gray-500">
                            {new Date(cmt.createdAt).toLocaleDateString('fa-IR')}
                          </span>
                        </div>

                        <p className="text-xs text-gray-300 leading-relaxed bg-gray-900/60 p-3 rounded-xl border border-gray-800">
                          {cmt.body}
                        </p>

                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-yellow-400 font-bold">
                            ★ امتیاز داده شده: {cmt.score || 5} از ۵
                          </span>
                          {cmt.isAccepted === 1 ? (
                            <span className="text-green-400 font-bold">✓ تایید و منتشر شده</span>
                          ) : cmt.isAccepted === -1 ? (
                            <span className="text-red-400 font-bold">✗ رد شده</span>
                          ) : (
                            <span className="text-yellow-400 font-bold">⏳ در انتظار تایید ادمین</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ===================== ۵. ویرایش مشخصات و رمز عبور ===================== */}
            {activeTab === 'settings' && (
              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-800">
                  <Settings className="w-6 h-6 text-green-400" />
                  <h2 className="text-lg sm:text-xl font-black text-white">ویرایش اطلاعات پروفایل و امنیت</h2>
                </div>

                <form onSubmit={handleUpdateProfile} className="flex flex-col gap-6">
                  {/* انتخاب آواتار */}
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-3">
                      انتخاب آیکون آواتار کاربری:
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {avatarOptions.map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => setFormData({ ...formData, avatar: emoji })}
                          className={`w-11 h-11 rounded-2xl text-2xl flex items-center justify-center transition-all cursor-pointer border ${
                            formData.avatar === emoji
                              ? 'bg-green-500/20 border-green-500 shadow-[0_0_15px_rgba(74,222,128,0.3)] scale-110'
                              : 'bg-gray-950 border-gray-800 hover:border-gray-700 hover:scale-105'
                          }`}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* نام نمایشی و نام کاربری */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2">
                        نام و نام خانوادگی
                      </label>
                      <div className="relative">
                        <User className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-gray-950 text-white pr-11 pl-4 py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2">
                        نام کاربری (Username)
                      </label>
                      <div className="relative">
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">@</span>
                        <input
                          type="text"
                          required
                          value={formData.username}
                          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                          className="w-full bg-gray-950 text-white pr-10 pl-4 py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* ایمیل و تلفن */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2">
                        آدرس ایمیل
                      </label>
                      <div className="relative">
                        <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-gray-950 text-white pr-11 pl-4 py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-gray-300 mb-2">
                        شماره موبایل
                      </label>
                      <div className="relative">
                        <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                          type="text"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-gray-950 text-white pr-11 pl-4 py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* تغییر رمز عبور اختیاری */}
                  <div className="pt-4 border-t border-gray-800">
                    <span className="text-xs font-bold text-green-400 block mb-3">
                      تغییر رمز عبور (در صورت عدم نیاز خالی بگذارید):
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1.5">
                          رمز عبور جدید
                        </label>
                        <div className="relative">
                          <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                          <input
                            type="password"
                            placeholder="حداقل ۶ کاراکتر"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            className="w-full bg-gray-950 text-white pr-11 pl-4 py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1.5">
                          تکرار رمز عبور جدید
                        </label>
                        <div className="relative">
                          <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                          <input
                            type="password"
                            placeholder="تکرار دقیق رمز جدید"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            className="w-full bg-gray-950 text-white pr-11 pl-4 py-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none text-xs sm:text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* دکمه ذخیره */}
                  <button
                    type="submit"
                    disabled={isUpdatingProfile}
                    className="mt-2 w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-black rounded-xl text-sm hover:from-green-400 hover:to-emerald-400 transition-all duration-300 shadow-[0_0_30px_rgba(74,222,128,0.3)] cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {isUpdatingProfile ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>در حال ذخیره‌سازی...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>ذخیره تغییرات پروفایل</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
