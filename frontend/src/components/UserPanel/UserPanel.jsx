'use client';

import { useState, useEffect, useCallback } from 'react';
import { Gamepad2, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { showSuccessAlert, showErrorAlert, showToast } from '@/utils/swal';

// زیرکامپوننت‌های پنل کاربری
import UserHeader from './components/UserHeader';
import StatsOverview from './components/StatsOverview';
import PanelSidebar from './components/PanelSidebar';
import OverviewTab from './components/tabs/OverviewTab';
import BookmarksTab from './components/tabs/BookmarksTab';
import RequestsTab from './components/tabs/RequestsTab';
import CommentsTab from './components/tabs/CommentsTab';
import SettingsTab from './components/tabs/SettingsTab';

export default function UserPanel() {
  const router = useRouter();
  const { user, isLoggedIn, isLoading: isAuthLoading, logout, fetchUser } = useAuth();
  const { isDark } = useTheme();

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

      <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
        {/* هدر اطلاعات پروفایل کاربر و آمار سریع */}
        <div className={`backdrop-blur-xl border rounded-2xl sm:rounded-3xl p-4 sm:p-8 mb-6 sm:mb-8 shadow-lg transition-colors ${
          isDark 
            ? 'bg-gradient-to-r from-slate-900/90 via-slate-950/90 to-slate-900/90 border-slate-800' 
            : 'bg-white/95 border-slate-200 shadow-sm'
        }`}>
          <UserHeader user={user} logout={logout} avatar={formData.avatar} isDark={isDark} />
          <StatsOverview stats={stats} onSelectTab={setActiveTab} isDark={isDark} />
        </div>

        {/* ساختار گرید ناوبری تب‌ها و محتوا */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* سایدبار ناوبری تب‌ها */}
          <PanelSidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            stats={stats}
          />

          {/* محتوای تب فعال */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {activeTab === 'overview' && (
              <OverviewTab
                dashboardData={dashboardData}
                stats={stats}
                setActiveTab={setActiveTab}
                handleRemoveBookmark={handleRemoveBookmark}
                getStatusBadge={getStatusBadge}
              />
            )}

            {activeTab === 'bookmarks' && (
              <BookmarksTab
                dashboardData={dashboardData}
                stats={stats}
                handleRemoveBookmark={handleRemoveBookmark}
              />
            )}

            {activeTab === 'requests' && (
              <RequestsTab
                dashboardData={dashboardData}
                getStatusBadge={getStatusBadge}
              />
            )}

            {activeTab === 'comments' && (
              <CommentsTab
                dashboardData={dashboardData}
                stats={stats}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsTab
                formData={formData}
                setFormData={setFormData}
                handleUpdateProfile={handleUpdateProfile}
                isUpdatingProfile={isUpdatingProfile}
                avatarOptions={avatarOptions}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
