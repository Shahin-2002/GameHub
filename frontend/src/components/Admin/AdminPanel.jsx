'use client';

import { useState, useEffect, useCallback } from 'react';
import { ShieldAlert, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { showErrorAlert, showToast } from '@/utils/swal';

// زیرکامپوننت‌های پنل مدیریت
import AdminHeader from './components/AdminHeader';
import AdminNav from './components/AdminNav';
import AdminOverviewTab from './components/tabs/AdminOverviewTab';
import AdminAnalyticsTab from './components/tabs/AdminAnalyticsTab';
import AdminGamesTab from './components/tabs/AdminGamesTab';
import AdminUsersTab from './components/tabs/AdminUsersTab';
import AdminRequestsTab from './components/tabs/AdminRequestsTab';
import AdminCommentsTab from './components/tabs/AdminCommentsTab';

// مودال‌های پنل مدیریت
import GameFormModal from './components/modals/GameFormModal';
import RequestDetailModal from './components/modals/RequestDetailModal';
import CommentDetailModal from './components/modals/CommentDetailModal';

export default function AdminPanel() {
  const { user, isLoggedIn, isLoading: isAuthLoading } = useAuth();
  const { isDark } = useTheme();

  const [activeTab, setActiveTab] = useState('overview'); // overview, analytics, games, categories, users, requests, comments
  const [games, setGames] = useState([]);
  const [categories, setCategories] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [gameRequests, setGameRequests] = useState([]);
  const [commentsList, setCommentsList] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [selectedRequestModal, setSelectedRequestModal] = useState(null);
  const [selectedCommentModal, setSelectedCommentModal] = useState(null);

  // جستجو در تب‌ها
  const [searchTerm, setSearchTerm] = useState('');

  // لیست پلتفرم‌های قابل انتخاب با تیک
  const availablePlatforms = [
    'PC',
    'PlayStation 5',
    'PlayStation 4',
    'Xbox Series X/S',
    'Xbox One',
    'Nintendo Switch',
    'Mobile (iOS/Android)',
  ];

  // لیست جامع ژانرها جهت انتخاب گزینه‌ای
  const availableGenres = [
    'اکشن',
    'نقش‌آفرینی (RPG)',
    'جهان‌باز (Open World)',
    'ماجراجویی',
    'شوتر اول‌شخص (FPS)',
    'شوتر سوم‌شخص',
    'ترسناک و بقا',
    'مسابقه‌ای (Racing)',
    'استراتژیک',
    'ورزشی',
    'مبارزه‌ای',
    'شبیه‌ساز',
    'معمایی و پازل',
    'علمی‌تخیلی',
    'مخفی‌کاری',
    'هک اند اسلش',
    'سولزلایک (Souls-like)',
    'چندنفره آنلاین',
  ];

  // مقادیر اولیه فرم بازی
  const INITIAL_GAME_FORM = {
    title: '',
    slug: '',
    tagline: '',
    description: '',
    shortDescription: '',
    category: '',
    selectedGenres: ['اکشن', 'نقش‌آفرینی (RPG)'],
    selectedPlatforms: ['PC', 'PlayStation 5'],
    publisher: '',
    developer: '',
    engine: '',
    releaseDate: '2024-01-01',
    price: 0,
    ratingAverage: 8.5,
    siteScore: 9.0,
    metaScore: 88,
    status: 'released',
    trailer: '',
    verdict: '',
    scoreGraphics: 9,
    scoreGameplay: 8.5,
    scoreStory: 9,
    scoreSoundtrack: 8.5,
    minOs: 'Windows 10 64-bit',
    minCpu: 'Core i5-8400 یا Ryzen 5 2600',
    minRam: '12 GB RAM',
    minGpu: 'GTX 1060 6GB یا RX 580',
    minStorage: '70 GB SSD',
    recOs: 'Windows 11 64-bit',
    recCpu: 'Core i7-12700 یا Ryzen 7 7800X3D',
    recRam: '16 GB RAM',
    recGpu: 'RTX 3070 یا RX 6800 XT',
    recStorage: '70 GB NVMe SSD',
  };

  // مودال افزودن / ویرایش بازی
  const [isGameModalOpen, setIsGameModalOpen] = useState(false);
  const [editingGameId, setEditingGameId] = useState(null);
  const [gameFormData, setGameFormData] = useState(INITIAL_GAME_FORM);

  // کاور اصلی بازی
  const [gameCoverFile, setGameCoverFile] = useState(null);
  const [gameCoverPreview, setGameCoverPreview] = useState(null);

  // گالری اسکرین‌شات‌ها
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);
  const [existingGallery, setExistingGallery] = useState([]);

  // نقاط قوت و ضعف
  const [prosList, setProsList] = useState([]);
  const [newProInput, setNewProInput] = useState('');

  const [consList, setConsList] = useState([]);
  const [newConInput, setNewConInput] = useState('');

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/v1';

  // دریافت اطلاعات بازی‌ها
  const fetchGames = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/catalog`);
      if (res.ok) {
        const data = await res.json();
        setGames(Array.isArray(data) ? data : []);
      }
    } catch {
      // ادامه
    }
  }, [API_URL]);

  // دریافت کاربران
  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/users`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setUsersList(data.users || []);
      }
    } catch {
      // ادامه
    }
  }, [API_URL]);

  // دریافت درخواست‌های بازی کاربران
  const fetchGameRequests = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/game-requests`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setGameRequests(Array.isArray(data) ? data : []);
      }
    } catch {
      // ادامه
    }
  }, [API_URL]);

  // تغییر وضعیت درخواست بازی توسط ادمین
  const handleUpdateRequestStatus = async (requestId, status, adminNote = '') => {
    try {
      const res = await fetch(`${API_URL}/game-requests/${requestId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status, adminNote }),
      });
      const data = await res.json();
      if (res.ok) {
        showToast('success', 'وضعیت درخواست با موفقیت به‌روزرسانی شد.');
        fetchGameRequests();
      } else {
        showErrorAlert('خطا', data.message || 'خطا در تغییر وضعیت');
      }
    } catch {
      showErrorAlert('خطا', 'خطای سرور');
    }
  };

  // حذف درخواست بازی توسط ادمین
  const handleDeleteGameRequest = async (requestId) => {
    try {
      const res = await fetch(`${API_URL}/game-requests/${requestId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        showToast('success', 'درخواست با موفقیت حذف شد.');
        fetchGameRequests();
      } else {
        showErrorAlert('خطا', 'خطا در حذف درخواست');
      }
    } catch {
      showErrorAlert('خطا', 'خطای سرور');
    }
  };

  // دریافت نظرات کاربران برای پنل ادمین
  const fetchComments = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/comments/admin`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setCommentsList(Array.isArray(data) ? data : []);
      }
    } catch {
      // ادامه
    }
  }, [API_URL]);

  // تغییر وضعیت تایید/رد نظر توسط ادمین
  const handleUpdateCommentStatus = async (commentId, isAccepted) => {
    try {
      const res = await fetch(`${API_URL}/comments/${commentId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ isAccepted }),
      });
      const data = await res.json();
      if (res.ok) {
        showToast('success', data.message || 'وضعیت نظر به‌روزرسانی شد.');
        fetchComments();
      } else {
        showErrorAlert('خطا', data.message || 'خطا در تغییر وضعیت نظر');
      }
    } catch {
      showErrorAlert('خطا', 'خطای سرور در تایید یا رد نظر');
    }
  };

  // حذف نظر توسط ادمین
  const handleDeleteComment = async (commentId) => {
    try {
      const res = await fetch(`${API_URL}/comments/${commentId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        showToast('success', 'دیدگاه با موفقیت حذف شد.');
        fetchComments();
      } else {
        showErrorAlert('خطا', 'خطا در حذف دیدگاه');
      }
    } catch {
      showErrorAlert('خطا', 'خطای سرور');
    }
  };

  // بارگذاری کلیه اطلاعات
  const loadAllData = useCallback(async () => {
    setLoadingData(true);
    await Promise.all([
      fetchGames(),
      fetchUsers(),
      fetchGameRequests(),
      fetchComments(),
    ]);
    setLoadingData(false);
  }, [fetchGames, fetchUsers, fetchGameRequests, fetchComments]);

  useEffect(() => {
    if (isLoggedIn && user?.role === 'ADMIN') {
      loadAllData();
    }
  }, [isLoggedIn, user, loadAllData]);

  // کنترل پلتفرم‌ها
  const togglePlatform = (pName) => {
    setGameFormData((prev) => {
      const exists = prev.selectedPlatforms.includes(pName);
      if (exists) {
        return {
          ...prev,
          selectedPlatforms: prev.selectedPlatforms.filter((p) => p !== pName),
        };
      } else {
        return { ...prev, selectedPlatforms: [...prev.selectedPlatforms, pName] };
      }
    });
  };

  // کنترل ژانرها
  const toggleGenre = (genreName) => {
    setGameFormData((prev) => {
      const exists = prev.selectedGenres.includes(genreName);
      if (exists) {
        return {
          ...prev,
          selectedGenres: prev.selectedGenres.filter((g) => g !== genreName),
        };
      } else {
        return { ...prev, selectedGenres: [...prev.selectedGenres, genreName] };
      }
    });
  };

  // آپلود کاور
  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setGameCoverFile(file);
      setGameCoverPreview(URL.createObjectURL(file));
    }
  };

  // آپلود گالری
  const handleGalleryUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const newPreviews = files.map((file) => URL.createObjectURL(file));
      setGalleryFiles((prev) => [...prev, ...files]);
      setGalleryPreviews((prev) => [...prev, ...newPreviews]);
    }
  };

  const handleRemoveGalleryItem = (index) => {
    setGalleryFiles((prev) => prev.filter((_, idx) => idx !== index));
    setGalleryPreviews((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleOpenCreateModal = () => {
    setEditingGameId(null);
    setGameFormData(INITIAL_GAME_FORM);
    setGameCoverFile(null);
    setGameCoverPreview(null);
    setGalleryFiles([]);
    setGalleryPreviews([]);
    setExistingGallery([]);
    setProsList([]);
    setConsList([]);
    setIsGameModalOpen(true);
  };

  const handleOpenEditModal = (game) => {
    setEditingGameId(game._id);
    setGameFormData({
      title: game.title || '',
      slug: game.slug || '',
      tagline: game.tagline || '',
      description: game.description || '',
      shortDescription: game.shortDescription || '',
      category: game.category?._id || game.category || '',
      selectedGenres: Array.isArray(game.genres) ? game.genres : ['اکشن'],
      selectedPlatforms: Array.isArray(game.platforms) ? game.platforms : ['PC'],
      publisher: game.publisher || '',
      developer: game.developer || '',
      engine: game.engine || '',
      releaseDate: game.releaseDate || '2024-01-01',
      price: game.price || 0,
      ratingAverage: game.ratingAverage || 8.5,
      siteScore: game.siteScore || 9.0,
      metaScore: game.metaScore || 88,
      status: game.status || 'released',
      trailer: game.trailer || '',
      verdict: game.verdict || '',
      scoreGraphics: game.scoreBreakdown?.graphics || 9,
      scoreGameplay: game.scoreBreakdown?.gameplay || 8.5,
      scoreStory: game.scoreBreakdown?.story || 9,
      scoreSoundtrack: game.scoreBreakdown?.soundtrack || 8.5,
      minOs: game.systemRequirements?.minimum?.os || 'Windows 10 64-bit',
      minCpu: game.systemRequirements?.minimum?.cpu || '',
      minRam: game.systemRequirements?.minimum?.ram || '12 GB RAM',
      minGpu: game.systemRequirements?.minimum?.gpu || '',
      minStorage: game.systemRequirements?.minimum?.storage || '70 GB SSD',
      recOs: game.systemRequirements?.recommended?.os || 'Windows 11 64-bit',
      recCpu: game.systemRequirements?.recommended?.cpu || '',
      recRam: game.systemRequirements?.recommended?.ram || '16 GB RAM',
      recGpu: game.systemRequirements?.recommended?.gpu || '',
      recStorage: game.systemRequirements?.recommended?.storage || '70 GB NVMe SSD',
    });

    setGameCoverFile(null);
    setGameCoverPreview(
      game.image
        ? game.image.startsWith('http')
          ? game.image
          : `http://localhost:5000/games/covers/${game.image}`
        : null
    );

    setGalleryFiles([]);
    setGalleryPreviews([]);
    setExistingGallery(Array.isArray(game.gallery) ? game.gallery : []);
    setProsList(Array.isArray(game.pros) ? game.pros : []);
    setConsList(Array.isArray(game.cons) ? game.cons : []);
    setIsGameModalOpen(true);
  };

  const handleRemoveExistingGalleryItem = (index) => {
    setExistingGallery((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleAddPro = () => {
    if (!newProInput.trim()) return;
    setProsList((prev) => [...prev, newProInput.trim()]);
    setNewProInput('');
  };

  const handleRemovePro = (index) => {
    setProsList((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleAddCon = () => {
    if (!newConInput.trim()) return;
    setConsList((prev) => [...prev, newConInput.trim()]);
    setNewConInput('');
  };

  const handleRemoveCon = (index) => {
    setConsList((prev) => prev.filter((_, idx) => idx !== index));
  };

  // محافظ دسترسی
  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white" dir="rtl">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-green-400 animate-spin" />
          <p className="text-gray-400 font-bold">در حال بارگذاری اطلاعات مدیریت...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn || user?.role !== 'ADMIN') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4 pt-28 pb-16 text-white" dir="rtl">
        <div className="max-w-md w-full bg-gray-900/60 border border-red-500/30 rounded-3xl p-8 text-center shadow-[0_0_50px_rgba(239,68,68,0.15)]">
          <div className="w-16 h-16 bg-red-500/20 border border-red-500/40 rounded-full flex items-center justify-center mx-auto mb-4 text-red-400">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-white mb-2">عدم دسترسی به پنل مدیریت</h1>
          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            این بخش فقط برای مدیران ارشد گیم‌هاب در دسترس است. لطفاً با حساب کاربری مدیر وارد شوید.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              href="/login"
              className="w-full bg-green-500 text-black py-3 rounded-xl font-bold hover:bg-green-400 transition-all text-center"
            >
              ورود با حساب مدیر
            </Link>
            <Link
              href="/"
              className="w-full bg-gray-800 text-gray-300 py-3 rounded-xl font-bold hover:bg-gray-700 transition-all text-center"
            >
              بازگشت به صفحه اصلی
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleToggleUserRole = async (userId) => {
    try {
      const res = await fetch(`${API_URL}/users/role/${userId}`, {
        method: 'PUT',
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        showToast('success', 'نقش کاربر با موفقیت تغییر یافت.');
        fetchUsers();
      } else {
        showErrorAlert('خطا', data.message || 'خطا در تغییر نقش');
      }
    } catch {
      showErrorAlert('خطا', 'خطای شبکه در تغییر نقش');
    }
  };

  const handleBanUser = async (userId, userName) => {
    try {
      const res = await fetch(`${API_URL}/users/ban/${userId}`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        showToast('success', data.message || 'وضعیت مسدودیت کاربر با موفقیت تغییر یافت.');
        fetchUsers();
      } else {
        showErrorAlert('خطا', data.message || 'خطا در تغییر وضعیت مسدودیت');
      }
    } catch {
      showErrorAlert('خطا', 'خطای شبکه در مسدودسازی یا رفع مسدودیت');
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      const res = await fetch(`${API_URL}/users/${userId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        showToast('success', 'کاربر با موفقیت حذف شد.');
        fetchUsers();
      } else {
        showErrorAlert('خطا', 'امکان حذف کاربر وجود ندارد');
      }
    } catch {
      showErrorAlert('خطا', 'خطای سرور');
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    try {
      const res = await fetch(`${API_URL}/categories/${categoryId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        showToast('success', 'دسته‌بندی حذف شد.');
        fetchCategories();
      } else {
        showErrorAlert('خطا', 'خطا در حذف دسته‌بندی');
      }
    } catch {
      showErrorAlert('خطا', 'خطای سرور');
    }
  };

  const handleSaveGame = async (e) => {
    e.preventDefault();

    // اعتبارسنجی ۵ بخش اول الزامی (برای هر دو حالت «به‌زودی» و «منتشر شده»)
    // ۱. اطلاعات اصلی و معرفی بازی
    if (!gameFormData.title?.trim()) {
      showErrorAlert('عنوان بازی', 'لطفاً عنوان بازی را در بخش ۱ وارد نمایید.');
      return;
    }

    // ۲. انتخاب ژانرها
    if (gameFormData.selectedGenres.length === 0) {
      showErrorAlert('انتخاب سبک و ژانر', 'حداقل یک ژانر برای بازی در بخش ۲ انتخاب نمایید.');
      return;
    }

    // ۳. انتخاب پلتفرم‌ها
    if (gameFormData.selectedPlatforms.length === 0) {
      showErrorAlert('انتخاب پلتفرم', 'حداقل یک پلتفرم مقصد را در بخش ۳ انتخاب کنید.');
      return;
    }

    // ۴. مشخصات فنی، توسعه‌دهنده یا ناشر
    if (!gameFormData.developer?.trim() && !gameFormData.publisher?.trim()) {
      showErrorAlert('مشخصات فنی', 'لطفاً نام استودیو سازنده یا ناشر بازی را در بخش ۴ وارد کنید.');
      return;
    }

    // ۵. آپلود کاور اصلی
    if (!editingGameId && !gameCoverFile && !gameCoverPreview) {
      showErrorAlert('تصویر کاور', 'لطفاً تصویر کاور اصلی بازی را در بخش ۵ آپلود کنید.');
      return;
    }

    // اگر بازی در وضعیت «منتشر شده» است، توضیحات و نقد کامل نیز باید پر باشند
    if (gameFormData.status === 'released') {
      if (!gameFormData.description?.trim() && !gameFormData.shortDescription?.trim()) {
        showErrorAlert(
          'نقد و بررسی بازی',
          'برای بازی‌های «منتشر شده»، درج توضیحات و نقد تخصصی در بخش ۶ الزامی است. در صورتی که نقد هنوز آماده نیست، وضعیت انتشار را روی «به‌زودی» قرار دهید.'
        );
        return;
      }
    }

    try {
      const formData = new FormData();
      formData.append('title', gameFormData.title);
      formData.append(
        'slug',
        gameFormData.slug ||
          gameFormData.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')
      );
      formData.append('tagline', gameFormData.tagline);
      formData.append('description', gameFormData.description);
      formData.append('shortDescription', gameFormData.shortDescription);

      const defaultCategory =
        gameFormData.category || (categories.length > 0 ? categories[0]._id : '');
      if (defaultCategory) {
        formData.append('category', defaultCategory);
      }

      formData.append('genres', JSON.stringify(gameFormData.selectedGenres));
      formData.append('platforms', JSON.stringify(gameFormData.selectedPlatforms));
      formData.append('publisher', gameFormData.publisher);
      formData.append('developer', gameFormData.developer);
      formData.append('engine', gameFormData.engine);
      formData.append('releaseDate', gameFormData.releaseDate);
      formData.append('price', gameFormData.price);
      formData.append('ratingAverage', gameFormData.ratingAverage);
      formData.append('siteScore', gameFormData.siteScore);
      formData.append('metaScore', gameFormData.metaScore);
      formData.append('status', gameFormData.status);
      formData.append('trailer', gameFormData.trailer);
      formData.append('verdict', gameFormData.verdict);

      formData.append(
        'scoreBreakdown',
        JSON.stringify({
          graphics: parseFloat(gameFormData.scoreGraphics) || 9,
          gameplay: parseFloat(gameFormData.scoreGameplay) || 8.5,
          story: parseFloat(gameFormData.scoreStory) || 9,
          soundtrack: parseFloat(gameFormData.scoreSoundtrack) || 8.5,
        })
      );

      formData.append(
        'systemRequirements',
        JSON.stringify({
          minimum: {
            os: gameFormData.minOs,
            cpu: gameFormData.minCpu,
            ram: gameFormData.minRam,
            gpu: gameFormData.minGpu,
            storage: gameFormData.minStorage,
          },
          recommended: {
            os: gameFormData.recOs,
            cpu: gameFormData.recCpu,
            ram: gameFormData.recRam,
            gpu: gameFormData.recGpu,
            storage: gameFormData.recStorage,
          },
        })
      );

      formData.append('pros', JSON.stringify(prosList));
      formData.append('cons', JSON.stringify(consList));

      if (gameCoverFile) {
        formData.append('cover', gameCoverFile);
      }

      if (galleryFiles.length > 0) {
        galleryFiles.forEach((file) => {
          formData.append('gallery', file);
        });
      }

      if (editingGameId && existingGallery.length > 0) {
        formData.append('existingGallery', JSON.stringify(existingGallery));
      }

      const url = editingGameId ? `${API_URL}/catalog/${editingGameId}` : `${API_URL}/catalog`;
      const method = editingGameId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        credentials: 'include',
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        showToast(
          'success',
          editingGameId ? 'بازی با موفقیت ویرایش شد.' : 'بازی جدید با موفقیت منتشر شد.'
        );
        setIsGameModalOpen(false);
        fetchGames();
      } else {
        showErrorAlert('خطا در ذخیره‌سازی', data.message || 'خطایی رخ داد.');
      }
    } catch {
      showErrorAlert('خطای ارتباط', 'خطای شبکه در ارتباط با سرور.');
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(categoryFormData),
      });
      const data = await res.json();
      if (res.ok) {
        showToast('success', 'دسته‌بندی با موفقیت افزوده شد.');
        setIsCategoryModalOpen(false);
        setCategoryFormData({ title: '', name: '' });
        fetchCategories();
      } else {
        showErrorAlert('خطا', data.message || 'خطا در ثبت دسته‌بندی');
      }
    } catch {
      showErrorAlert('خطا', 'خطای سرور');
    }
  };

  const handleDeleteGame = async (gameId) => {
    try {
      const res = await fetch(`${API_URL}/catalog/${gameId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        showToast('success', 'بازی با موفقیت حذف شد.');
        fetchGames();
      } else {
        showErrorAlert('خطا', 'خطا در حذف بازی');
      }
    } catch {
      showErrorAlert('خطا', 'خطای ارتباط با سرور');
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
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
        {/* هدر پنل مدیریت */}
        <AdminHeader user={user} loadAllData={loadAllData} loadingData={loadingData} isDark={isDark} />

        {/* تب‌های ناوبری پنل مدیریت */}
        <AdminNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          gamesCount={games.length}
          usersCount={usersList.length}
          gameRequests={gameRequests}
          commentsList={commentsList}
        />

        {/* تب ۱: داشبورد و آمار کلی */}
        {activeTab === 'overview' && (
          <AdminOverviewTab
            games={games}
            usersList={usersList}
            gameRequests={gameRequests}
            setActiveTab={setActiveTab}
            handleOpenCreateModal={handleOpenCreateModal}
          />
        )}

        {/* تب آمار و ترافیک زنده */}
        {activeTab === 'analytics' && <AdminAnalyticsTab />}

        {/* تب ۲: مدیریت بازی‌ها */}
        {activeTab === 'games' && (
          <AdminGamesTab
            games={games}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            handleOpenCreateModal={handleOpenCreateModal}
            handleOpenEditModal={handleOpenEditModal}
            handleDeleteGame={handleDeleteGame}
          />
        )}

        {/* تب ۳: مدیریت کاربران */}
        {activeTab === 'users' && (
          <AdminUsersTab
            usersList={usersList}
            fetchUsers={fetchUsers}
            handleToggleUserRole={handleToggleUserRole}
            handleBanUser={handleBanUser}
            handleDeleteUser={handleDeleteUser}
          />
        )}

        {/* تب ۴: مدیریت درخواست‌های بازی کاربران */}
        {activeTab === 'requests' && (
          <AdminRequestsTab
            gameRequests={gameRequests}
            fetchGameRequests={fetchGameRequests}
            setSelectedRequestModal={setSelectedRequestModal}
            handleUpdateRequestStatus={handleUpdateRequestStatus}
            handleDeleteGameRequest={handleDeleteGameRequest}
          />
        )}

        {/* تب ۵: مدیریت و بررسی دیدگاه‌های کاربران */}
        {activeTab === 'comments' && (
          <AdminCommentsTab
            commentsList={commentsList}
            fetchComments={fetchComments}
            setSelectedCommentModal={setSelectedCommentModal}
            handleUpdateCommentStatus={handleUpdateCommentStatus}
            handleDeleteComment={handleDeleteComment}
          />
        )}
      </div>

      {/* مودال جزئیات درخواست بازی */}
      <RequestDetailModal
        request={selectedRequestModal}
        onClose={() => setSelectedRequestModal(null)}
      />

      {/* مودال جزئیات دیدگاه کاربر */}
      <CommentDetailModal
        comment={selectedCommentModal}
        onClose={() => setSelectedCommentModal(null)}
        handleUpdateCommentStatus={handleUpdateCommentStatus}
      />

      {/* مودال افزودن / ویرایش بازی */}
      <GameFormModal
        isOpen={isGameModalOpen}
        onClose={() => setIsGameModalOpen(false)}
        editingGameId={editingGameId}
        gameFormData={gameFormData}
        setGameFormData={setGameFormData}
        availableGenres={availableGenres}
        availablePlatforms={availablePlatforms}
        toggleGenre={toggleGenre}
        togglePlatform={togglePlatform}
        handleCoverChange={handleCoverChange}
        gameCoverPreview={gameCoverPreview}
        gameCoverFile={gameCoverFile}
        handleGalleryUpload={handleGalleryUpload}
        existingGallery={existingGallery}
        handleRemoveExistingGalleryItem={handleRemoveExistingGalleryItem}
        galleryPreviews={galleryPreviews}
        handleRemoveGalleryItem={handleRemoveGalleryItem}
        newProInput={newProInput}
        setNewProInput={setNewProInput}
        handleAddPro={handleAddPro}
        handleRemovePro={handleRemovePro}
        prosList={prosList}
        newConInput={newConInput}
        setNewConInput={setNewConInput}
        handleAddCon={handleAddCon}
        handleRemoveCon={handleRemoveCon}
        consList={consList}
        handleSaveGame={handleSaveGame}
      />
    </div>
  );
}
