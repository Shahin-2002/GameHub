'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  ShieldAlert,
  Users,
  Gamepad2,
  FolderTree,
  Activity,
  Plus,
  Trash2,
  Edit,
  Shield,
  ShieldCheck,
  Ban,
  Search,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  Eye,
  LogOut,
  Sparkles,
  Layers,
  Check,
  X,
  Image as ImageIcon,
  Video,
  ThumbsUp,
  ThumbsDown,
  Cpu,
  Monitor,
  HardDrive,
  Award,
  Film,
  UploadCloud,
  Send,
  MessageSquare,
  Flame,
  CornerDownLeft,
  AlertTriangle,
  MessageCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { showSuccessAlert, showErrorAlert, showToast } from '@/utils/swal';

export default function AdminPanel() {
  const { user, isLoggedIn, isLoading: isAuthLoading, logout } = useAuth();

  const [activeTab, setActiveTab] = useState('overview'); // overview, games, categories, users, requests, comments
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

  // مودال افزودن / ویرایش بازی با تمامی فیلدهای پیشرفته
  const [isGameModalOpen, setIsGameModalOpen] = useState(false);
  const [editingGameId, setEditingGameId] = useState(null); // null = ایجاد، ID = ویرایش
  const [gameFormData, setGameFormData] = useState(INITIAL_GAME_FORM);

  // کاور اصلی بازی (فایل آپلودی یا پیش‌نمایش تصویر موجود)
  const [gameCoverFile, setGameCoverFile] = useState(null);
  const [gameCoverPreview, setGameCoverPreview] = useState(null);

  // گالری اسکرین‌شات‌ها (فایل‌های جدید و تصاویر موجود در سرور)
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);
  const [existingGallery, setExistingGallery] = useState([]); // تصاویر موجود از قبل در سرور

  // نقاط قوت و ضعف
  const [prosList, setProsList] = useState([]);
  const [newProInput, setNewProInput] = useState('');

  const [consList, setConsList] = useState([]);
  const [newConInput, setNewConInput] = useState('');

  // مودال افزودن دسته‌بندی
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [categoryFormData, setCategoryFormData] = useState({
    title: '',
    name: '',
  });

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

  // دریافت اطلاعات دسته‌بندی‌ها
  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/categories`);
      if (res.ok) {
        const data = await res.json();
        setCategories(Array.isArray(data) ? data : []);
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
    await Promise.all([fetchGames(), fetchCategories(), fetchUsers(), fetchGameRequests(), fetchComments()]);
    setLoadingData(false);
  }, [fetchGames, fetchCategories, fetchUsers, fetchGameRequests, fetchComments]);

  useEffect(() => {
    if (isLoggedIn && user?.role === 'ADMIN') {
      loadAllData();
    }
  }, [isLoggedIn, user, loadAllData]);

  // کنترل پلتفرم‌ها (تیک زدن / برداشتن تیک)
  const togglePlatform = (pName) => {
    setGameFormData((prev) => {
      const exists = prev.selectedPlatforms.includes(pName);
      if (exists) {
        return { ...prev, selectedPlatforms: prev.selectedPlatforms.filter((p) => p !== pName) };
      } else {
        return { ...prev, selectedPlatforms: [...prev.selectedPlatforms, pName] };
      }
    });
  };

  // کنترل ژانرها (تیک زدن / برداشتن تیک)
  const toggleGenre = (genreName) => {
    setGameFormData((prev) => {
      const exists = prev.selectedGenres.includes(genreName);
      if (exists) {
        return { ...prev, selectedGenres: prev.selectedGenres.filter((g) => g !== genreName) };
      } else {
        return { ...prev, selectedGenres: [...prev.selectedGenres, genreName] };
      }
    });
  };

  // هندلر آپلود کاور اصلی
  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setGameCoverFile(file);
      setGameCoverPreview(URL.createObjectURL(file));
    }
  };

  // هندلر انتخاب چندتایی اسکرین‌شات‌ها
  const handleGalleryUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const newPreviews = files.map((file) => URL.createObjectURL(file));
      setGalleryFiles((prev) => [...prev, ...files]);
      setGalleryPreviews((prev) => [...prev, ...newPreviews]);
    }
  };

  // حذف یک اسکرین‌شات از لیست قبل از ثبت
  const handleRemoveGalleryItem = (index) => {
    setGalleryFiles((prev) => prev.filter((_, idx) => idx !== index));
    setGalleryPreviews((prev) => prev.filter((_, idx) => idx !== index));
  };

  // باز کردن مودال در حالت ایجاد بازی جدید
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

  // باز کردن مودال در حالت ویرایش بازی موجود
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

    // کاور فعلی
    setGameCoverFile(null);
    setGameCoverPreview(
      game.image
        ? game.image.startsWith('http')
          ? game.image
          : `http://localhost:5000/games/covers/${game.image}`
        : null
    );

    // گالری فعلی
    setGalleryFiles([]);
    setGalleryPreviews([]);
    setExistingGallery(Array.isArray(game.gallery) ? game.gallery : []);

    // نقاط قوت و ضعف
    setProsList(Array.isArray(game.pros) ? game.pros : []);
    setConsList(Array.isArray(game.cons) ? game.cons : []);

    setIsGameModalOpen(true);
  };

  // حذف یک تصویر از گالری موجود بازی
  const handleRemoveExistingGalleryItem = (index) => {
    setExistingGallery((prev) => prev.filter((_, idx) => idx !== index));
  };

  // اضافه کردن نقطه قوت
  const handleAddPro = () => {
    if (!newProInput.trim()) return;
    setProsList((prev) => [...prev, newProInput.trim()]);
    setNewProInput('');
  };

  const handleRemovePro = (index) => {
    setProsList((prev) => prev.filter((_, idx) => idx !== index));
  };

  // اضافه کردن نقطه ضعف
  const handleAddCon = () => {
    if (!newConInput.trim()) return;
    setConsList((prev) => [...prev, newConInput.trim()]);
    setNewConInput('');
  };

  const handleRemoveCon = (index) => {
    setConsList((prev) => prev.filter((_, idx) => idx !== index));
  };

  // اگر هنوز وضعیت احراز هویت در حال بارگذاری است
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

  // محافظ دسترسی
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

  // تغییر نقش کاربر
  const handleToggleUserRole = async (userId, currentRole) => {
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

  // مسدودسازی کاربر
  const handleBanUser = async (userId) => {
    try {
      const res = await fetch(`${API_URL}/users/ban/${userId}`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        showToast('success', 'شماره کاربر در لیست مسدودی‌ها ثبت شد.');
      } else {
        showErrorAlert('خطا', data.message || 'خطا در مسدودسازی');
      }
    } catch {
      showErrorAlert('خطا', 'خطای شبکه');
    }
  };

  // حذف کاربر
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

  // حذف دسته‌بندی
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

  // ایجاد یا ویرایش بازی با کلیه فیلدها و فایل‌های آپلودی
  const handleSaveGame = async (e) => {
    e.preventDefault();

    if (gameFormData.selectedPlatforms.length === 0) {
      showErrorAlert('انتخاب پلتفرم', 'حداقل یک پلتفرم را برای بازی انتخاب کنید.');
      return;
    }

    if (gameFormData.selectedGenres.length === 0) {
      showErrorAlert('انتخاب ژانر', 'حداقل یک ژانر را برای بازی انتخاب کنید.');
      return;
    }

    // در حالت ایجاد جدید داشتن کاور اجباری است
    if (!editingGameId && !gameCoverFile) {
      showErrorAlert('تصویر کاور', 'لطفاً تصویر کاور اصلی بازی را آپلود کنید.');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('title', gameFormData.title);
      formData.append('slug', gameFormData.slug || gameFormData.title.toLowerCase().replace(/[^a-zA-Z0-9-]/g, '-'));
      formData.append('tagline', gameFormData.tagline);
      formData.append('description', gameFormData.description);
      formData.append('shortDescription', gameFormData.shortDescription);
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

      if (gameFormData.category) {
        formData.append('category', gameFormData.category);
      }

      // ژانرها و پلتفرم‌های انتخابی
      formData.append('genres', JSON.stringify(gameFormData.selectedGenres));
      formData.append('platforms', JSON.stringify(gameFormData.selectedPlatforms));

      // نقاط قوت و ضعف
      formData.append('pros', JSON.stringify(prosList));
      formData.append('cons', JSON.stringify(consList));

      // تفکیک نمرات
      formData.append(
        'scoreBreakdown',
        JSON.stringify({
          graphics: Number(gameFormData.scoreGraphics),
          gameplay: Number(gameFormData.scoreGameplay),
          story: Number(gameFormData.scoreStory),
          soundtrack: Number(gameFormData.scoreSoundtrack),
        })
      );

      // سیستم مورد نیاز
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

      // کاور در صورت آپلود فایل جدید
      if (gameCoverFile) {
        formData.append('image', gameCoverFile);
      }

      // تصاویر موجود در گالری
      formData.append('gallery', JSON.stringify(existingGallery));

      // فایل‌های جدید اضافه شده به گالری
      galleryFiles.forEach((file) => {
        formData.append('gallery', file);
      });

      const url = editingGameId ? `${API_URL}/catalog/${editingGameId}` : `${API_URL}/catalog`;
      const method = editingGameId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method: method,
        credentials: 'include',
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        showSuccessAlert(
          editingGameId ? 'ویرایش با موفقیت انجام شد' : 'بازی با موفقیت ثبت شد',
          editingGameId
            ? 'اطلاعات، نقد، نمرات و تصاویر بازی با موفقیت به‌روزرسانی شدند.'
            : 'بازی به همراه کاور، اسکرین‌شات‌ها، نقد تخصصی و مشخصات در کاتالوگ منتشر گردید.'
        );
        setIsGameModalOpen(false);
        setEditingGameId(null);
        setGameFormData(INITIAL_GAME_FORM);
        setGameCoverFile(null);
        setGameCoverPreview(null);
        setGalleryFiles([]);
        setGalleryPreviews([]);
        setExistingGallery([]);
        setProsList([]);
        setConsList([]);
        fetchGames();
      } else {
        showErrorAlert('خطا در ذخیره بازی', data.message || 'خطایی رخ داد.');
      }
    } catch {
      showErrorAlert('خطا', 'خطای سرور در ذخیره بازی');
    }
  };

  // ایجاد دسته‌بندی جدید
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
        showSuccessAlert('موفقیت', 'دسته‌بندی جدید با موفقیت ایجاد شد.');
        setIsCategoryModalOpen(false);
        setCategoryFormData({ title: '', name: '' });
        fetchCategories();
      } else {
        showErrorAlert('خطا', data.message || 'خطا در ساخت دسته‌بندی');
      }
    } catch {
      showErrorAlert('خطا', 'خطای شبکه');
    }
  };

  // حذف بازی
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
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* دکوراسیون پس‌زمینه نئونی */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* هدر پنل مدیریت */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-900/60 backdrop-blur-xl border border-green-500/20 rounded-3xl p-6 sm:p-8 mb-8 shadow-[0_0_50px_rgba(74,222,128,0.1)]">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/40 flex items-center justify-center text-green-400 shadow-[0_0_20px_rgba(74,222,128,0.2)]">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-white">پنل مدیریت گیم‌هاب</h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 font-bold">
                  مدیر ارشد
                </span>
              </div>
              <p className="text-gray-400 text-xs sm:text-sm mt-1">
                خوش آمدید <strong className="text-white">{user.name || user.username}</strong> | کنترل و مدیریت بازی‌ها، کاربران و دسته‌بندی‌ها
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadAllData}
              disabled={loadingData}
              className="flex items-center gap-2 px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-xl text-xs font-bold transition-all cursor-pointer border border-gray-700"
            >
              <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin text-green-400' : ''}`} />
              <span>به‌روزرسانی داده‌ها</span>
            </button>

            <Link
              href="/"
              className="px-4 py-2.5 bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/30 rounded-xl text-xs font-bold transition-all text-center"
            >
              مشاهده سایت
            </Link>
          </div>
        </div>

        {/* تب‌های ناوبری پنل مدیریت */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${activeTab === 'overview'
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-black shadow-[0_0_20px_rgba(74,222,128,0.3)]'
                : 'bg-gray-900/60 text-gray-400 hover:text-white border border-gray-800'
              }`}
          >
            <Activity className="w-4 h-4" />
            <span>داشبورد و آمار کلی</span>
          </button>

          <button
            onClick={() => setActiveTab('games')}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${activeTab === 'games'
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-black shadow-[0_0_20px_rgba(74,222,128,0.3)]'
                : 'bg-gray-900/60 text-gray-400 hover:text-white border border-gray-800'
              }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>مدیریت بازی‌ها ({games.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${activeTab === 'categories'
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-black shadow-[0_0_20px_rgba(74,222,128,0.3)]'
                : 'bg-gray-900/60 text-gray-400 hover:text-white border border-gray-800'
              }`}
          >
            <FolderTree className="w-4 h-4" />
            <span>دسته‌بندی‌ها ({categories.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${activeTab === 'users'
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-black shadow-[0_0_20px_rgba(74,222,128,0.3)]'
                : 'bg-gray-900/60 text-gray-400 hover:text-white border border-gray-800'
              }`}
          >
            <Users className="w-4 h-4" />
            <span>مدیریت کاربران ({usersList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('requests')}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${activeTab === 'requests'
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-black shadow-[0_0_20px_rgba(74,222,128,0.3)]'
                : 'bg-gray-900/60 text-gray-400 hover:text-white border border-gray-800'
              }`}
          >
            <Send className="w-4 h-4" />
            <span>درخواست‌های بازی ({gameRequests.length})</span>
            {gameRequests.filter((r) => r.status === 'pending').length > 0 && (
              <span className="px-1.5 py-0.5 bg-yellow-500 text-black rounded-full text-[10px] font-black animate-pulse">
                {gameRequests.filter((r) => r.status === 'pending').length} جدید
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('comments')}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${activeTab === 'comments'
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-black shadow-[0_0_20px_rgba(74,222,128,0.3)]'
                : 'bg-gray-900/60 text-gray-400 hover:text-white border border-gray-800'
              }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>بررسی دیدگاه‌ها ({commentsList.length})</span>
            {commentsList.filter((c) => c.isAccepted === 0).length > 0 && (
              <span className="px-1.5 py-0.5 bg-yellow-500 text-black rounded-full text-[10px] font-black animate-pulse">
                {commentsList.filter((c) => c.isAccepted === 0).length} در انتظار
              </span>
            )}
          </button>
        </div>

        {/* ======================= تب ۱: داشبورد و آمار کلی ======================= */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-5 relative overflow-hidden group hover:border-green-500/40 transition-all">
                <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/10 rounded-full blur-2xl group-hover:bg-green-500/20 transition-all"></div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-xs font-bold">تعداد کل بازی‌ها</span>
                  <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                    <Gamepad2 className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white mb-1">{games.length}</div>
                <p className="text-[11px] text-green-400 font-bold">بازی‌های ثبت‌شده در کاتالوگ</p>
              </div>

              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-5 relative overflow-hidden group hover:border-emerald-500/40 transition-all">
                <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all"></div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-xs font-bold">کل کاربران ثبت‌نامی</span>
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white mb-1">{usersList.length}</div>
                <p className="text-[11px] text-emerald-400 font-bold">حساب‌های تایید شده با OTP</p>
              </div>

              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-5 relative overflow-hidden group hover:border-cyan-500/40 transition-all">
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all"></div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-xs font-bold">دسته‌بندی‌های فعال</span>
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <FolderTree className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white mb-1">{categories.length}</div>
                <p className="text-[11px] text-cyan-400 font-bold">ژانرها و دسته‌ها</p>
              </div>

              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-5 relative overflow-hidden group hover:border-orange-500/40 transition-all">
                <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-all"></div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-xs font-bold">درخواست‌های بازی</span>
                  <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                    <Send className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white mb-1">{gameRequests.length}</div>
                <p className="text-[11px] text-orange-400 font-bold">درخواست‌های ثبت‌شده کاربران</p>
              </div>

              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-5 relative overflow-hidden group hover:border-yellow-500/40 transition-all">
                <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-500/10 rounded-full blur-2xl group-hover:bg-yellow-500/20 transition-all"></div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-xs font-bold">مدیران فعال سایت</span>
                  <div className="w-9 h-9 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400">
                    <Shield className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white mb-1">
                  {usersList.filter((u) => u.role === 'ADMIN').length}
                </div>
                <p className="text-[11px] text-yellow-400 font-bold">با دسترسی سطح ادمین</p>
              </div>
            </div>

            {/* بخش دسترسی سریع */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-400 flex items-center justify-center mb-3">
                    <Plus className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">افزودن بازی جدید</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    ثبت نقد تخصصی، آپلود کاور و گالری، موتور بازی و مشخصات کامل
                  </p>
                </div>
                <button
                  onClick={handleOpenCreateModal}
                  className="mt-4 w-full py-2.5 bg-green-500 hover:bg-green-400 text-black font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  افزودن بازی
                </button>
              </div>

              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3">
                    <FolderTree className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">ایجاد دسته‌بندی جدید</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    تعریف دسته‌بندی‌ها و سبک‌های بازی جدید
                  </p>
                </div>
                <button
                  onClick={() => setIsCategoryModalOpen(true)}
                  className="mt-4 w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  افزودن دسته‌بندی
                </button>
              </div>

              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">مدیریت کاربران</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    بررسی کاربران، انتصاب ادمین و مسدودسازی
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('users')}
                  className="mt-4 w-full py-2.5 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl text-xs transition-all cursor-pointer border border-gray-700"
                >
                  مشاهده لیست کاربران
                </button>
              </div>

              <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center mb-3">
                    <Send className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">درخواست‌های کاربران</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    مشاهده درخواست‌های بازی و تغییر وضعیت
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('requests')}
                  className="mt-4 w-full py-2.5 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  بررسی درخواست‌ها ({gameRequests.length})
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ======================= تب ۲: مدیریت بازی‌ها ======================= */}
        {activeTab === 'games' && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-900/40 p-5 rounded-3xl border border-gray-800">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="جستجوی بازی در کاتالوگ..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-950 text-white pr-10 pl-4 py-2.5 rounded-xl border border-gray-800 text-xs focus:outline-none focus:border-green-500"
                />
              </div>

              <button
                onClick={handleOpenCreateModal}
                className="flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-400 text-black font-bold rounded-xl text-xs transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.2)] w-full sm:w-auto justify-center"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن بازی جدید (با نقد و جزییات)</span>
              </button>
            </div>

            {/* جدول بازی‌ها */}
            <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-gray-950/80 text-gray-400 border-b border-gray-800">
                    <tr>
                      <th className="p-4">عنوان بازی</th>
                      <th className="p-4">دسته‌بندی</th>
                      <th className="p-4">پلتفرم‌ها</th>
                      <th className="p-4">سازنده / موتور</th>
                      <th className="p-4">امتیاز</th>
                      <th className="p-4">وضعیت</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/60">
                    {games
                      .filter((g) => g.title?.toLowerCase().includes(searchTerm.toLowerCase()))
                      .map((game) => (
                        <tr key={game._id} className="hover:bg-gray-800/30 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-11 h-11 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center text-green-400 font-bold overflow-hidden shrink-0">
                                {game.image ? (
                                  <img
                                    src={`http://localhost:5000/games/covers/${game.image}`}
                                    alt={game.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      e.target.style.display = 'none';
                                    }}
                                  />
                                ) : (
                                  <Gamepad2 className="w-5 h-5" />
                                )}
                              </div>
                              <div>
                                <span className="font-bold text-white block text-sm">{game.title}</span>
                                <span className="text-gray-500 text-[11px] font-mono">{game.slug}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-gray-300">
                            {game.category?.title || 'عمومی'}
                          </td>
                          <td className="p-4">
                            <div className="flex flex-wrap gap-1 max-w-[200px]">
                              {Array.isArray(game.platforms)
                                ? game.platforms.map((p, idx) => (
                                  <span key={idx} className="px-1.5 py-0.5 bg-gray-800 text-gray-300 rounded text-[10px]">
                                    {p}
                                  </span>
                                ))
                                : game.platforms}
                            </div>
                          </td>
                          <td className="p-4 text-gray-400">
                            <div>{game.developer || game.publisher || '-'}</div>
                            {game.engine && <div className="text-[10px] text-green-400/80 font-mono">{game.engine}</div>}
                          </td>
                          <td className="p-4">
                            <span className="px-2.5 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-lg font-bold">
                              ★ {game.ratingAverage || 8.5}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className="px-2.5 py-1 bg-gray-800 text-gray-300 rounded-lg text-[10px]">
                              {game.status === 'released' ? 'منتشر شده' : game.status}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => handleOpenEditModal(game)}
                                className="p-2 text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/10 rounded-xl transition-all cursor-pointer"
                                title="ویرایش کامل مشخصات بازی"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteGame(game._id)}
                                className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                                title="حذف بازی"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    {games.length === 0 && (
                      <tr>
                        <td colSpan={7} className="text-center p-8 text-gray-500">
                          هیچ بازی‌ای در کاتالوگ ثبت نشده است. با دکمه بالا اولین بازی را اضافه کنید.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================= تب ۳: مدیریت دسته‌بندی‌ها ======================= */}
        {activeTab === 'categories' && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between bg-gray-900/40 p-5 rounded-3xl border border-gray-800">
              <h3 className="text-base font-bold text-white">فهرست ژانرها و دسته‌بندی‌ها</h3>
              <button
                onClick={() => setIsCategoryModalOpen(true)}
                className="flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-400 text-black font-bold rounded-xl text-xs transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.2)]"
              >
                <Plus className="w-4 h-4" />
                <span>دسته‌بندی جدید</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {categories.map((cat) => (
                <div
                  key={cat._id}
                  className="bg-gray-900/40 border border-gray-800 rounded-2xl p-5 flex items-center justify-between hover:border-gray-700 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                      <FolderTree className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">{cat.title}</h4>
                      <span className="text-xs text-gray-500 font-mono">{cat.name}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteCategory(cat._id)}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                    title="حذف دسته‌بندی"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {categories.length === 0 && (
                <div className="col-span-full p-8 text-center text-gray-500 bg-gray-900/20 rounded-2xl border border-gray-800">
                  هنوز دسته‌بندی ثبت نشده است.
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================= تب ۴: مدیریت کاربران ======================= */}
        {activeTab === 'users' && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between bg-gray-900/40 p-5 rounded-3xl border border-gray-800">
              <h3 className="text-base font-bold text-white">کاربران ثبت‌نام شده در سامانه ({usersList.length})</h3>
              <button
                onClick={fetchUsers}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>تازه‌سازی لیست</span>
              </button>
            </div>

            <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-gray-950/80 text-gray-400 border-b border-gray-800">
                    <tr>
                      <th className="p-4">کاربر</th>
                      <th className="p-4">ایمیل</th>
                      <th className="p-4">شماره موبایل</th>
                      <th className="p-4">نقش فعلی</th>
                      <th className="p-4 text-center">تغییر نقش</th>
                      <th className="p-4 text-center">مسدودسازی</th>
                      <th className="p-4 text-center">حذف حساب</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/60">
                    {usersList.map((u) => (
                      <tr key={u._id} className="hover:bg-gray-800/30 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 font-bold">
                              {u.name ? u.name[0] : 'U'}
                            </div>
                            <div>
                              <span className="font-bold text-white block">{u.name || 'بدون نام'}</span>
                              <span className="text-gray-500 text-[10px] font-mono">@{u.username}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-gray-300 font-mono">{u.email}</td>
                        <td className="p-4 text-gray-400 font-mono">{u.phone || '-'}</td>
                        <td className="p-4">
                          <span
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${u.role === 'ADMIN'
                                ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30'
                                : 'bg-gray-800 text-gray-400'
                              }`}
                          >
                            {u.role === 'ADMIN' ? 'مدیر (ADMIN)' : 'کاربر عادی'}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handleToggleUserRole(u._id, u.role)}
                            className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-green-400 rounded-lg text-[11px] font-bold transition-all cursor-pointer border border-gray-700"
                          >
                            {u.role === 'ADMIN' ? 'تبدیل به کاربر' : 'ارتقا به مدیر'}
                          </button>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handleBanUser(u._id)}
                            className="p-1.5 text-orange-400 hover:text-orange-300 hover:bg-orange-500/10 rounded-lg transition-all cursor-pointer"
                            title="مسدود کردن شماره کاربر"
                          >
                            <Ban className="w-4 h-4" />
                          </button>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handleDeleteUser(u._id)}
                            className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all cursor-pointer"
                            title="حذف دائمی کاربر"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================= تب ۵: مدیریت درخواست‌های بازی کاربران ======================= */}
        {activeTab === 'requests' && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-900/40 p-5 rounded-3xl border border-gray-800">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Send className="w-5 h-5 text-green-400" />
                  <span>درخواست‌های ثبت‌شده توسط کاربران ({gameRequests.length})</span>
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  بررسی، تعیین وضعیت (در صف، در حال نگارش، تکمیل‌شده یا ردشده) و تغییر آنی
                </p>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={fetchGameRequests}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>تازه‌سازی</span>
                </button>
              </div>
            </div>

            {/* جدول درخواست‌ها */}
            <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-gray-950/80 text-gray-400 border-b border-gray-800">
                    <tr>
                      <th className="p-4">عنوان بازی درخواستی</th>
                      <th className="p-4">پلتفرم</th>
                      <th className="p-4">نوع محتوا</th>
                      <th className="p-4">کاربر درخواست‌دهنده</th>
                      <th className="p-4 text-center">تعداد آرا</th>
                      <th className="p-4">توضیحات کاربر</th>
                      <th className="p-4 text-center">وضعیت فعلی</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/60">
                    {gameRequests.map((req) => (
                      <tr key={req._id} className="hover:bg-gray-800/30 transition-colors">
                        <td className="p-4">
                          <div className="font-bold text-white text-sm">{req.title}</div>
                          <span className="text-gray-500 text-[10px]">
                            {new Date(req.createdAt).toLocaleDateString('fa-IR')}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="px-2 py-0.5 bg-gray-800 text-gray-300 rounded-md text-[11px] font-mono">
                            {req.platform}
                          </span>
                        </td>
                        <td className="p-4 text-gray-300">
                          {req.requestTypeLabel || req.requestType}
                        </td>
                        <td className="p-4">
                          <div className="text-white font-bold">{req.user?.name || req.userName || 'کاربر مهمان'}</div>
                          {req.email && <div className="text-gray-500 text-[10px] font-mono">{req.email}</div>}
                        </td>
                        <td className="p-4 text-center">
                          <span className="px-2.5 py-1 bg-green-500/10 text-green-400 border border-green-500/30 rounded-lg font-bold font-mono">
                            👍 {req.votes || 1}
                          </span>
                        </td>
                        <td className="p-4 max-w-[220px]">
                          {req.description ? (
                            <div className="flex items-center gap-2">
                              <p className="text-gray-400 text-xs truncate flex-1" title={req.description}>
                                {req.description}
                              </p>
                              <button
                                type="button"
                                onClick={() => setSelectedRequestModal(req)}
                                className="px-2 py-1 bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/30 rounded-lg text-[10px] font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1"
                                title="مشاهده کامل توضیحات و جزئیات"
                              >
                                <Eye className="w-3 h-3" />
                                <span>مشاهده</span>
                              </button>
                            </div>
                          ) : (
                            <span className="text-gray-600 text-xs">-</span>
                          )}
                        </td>
                        <td className="p-4 text-center">
                          <select
                            value={req.status || 'pending'}
                            onChange={(e) => handleUpdateRequestStatus(req._id, e.target.value)}
                            className={`p-1.5 rounded-xl text-xs font-bold border outline-none cursor-pointer ${req.status === 'completed'
                                ? 'bg-green-500/20 text-green-400 border-green-500/40'
                                : req.status === 'in-progress'
                                  ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40'
                                  : req.status === 'rejected'
                                    ? 'bg-red-500/20 text-red-400 border-red-500/40'
                                    : 'bg-gray-800 text-gray-300 border-gray-700'
                              }`}
                          >
                            <option value="pending" className="bg-gray-950 text-gray-300">در صف بررسی</option>
                            <option value="in-progress" className="bg-gray-950 text-yellow-400">در حال نگارش</option>
                            <option value="completed" className="bg-gray-950 text-green-400">تکمیل و منتشر شد</option>
                            <option value="rejected" className="bg-gray-950 text-red-400">رد شده</option>
                          </select>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handleDeleteGameRequest(req._id)}
                            className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all cursor-pointer"
                            title="حذف این درخواست"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {gameRequests.length === 0 && (
                      <tr>
                        <td colSpan={8} className="text-center p-8 text-gray-500">
                          هیچ درخواستی توسط کاربران ثبت نشده است.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ======================= تب ۶: مدیریت و بررسی دیدگاه‌های کاربران ======================= */}
        {activeTab === 'comments' && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white">بررسی و تایید دیدگاه‌های کاربران</h2>
                <p className="text-gray-400 text-xs sm:text-sm">
                  دیدگاه‌های ارسال شده توسط کاربران ابتدا باید توسط ادمین تایید شوند تا در صفحه بازی منتشر گردند.
                </p>
              </div>

              <button
                onClick={fetchComments}
                className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 border border-gray-800 text-gray-300 rounded-xl text-xs font-bold transition-all self-start cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 text-green-400" />
                <span>تازه‌سازی دیدگاه‌ها</span>
              </button>
            </div>

            {/* جدول دیدگاه‌ها */}
            <div className="bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-gray-950/80 text-gray-400 border-b border-gray-800">
                    <tr>
                      <th className="p-4">بازی مربوطه</th>
                      <th className="p-4">کاربر نویسنده</th>
                      <th className="p-4 text-center">نوع / وضعیت تگ</th>
                      <th className="p-4 text-center">امتیاز</th>
                      <th className="p-4">متن دیدگاه / ریپلای</th>
                      <th className="p-4 text-center">تاریخ ارسال</th>
                      <th className="p-4 text-center">وضعیت تایید</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/60">
                    {commentsList.map((cmt) => (
                      <tr key={cmt._id} className="hover:bg-gray-800/30 transition-colors">
                        <td className="p-4">
                          <div className="font-bold text-white text-sm">
                            {cmt.game?.title || 'بازی حذف شده'}
                          </div>
                          {cmt.game?.slug && (
                            <Link
                              href={`/games/${cmt.game.slug}`}
                              target="_blank"
                              className="text-green-400 hover:underline text-[10px] block mt-0.5"
                            >
                              مشاهده صفحه بازی
                            </Link>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="text-white font-bold">{cmt.user?.name || cmt.user?.username || 'کاربر'}</div>
                          <div className="text-gray-500 text-[10px] font-mono">{cmt.user?.email || cmt.user?.username}</div>
                        </td>

                        {/* برچسب اسپویل و نوع دیدگاه */}
                        <td className="p-4 text-center">
                          <div className="flex flex-col items-center gap-1">
                            {cmt.isSpoiler ? (
                              <span className="px-2 py-0.5 bg-red-500/20 text-red-400 border border-red-500/40 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                                <AlertTriangle className="w-3 h-3" />
                                حاوی اسپویل
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 bg-gray-800 text-gray-400 rounded-lg text-[10px] font-bold">
                                بدون اسپویل
                              </span>
                            )}

                            {cmt.isAnswer && (
                              <span className="px-2 py-0.5 bg-green-500/10 text-green-400 border border-green-500/30 rounded-lg text-[10px] font-bold flex items-center gap-1">
                                <CornerDownLeft className="w-3 h-3" />
                                پاسخ به کاربر
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="p-4 text-center">
                          {!cmt.isAnswer ? (
                            <span className="px-2 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 rounded-lg font-bold font-mono">
                              ★ {cmt.score || 9} / ۱۰
                            </span>
                          ) : (
                            <span className="text-gray-500 text-[11px]">-</span>
                          )}
                        </td>

                        <td className="p-4 max-w-[280px]">
                          <div className="space-y-1.5">
                            {/* پیش‌نمایش کامنت والد در صورت ریپلای */}
                            {cmt.isAnswer && cmt.mainComment && (
                              <div className="p-2 bg-gray-950/80 rounded-xl border border-gray-800/80 text-[11px] text-gray-400 flex items-center gap-1.5 truncate">
                                <CornerDownLeft className="w-3 h-3 text-green-400 shrink-0" />
                                <span className="font-bold text-gray-300 shrink-0">
                                  در پاسخ به {cmt.mainComment.user?.name || cmt.mainComment.user?.username || 'کاربر'}:
                                </span>
                                <span className="truncate text-gray-400">"{cmt.mainComment.body}"</span>
                              </div>
                            )}

                            <div className="flex items-center gap-2">
                              <p className="text-gray-200 text-xs truncate flex-1" title={cmt.body}>
                                {cmt.body}
                              </p>
                              <button
                                type="button"
                                onClick={() => setSelectedCommentModal(cmt)}
                                className="px-2 py-1 bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/30 rounded-lg text-[10px] font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1"
                                title="مشاهده متن کامل و جزئیات ریپلای"
                              >
                                <Eye className="w-3 h-3" />
                                <span>بررسی</span>
                              </button>
                            </div>
                          </div>
                        </td>

                        <td className="p-4 text-center text-gray-400 text-[11px]">
                          {new Date(cmt.createdAt).toLocaleDateString('fa-IR')}
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            {cmt.isAccepted === 1 ? (
                              <span className="px-2.5 py-1 bg-green-500/15 text-green-400 border border-green-500/30 rounded-lg font-bold text-[11px]">
                                منتشر شده
                              </span>
                            ) : cmt.isAccepted === -1 ? (
                              <span className="px-2.5 py-1 bg-red-500/15 text-red-400 border border-red-500/30 rounded-lg font-bold text-[11px]">
                                رد شده
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 bg-yellow-500/15 text-yellow-400 border border-yellow-500/30 rounded-lg font-bold text-[11px] animate-pulse">
                                در انتظار تایید
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            {cmt.isAccepted !== 1 && (
                              <button
                                onClick={() => handleUpdateCommentStatus(cmt._id, 1)}
                                className="px-2.5 py-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/40 rounded-lg text-xs font-bold transition-all cursor-pointer"
                                title="تایید و انتشار دیدگاه"
                              >
                                تایید
                              </button>
                            )}

                            {cmt.isAccepted !== -1 && (
                              <button
                                onClick={() => handleUpdateCommentStatus(cmt._id, -1)}
                                className="px-2.5 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg text-xs font-bold transition-all cursor-pointer"
                                title="رد دیدگاه"
                              >
                                رد
                              </button>
                            )}

                            <button
                              onClick={() => handleDeleteComment(cmt._id)}
                              className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all cursor-pointer"
                              title="حذف دیدگاه"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {commentsList.length === 0 && (
                      <tr>
                        <td colSpan={8} className="text-center p-8 text-gray-500">
                          هیچ دیدگاهی برای نمایش ثبت نشده است.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ======================= مودال مشاهده جزئیات درخواست بازی ======================= */}
      {selectedRequestModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[99999] flex items-center justify-center p-4">
          <div className="bg-gray-950 border border-green-500/30 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-[0_0_50px_rgba(74,222,128,0.25)] flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-gray-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400">
                  <Gamepad2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">{selectedRequestModal.title}</h3>
                  <span className="text-[11px] text-gray-400">
                    پلتفرم: {selectedRequestModal.platform} • {selectedRequestModal.requestTypeLabel || selectedRequestModal.requestType}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedRequestModal(null)}
                className="p-2 text-gray-400 hover:text-white bg-gray-900 rounded-xl cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* اطلاعات درخواست‌دهنده */}
            <div className="grid grid-cols-2 gap-3 bg-gray-900/50 p-3.5 rounded-2xl border border-gray-800/80 text-xs">
              <div>
                <span className="text-gray-500 block mb-1">ارسال کننده:</span>
                <span className="text-white font-bold">
                  {selectedRequestModal.user?.name || selectedRequestModal.userName || 'کاربر مهمان'}
                </span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">ایمیل جهت اطلاع:</span>
                <span className="text-gray-300 font-mono text-[11px]">
                  {selectedRequestModal.email || 'ثبت نشده'}
                </span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">تعداد آرا:</span>
                <span className="text-green-400 font-bold font-mono">
                  👍 {selectedRequestModal.votes || 1} رای
                </span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">تاریخ ثبت:</span>
                <span className="text-gray-300">
                  {new Date(selectedRequestModal.createdAt).toLocaleDateString('fa-IR')}
                </span>
              </div>
            </div>

            {/* متن کامل توضیحات */}
            <div>
              <span className="text-xs text-gray-400 font-bold block mb-2">توضیحات و نکات کاربر:</span>
              <div className="bg-gray-900/80 p-4 rounded-2xl border border-gray-800 text-gray-200 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto">
                {selectedRequestModal.description || 'توضیحاتی برای این درخواست ثبت نشده است.'}
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedRequestModal(null)}
                className="px-5 py-2.5 bg-green-500 text-black font-black rounded-xl text-xs hover:bg-green-400 transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.2)]"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================= مودال جامع مشاهده دیدگاه کاربر ======================= */}
      {selectedCommentModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[99999] flex items-center justify-center p-4">
          <div className="bg-gray-950 border border-green-500/30 rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-[0_0_50px_rgba(74,222,128,0.25)] flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-gray-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">
                    بررسی دیدگاه: {selectedCommentModal.game?.title || 'بازی'}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    {!selectedCommentModal.isAnswer && (
                      <span className="text-[11px] text-yellow-400 font-bold">
                        امتیاز کاربر: ★ {selectedCommentModal.score || 9} از ۱۰
                      </span>
                    )}
                    {selectedCommentModal.isSpoiler && (
                      <span className="px-2 py-0.5 bg-red-500/20 text-red-400 border border-red-500/30 rounded-md text-[10px] font-bold flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        علامت‌گذاری شده به عنوان اسپویلر
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedCommentModal(null)}
                className="p-2 text-gray-400 hover:text-white bg-gray-900 rounded-xl cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* اطلاعات کاربر */}
            <div className="grid grid-cols-2 gap-3 bg-gray-900/50 p-3.5 rounded-2xl border border-gray-800/80 text-xs">
              <div>
                <span className="text-gray-500 block mb-1">کاربر نویسنده:</span>
                <span className="text-white font-bold">
                  {selectedCommentModal.user?.name || selectedCommentModal.user?.username || 'کاربر'}
                </span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">ایمیل:</span>
                <span className="text-gray-300 font-mono text-[11px]">
                  {selectedCommentModal.user?.email || 'نامشخص'}
                </span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">تاریخ ارسال:</span>
                <span className="text-gray-300">
                  {new Date(selectedCommentModal.createdAt).toLocaleDateString('fa-IR')}
                </span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">وضعیت فعلی:</span>
                <span className="text-green-400 font-bold">
                  {selectedCommentModal.isAccepted === 1
                    ? 'منتشر شده'
                    : selectedCommentModal.isAccepted === -1
                      ? 'رد شده'
                      : 'در انتظار بررسی'}
                </span>
              </div>
            </div>

            {/* اگر این دیدگاه ریپلای به پیام دیگری است */}
            {selectedCommentModal.isAnswer && (
              <div className="bg-gray-900/80 p-4 rounded-2xl border border-green-500/30 space-y-2">
                <div className="flex items-center gap-2 text-green-400 text-xs font-bold">
                  <CornerDownLeft className="w-4 h-4" />
                  <span>این پیام پاسخی است به دیدگاه زیر:</span>
                </div>

                {selectedCommentModal.mainComment ? (
                  <div className="bg-black/50 p-3 rounded-xl border border-gray-800 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between text-gray-400 text-[11px]">
                      <span className="text-white font-bold">
                        {selectedCommentModal.mainComment.user?.name || selectedCommentModal.mainComment.user?.username || 'کاربر گیم‌هاب'}
                      </span>
                      {selectedCommentModal.mainComment.createdAt && (
                        <span>
                          {new Date(selectedCommentModal.mainComment.createdAt).toLocaleDateString('fa-IR')}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-300 text-xs leading-relaxed whitespace-pre-wrap">
                      {selectedCommentModal.mainComment.body}
                    </p>
                  </div>
                ) : (
                  <p className="text-gray-500 text-xs italic">
                    دیدگاه اصلی اولیه ممکن است از سیستم حذف شده باشد.
                  </p>
                )}
              </div>
            )}

            {/* متن دیدگاه اصلی یا پاسخ */}
            <div>
              <span className="text-xs text-gray-400 font-bold block mb-2">
                {selectedCommentModal.isAnswer ? 'متن پاسخ کاربر:' : 'متن دیدگاه کاربر:'}
              </span>
              <div className="bg-gray-900/80 p-4 rounded-2xl border border-gray-800 text-gray-200 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto">
                {selectedCommentModal.body}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleUpdateCommentStatus(selectedCommentModal._id, 1);
                    setSelectedCommentModal(null);
                  }}
                  className="px-4 py-2 bg-green-500 hover:bg-green-400 text-black font-black rounded-xl text-xs transition-all cursor-pointer"
                >
                  تایید و انتشار
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleUpdateCommentStatus(selectedCommentModal._id, -1);
                    setSelectedCommentModal(null);
                  }}
                  className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/40 font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  رد دیدگاه
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCommentModal(null)}
                className="px-4 py-2 bg-gray-900 text-gray-300 font-bold rounded-xl text-xs hover:bg-gray-800 transition-all cursor-pointer"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================= مودال جامع و پیشرفته افزودن / ویرایش بازی ======================= */}
      {isGameModalOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-5">
          <div className="bg-gray-950 border border-green-500/30 rounded-3xl p-6 sm:p-8 max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-[0_0_70px_rgba(74,222,128,0.2)]">
            {/* هدر مودال */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${editingGameId ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400' : 'bg-green-500/10 border-green-500/30 text-green-400'}`}>
                  {editingGameId ? <Edit className="w-5 h-5" /> : <Gamepad2 className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-white">
                    {editingGameId ? `ویرایش بازی: ${gameFormData.title || 'در حال ویرایش'}` : 'ثبت و انتشار بازی جدید در کاتالوگ'}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {editingGameId
                      ? 'به‌روزرسانی مشخصات فنی، نمرات تخصصی ۴ گانه، ژانرها و تصاویر بازی'
                      : 'انتخاب گزینه‌ای پلتفرم‌ها و ژانرها، آپلود تصاویر کاور و گالری، نقد تخصصی'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsGameModalOpen(false)}
                className="p-2 text-gray-400 hover:text-white bg-gray-900 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveGame} className="flex flex-col gap-6 text-xs sm:text-sm">
              {/* بخش ۱: اطلاعات پایه و شناسنامه بازی */}
              <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
                <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>۱. اطلاعات اصلی و معرفی بازی</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-gray-300 font-bold mb-1.5">عنوان بازی *</label>
                    <input
                      type="text"
                      required
                      value={gameFormData.title}
                      onChange={(e) => setGameFormData({ ...gameFormData, title: e.target.value })}
                      placeholder="مثال: Cyberpunk 2077 یا Elden Ring"
                      className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1.5">اسلاگ یکتا (URL Slug)</label>
                    <input
                      type="text"
                      value={gameFormData.slug}
                      onChange={(e) => setGameFormData({ ...gameFormData, slug: e.target.value })}
                      placeholder="cyberpunk-2077 (اختیاری)"
                      className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1.5">شعار یا معرفی یک‌خطی بازی (Tagline)</label>
                  <input
                    type="text"
                    value={gameFormData.tagline}
                    onChange={(e) => setGameFormData({ ...gameFormData, tagline: e.target.value })}
                    placeholder="مثال: شب در نایت سیتی هیچ‌گاه به پایان نمی‌رسد..."
                    className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* بخش ۲: انتخاب ژانرها و تگ‌های فرعی به صورت گزینه‌ای */}
              <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    <span>۲. ژانرها و سبک‌های بازی (کلیک کنید تا تیک بخورد) *</span>
                  </h4>
                  <span className="text-[11px] text-gray-400 font-bold">
                    انتخاب شده: {gameFormData.selectedGenres.length} ژانر
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-1">
                  {availableGenres.map((genre) => {
                    const isSelected = gameFormData.selectedGenres.includes(genre);
                    return (
                      <button
                        key={genre}
                        type="button"
                        onClick={() => toggleGenre(genre)}
                        className={`p-2.5 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer border ${isSelected
                            ? 'bg-green-500/20 text-green-400 border-green-500/60 shadow-[0_0_12px_rgba(74,222,128,0.15)]'
                            : 'bg-gray-950 text-gray-400 border-gray-800 hover:border-gray-700 hover:text-white'
                          }`}
                      >
                        <span className="truncate">{genre}</span>
                        <div
                          className={`w-3.5 h-3.5 rounded flex items-center justify-center border shrink-0 mr-1.5 ${isSelected
                              ? 'bg-green-500 border-green-400 text-black'
                              : 'border-gray-700 bg-gray-900'
                            }`}
                        >
                          {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* بخش ۳: انتخاب پلتفرم‌ها (تیک زدن) */}
              <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                    <Gamepad2 className="w-4 h-4" />
                    <span>۳. پلتفرم‌های مقصد بازی (کلیک کنید تا تیک بخورد) *</span>
                  </h4>
                  <span className="text-[11px] text-gray-400 font-bold">
                    انتخاب شده: {gameFormData.selectedPlatforms.length} پلتفرم
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                  {availablePlatforms.map((plat) => {
                    const isSelected = gameFormData.selectedPlatforms.includes(plat);
                    return (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => togglePlatform(plat)}
                        className={`p-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer border ${isSelected
                            ? 'bg-green-500/20 text-green-400 border-green-500/60 shadow-[0_0_15px_rgba(74,222,128,0.2)]'
                            : 'bg-gray-950 text-gray-400 border-gray-800 hover:border-gray-700 hover:text-white'
                          }`}
                      >
                        <span>{plat}</span>
                        <div
                          className={`w-4 h-4 rounded-md flex items-center justify-center border ${isSelected
                              ? 'bg-green-500 border-green-400 text-black'
                              : 'border-gray-700 bg-gray-900'
                            }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* بخش ۴: سازنده، ناشر و موتور بازی‌سازی */}
              <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
                <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  <span>۴. مشخصات فنی، توسعه‌دهنده، ناشر و موتور بازی</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1.5">استودیو / توسعه‌دهنده</label>
                    <input
                      type="text"
                      value={gameFormData.developer}
                      onChange={(e) => setGameFormData({ ...gameFormData, developer: e.target.value })}
                      placeholder="مثال: FromSoftware یا CD Projekt RED"
                      className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1.5">ناشر (Publisher)</label>
                    <input
                      type="text"
                      value={gameFormData.publisher}
                      onChange={(e) => setGameFormData({ ...gameFormData, publisher: e.target.value })}
                      placeholder="مثال: Sony Interactive, Bandai Namco"
                      className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1.5">موتور بازی‌سازی (Game Engine)</label>
                    <input
                      type="text"
                      value={gameFormData.engine}
                      onChange={(e) => setGameFormData({ ...gameFormData, engine: e.target.value })}
                      placeholder="مثال: Unreal Engine 5, REDengine 4"
                      className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1.5">تاریخ انتشار</label>
                    <input
                      type="text"
                      value={gameFormData.releaseDate}
                      onChange={(e) => setGameFormData({ ...gameFormData, releaseDate: e.target.value })}
                      placeholder="مثال: ۱۰ دسامبر ۲۰۲۰ یا ۲۰۲۴"
                      className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1.5">وضعیت انتشار</label>
                    <select
                      value={gameFormData.status}
                      onChange={(e) => setGameFormData({ ...gameFormData, status: e.target.value })}
                      className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none"
                    >
                      <option value="released">منتشر شده (Released)</option>
                      <option value="coming-soon">به‌زودی (Coming Soon)</option>
                      <option value="early-access">دسترسی زودهنگام (Early Access)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1.5">امتیاز کلی بازی (از ۱۰)</label>
                    <input
                      type="number"
                      step="0.1"
                      min="1"
                      max="10"
                      value={gameFormData.ratingAverage}
                      onChange={(e) => setGameFormData({ ...gameFormData, ratingAverage: e.target.value })}
                      className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* بخش ۵: آپلود تصویر کاور اصلی و آپلود گالری اسکرین‌شات‌ها + تریلر */}
              <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
                <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  <span>۵. آپلود کاور اصلی و اسکرین‌شات‌های بازی</span>
                </h4>

                {/* آپلود کاور اصلی بازی */}
                <div>
                  <label className="block text-gray-300 font-bold mb-1.5 flex items-center justify-between">
                    <span>آپلود تصویر کاور اصلی بازی {!editingGameId && '*'}</span>
                    {editingGameId && gameCoverPreview && (
                      <span className="text-[11px] text-green-400 font-normal">
                        (کاور قبلی موجود است - در صورت تمایل فایل جدید انتخاب کنید)
                      </span>
                    )}
                  </label>
                  <div className="flex flex-col sm:flex-row items-center gap-4 bg-gray-950 p-4 rounded-2xl border border-gray-800">
                    <input
                      type="file"
                      accept="image/*"
                      required={!editingGameId && !gameCoverFile && !gameCoverPreview}
                      onChange={handleCoverChange}
                      className="w-full text-gray-400 text-xs file:ml-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:bg-green-500 file:text-black file:font-black file:cursor-pointer hover:file:bg-green-400"
                    />
                    {gameCoverPreview && (
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="w-20 h-24 rounded-xl overflow-hidden border border-green-500/40 shadow-[0_0_15px_rgba(74,222,128,0.2)]">
                          <img src={gameCoverPreview} alt="cover preview" className="w-full h-full object-cover" />
                        </div>
                        {gameCoverFile && (
                          <span className="text-[10px] text-green-400 font-bold">کاور جدید انتخاب شد</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* آپلود گالری اسکرین‌شات‌ها (چندتایی) */}
                <div>
                  <label className="block text-gray-300 font-bold mb-1.5">
                    آپلود اسکرین‌شات‌ها و عکس‌های داخل بازی (امکان انتخاب همزمان چند عکس)
                  </label>
                  <div className="bg-gray-950 p-4 rounded-2xl border border-gray-800 flex flex-col gap-3">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleGalleryUpload}
                      className="w-full text-gray-400 text-xs file:ml-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:bg-gray-800 file:text-green-400 file:font-bold file:cursor-pointer hover:file:bg-gray-700"
                    />

                    {/* نمایش اسکرین‌شات‌های موجود از قبل در سرور */}
                    {existingGallery.length > 0 && (
                      <div className="pt-1">
                        <span className="text-[11px] text-gray-400 font-bold block mb-1.5">عکس‌های فعلی موجود در گالری:</span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                          {existingGallery.map((imgName, idx) => (
                            <div key={idx} className="relative group rounded-xl overflow-hidden border border-green-500/30 h-20 bg-gray-900">
                              <img
                                src={imgName.startsWith('http') ? imgName : `http://localhost:5000/games/covers/${imgName}`}
                                alt="existing screenshot"
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveExistingGalleryItem(idx)}
                                className="absolute top-1 left-1 p-1 bg-red-500/90 hover:bg-red-500 text-white rounded-lg transition-all cursor-pointer"
                                title="حذف این عکس از گالری"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* پیش‌نمایش عکس‌های جدید انتخاب شده برای آپلود */}
                    {galleryPreviews.length > 0 && (
                      <div className="pt-1">
                        <span className="text-[11px] text-green-400 font-bold block mb-1.5">+ عکس‌های جدید در انتظار آپلود:</span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                          {galleryPreviews.map((previewUrl, idx) => (
                            <div key={idx} className="relative group rounded-xl overflow-hidden border border-green-500/60 h-20 bg-gray-900 shadow-[0_0_12px_rgba(74,222,128,0.2)]">
                              <img src={previewUrl} alt="new screenshot preview" className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() => handleRemoveGalleryItem(idx)}
                                className="absolute top-1 left-1 p-1 bg-red-500 text-white rounded-lg opacity-90 hover:opacity-100 transition-opacity cursor-pointer"
                                title="حذف این عکس"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* لینک تریلر ویدیویی */}
                <div>
                  <label className="block text-gray-300 font-bold mb-1.5 flex items-center gap-1.5">
                    <Video className="w-4 h-4 text-green-400" />
                    <span>لینک ویدیوی تریلر یا گیم‌پلی بازی (آپارات / یوتیوب / MP4)</span>
                  </label>
                  <input
                    type="text"
                    value={gameFormData.trailer}
                    onChange={(e) => setGameFormData({ ...gameFormData, trailer: e.target.value })}
                    placeholder="https://www.aparat.com/v/... یا https://www.youtube.com/embed/..."
                    className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none font-mono"
                  />
                </div>
              </div>

              {/* بخش ۶: نقد کامل، خلاصه و تفکیک نمرات */}
              <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
                <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  <span>۶. نقد و بررسی تخصصی و تفکیک نمرات</span>
                </h4>

                <div>
                  <label className="block text-gray-300 font-bold mb-1.5">خلاصه داستان و مقدمه بازی</label>
                  <textarea
                    rows={2}
                    value={gameFormData.shortDescription}
                    onChange={(e) => setGameFormData({ ...gameFormData, shortDescription: e.target.value })}
                    placeholder="مقدمه‌ای در مورد داستان، جهان بازی و سبک گیم‌پلی..."
                    className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none resize-none"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1.5">متن کامل نقد و بررسی بازی *</label>
                  <textarea
                    rows={5}
                    required
                    value={gameFormData.description}
                    onChange={(e) => setGameFormData({ ...gameFormData, description: e.target.value })}
                    placeholder="بررسی کامل مکانیک‌های گیم‌پلی، گرافیک، هوش مصنوعی، روایت و موسیقی..."
                    className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none resize-none"
                  ></textarea>
                </div>

                {/* بخش نمرات کلی و تخصصی */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-gray-800/80">
                  <div>
                    <label className="block text-green-400 text-xs font-bold mb-1">
                      ★ نمره اختصاصی گیم‌هاب (سایت ما از ۱۰)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="1"
                      max="10"
                      value={gameFormData.siteScore}
                      onChange={(e) => setGameFormData({ ...gameFormData, siteScore: e.target.value })}
                      className="w-full bg-gray-950 text-green-400 font-black p-2.5 rounded-xl border border-green-500/40 font-mono text-center"
                    />
                  </div>

                  <div>
                    <label className="block text-yellow-400 text-xs font-bold mb-1">
                      ★ نمره منتقدین (نمره کلی از ۱۰)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="1"
                      max="10"
                      value={gameFormData.ratingAverage}
                      onChange={(e) => setGameFormData({ ...gameFormData, ratingAverage: e.target.value })}
                      className="w-full bg-gray-950 text-yellow-400 font-black p-2.5 rounded-xl border border-yellow-500/40 font-mono text-center"
                    />
                  </div>

                  <div>
                    <label className="block text-emerald-400 text-xs font-bold mb-1">
                      ★ نمره متاکریتیک / متارنک (از ۱۰۰)
                    </label>
                    <input
                      type="number"
                      step="1"
                      min="1"
                      max="100"
                      value={gameFormData.metaScore}
                      onChange={(e) => setGameFormData({ ...gameFormData, metaScore: e.target.value })}
                      className="w-full bg-gray-950 text-emerald-300 font-black p-2.5 rounded-xl border border-emerald-500/40 font-mono text-center"
                    />
                  </div>
                </div>

                {/* تفکیک نمرات ۴ گانه */}
                <div className="pt-2">
                  <span className="text-xs text-gray-400 font-bold block mb-2">تفکیک نمرات تخصصی ۴ گانه (از ۱۰):</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-gray-400 text-xs font-bold mb-1">گرافیک (Graphics)</label>
                      <input
                        type="number"
                        step="0.1"
                        min="1"
                        max="10"
                        value={gameFormData.scoreGraphics}
                        onChange={(e) => setGameFormData({ ...gameFormData, scoreGraphics: e.target.value })}
                        className="w-full bg-gray-950 text-white p-2.5 rounded-xl border border-gray-800 font-mono text-center"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-xs font-bold mb-1">گیم‌پلی (Gameplay)</label>
                      <input
                        type="number"
                        step="0.1"
                        min="1"
                        max="10"
                        value={gameFormData.scoreGameplay}
                        onChange={(e) => setGameFormData({ ...gameFormData, scoreGameplay: e.target.value })}
                        className="w-full bg-gray-950 text-white p-2.5 rounded-xl border border-gray-800 font-mono text-center"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-xs font-bold mb-1">داستان (Story)</label>
                      <input
                        type="number"
                        step="0.1"
                        min="1"
                        max="10"
                        value={gameFormData.scoreStory}
                        onChange={(e) => setGameFormData({ ...gameFormData, scoreStory: e.target.value })}
                        className="w-full bg-gray-950 text-white p-2.5 rounded-xl border border-gray-800 font-mono text-center"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-xs font-bold mb-1">صداگذاری و موسیقی (Soundtrack)</label>
                      <input
                        type="number"
                        step="0.1"
                        min="1"
                        max="10"
                        value={gameFormData.scoreSoundtrack}
                        onChange={(e) => setGameFormData({ ...gameFormData, scoreSoundtrack: e.target.value })}
                        className="w-full bg-gray-950 text-white p-2.5 rounded-xl border border-gray-800 font-mono text-center"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* بخش ۷: نقاط قوت و نقاط ضعف (Pros & Cons) */}
              <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
                <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>۷. نقاط قوت و نقاط ضعف بازی (Pros & Cons)</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* نقاط قوت */}
                  <div className="flex flex-col gap-2.5 bg-gray-950/60 p-4 rounded-2xl border border-green-500/20">
                    <div className="flex items-center gap-2 text-green-400 font-bold text-xs">
                      <ThumbsUp className="w-4 h-4" />
                      <span>نقاط قوت بازی (Pros)</span>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newProInput}
                        onChange={(e) => setNewProInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddPro())}
                        placeholder="مثال: جهان باز خیره‌کننده و زنده..."
                        className="flex-1 bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-green-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddPro}
                        className="px-3 bg-green-500/20 text-green-400 hover:bg-green-500/30 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        + ثبت
                      </button>
                    </div>

                    <div className="flex flex-col gap-1.5 mt-2">
                      {prosList.map((pro, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-2 px-3 py-2 bg-green-500/10 border border-green-500/20 rounded-xl text-xs text-green-300"
                        >
                          <span className="flex-1">✓ {pro}</span>
                          <button
                            type="button"
                            onClick={() => handleRemovePro(idx)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* نقاط ضعف */}
                  <div className="flex flex-col gap-2.5 bg-gray-950/60 p-4 rounded-2xl border border-red-500/20">
                    <div className="flex items-center gap-2 text-red-400 font-bold text-xs">
                      <ThumbsDown className="w-4 h-4" />
                      <span>نقاط ضعف بازی (Cons)</span>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newConInput}
                        onChange={(e) => setNewConInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCon())}
                        placeholder="مثال: افت فریم در برخی صحنه‌های شلوغ..."
                        className="flex-1 bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-red-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddCon}
                        className="px-3 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        + ثبت
                      </button>
                    </div>

                    <div className="flex flex-col gap-1.5 mt-2">
                      {consList.map((con, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-2 px-3 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-300"
                        >
                          <span className="flex-1">✗ {con}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveCon(idx)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* بخش ۸: حکم و نتیجه نهایی (Final Verdict) */}
              <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-3">
                <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                  <Film className="w-4 h-4" />
                  <span>۸. حکم و نتیجه نهایی (Final Verdict)</span>
                </h4>

                <div>
                  <label className="block text-gray-300 font-bold mb-1.5">جمع‌بندی نهایی نقد و نظر کلی برای گیمرها</label>
                  <textarea
                    rows={3}
                    value={gameFormData.verdict}
                    onChange={(e) => setGameFormData({ ...gameFormData, verdict: e.target.value })}
                    placeholder="مثال: بازی سایبرپانک ۲۰۷۷ امروز یک تجربه نقش‌آفرینی فراموش‌نشدنی است. اگر به دنبال دنیایی عمیق و پر از آزادی عمل هستید، لحظه‌ای در تجربه آن درنگ نکنید..."
                    className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none resize-none"
                  ></textarea>
                </div>
              </div>

              {/* بخش ۹: سیستم مورد نیاز سخت‌افزاری استاندارد */}
              <div className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                    <HardDrive className="w-4 h-4" />
                    <span>۹. مشخصات سخت‌افزاری استاندارد (حداقل و پیشنهادی)</span>
                  </h4>
                  <span className="text-[11px] text-gray-400">فرمت استاندارد و بدون به‌هم‌ریختگی</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* سیستم حداقل */}
                  <div className="bg-gray-950 p-4 sm:p-5 rounded-2xl border border-yellow-500/20 flex flex-col gap-3.5">
                    <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                      <span className="text-xs font-black text-yellow-400">حداقل سیستم مورد نیاز (Minimum)</span>
                      <span className="text-[10px] px-2 py-0.5 bg-yellow-500/10 text-yellow-400 rounded-md">پایین‌ترین حد اجرا</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-gray-400 font-bold mb-1">سیستم‌عامل (OS)</label>
                        <select
                          value={gameFormData.minOs}
                          onChange={(e) => setGameFormData({ ...gameFormData, minOs: e.target.value })}
                          className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-yellow-500 focus:outline-none"
                        >
                          <option value="Windows 10 64-bit">Windows 10 64-bit</option>
                          <option value="Windows 11 64-bit">Windows 11 64-bit</option>
                          <option value="Windows 10/11 64-bit">Windows 10/11 64-bit</option>
                          <option value="macOS 12+">macOS 12+</option>
                          <option value="SteamOS / Linux">SteamOS / Linux</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] text-gray-400 font-bold mb-1">حافظه رم (RAM)</label>
                        <select
                          value={gameFormData.minRam}
                          onChange={(e) => setGameFormData({ ...gameFormData, minRam: e.target.value })}
                          className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-yellow-500 focus:outline-none"
                        >
                          <option value="4 GB RAM">4 GB RAM</option>
                          <option value="6 GB RAM">6 GB RAM</option>
                          <option value="8 GB RAM">8 GB RAM</option>
                          <option value="12 GB RAM">12 GB RAM</option>
                          <option value="16 GB RAM">16 GB RAM</option>
                          <option value="32 GB RAM">32 GB RAM</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] text-gray-400 font-bold">پردازنده (CPU)</label>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => setGameFormData({ ...gameFormData, minCpu: 'Core i5-8400 / Ryzen 5 2600' })}
                            className="text-[10px] text-yellow-400/80 hover:text-yellow-300 underline cursor-pointer"
                          >
                            پیش‌فرض ۱
                          </button>
                          <span className="text-gray-600">|</span>
                          <button
                            type="button"
                            onClick={() => setGameFormData({ ...gameFormData, minCpu: 'Core i3-10100 / Ryzen 3 3100' })}
                            className="text-[10px] text-yellow-400/80 hover:text-yellow-300 underline cursor-pointer"
                          >
                            پیش‌فرض ۲
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        value={gameFormData.minCpu}
                        onChange={(e) => setGameFormData({ ...gameFormData, minCpu: e.target.value })}
                        placeholder="مثال: Core i5-8400 یا Ryzen 5 2600"
                        className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-yellow-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] text-gray-400 font-bold">کارت گرافیک (GPU)</label>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => setGameFormData({ ...gameFormData, minGpu: 'GTX 1060 6GB / RX 580' })}
                            className="text-[10px] text-yellow-400/80 hover:text-yellow-300 underline cursor-pointer"
                          >
                            پیش‌فرض ۱
                          </button>
                          <span className="text-gray-600">|</span>
                          <button
                            type="button"
                            onClick={() => setGameFormData({ ...gameFormData, minGpu: 'GTX 1650 4GB / RX 570' })}
                            className="text-[10px] text-yellow-400/80 hover:text-yellow-300 underline cursor-pointer"
                          >
                            پیش‌فرض ۲
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        value={gameFormData.minGpu}
                        onChange={(e) => setGameFormData({ ...gameFormData, minGpu: e.target.value })}
                        placeholder="مثال: GTX 1060 6GB یا RX 580"
                        className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-yellow-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-gray-400 font-bold mb-1">فضای ذخیره‌سازی (Storage)</label>
                      <select
                        value={gameFormData.minStorage}
                        onChange={(e) => setGameFormData({ ...gameFormData, minStorage: e.target.value })}
                        className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-yellow-500 focus:outline-none"
                      >
                        <option value="25 GB HDD / SSD">25 GB HDD / SSD</option>
                        <option value="40 GB HDD / SSD">40 GB HDD / SSD</option>
                        <option value="50 GB SSD">50 GB SSD</option>
                        <option value="70 GB SSD">70 GB SSD</option>
                        <option value="90 GB SSD">90 GB SSD</option>
                        <option value="120 GB SSD">120 GB SSD</option>
                        <option value="150 GB SSD">150 GB SSD</option>
                      </select>
                    </div>
                  </div>

                  {/* سیستم پیشنهادی */}
                  <div className="bg-gray-950 p-4 sm:p-5 rounded-2xl border border-green-500/20 flex flex-col gap-3.5">
                    <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                      <span className="text-xs font-black text-green-400">سیستم پیشنهادی (Recommended)</span>
                      <span className="text-[10px] px-2 py-0.5 bg-green-500/10 text-green-400 rounded-md">تجربه ایده‌آل ۶۰ فریم</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-gray-400 font-bold mb-1">سیستم‌عامل (OS)</label>
                        <select
                          value={gameFormData.recOs}
                          onChange={(e) => setGameFormData({ ...gameFormData, recOs: e.target.value })}
                          className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-green-500 focus:outline-none"
                        >
                          <option value="Windows 11 64-bit">Windows 11 64-bit</option>
                          <option value="Windows 10 64-bit">Windows 10 64-bit</option>
                          <option value="Windows 10/11 64-bit">Windows 10/11 64-bit</option>
                          <option value="macOS 14+">macOS 14+</option>
                          <option value="SteamOS / Linux">SteamOS / Linux</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] text-gray-400 font-bold mb-1">حافظه رم (RAM)</label>
                        <select
                          value={gameFormData.recRam}
                          onChange={(e) => setGameFormData({ ...gameFormData, recRam: e.target.value })}
                          className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-green-500 focus:outline-none"
                        >
                          <option value="8 GB RAM">8 GB RAM</option>
                          <option value="12 GB RAM">12 GB RAM</option>
                          <option value="16 GB RAM">16 GB RAM</option>
                          <option value="32 GB RAM">32 GB RAM</option>
                          <option value="64 GB RAM">64 GB RAM</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] text-gray-400 font-bold">پردازنده (CPU)</label>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => setGameFormData({ ...gameFormData, recCpu: 'Core i7-12700 / Ryzen 7 7800X3D' })}
                            className="text-[10px] text-green-400/80 hover:text-green-300 underline cursor-pointer"
                          >
                            پیش‌فرض ۱
                          </button>
                          <span className="text-gray-600">|</span>
                          <button
                            type="button"
                            onClick={() => setGameFormData({ ...gameFormData, recCpu: 'Core i5-12400 / Ryzen 5 5600X' })}
                            className="text-[10px] text-green-400/80 hover:text-green-300 underline cursor-pointer"
                          >
                            پیش‌فرض ۲
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        value={gameFormData.recCpu}
                        onChange={(e) => setGameFormData({ ...gameFormData, recCpu: e.target.value })}
                        placeholder="مثال: Core i7-12700 یا Ryzen 7 7800X3D"
                        className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-green-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] text-gray-400 font-bold">کارت گرافیک (GPU)</label>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => setGameFormData({ ...gameFormData, recGpu: 'RTX 3070 8GB / RX 6800 XT' })}
                            className="text-[10px] text-green-400/80 hover:text-green-300 underline cursor-pointer"
                          >
                            پیش‌فرض ۱
                          </button>
                          <span className="text-gray-600">|</span>
                          <button
                            type="button"
                            onClick={() => setGameFormData({ ...gameFormData, recGpu: 'RTX 4070 12GB / RX 7800 XT' })}
                            className="text-[10px] text-green-400/80 hover:text-green-300 underline cursor-pointer"
                          >
                            پیش‌فرض ۲
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        value={gameFormData.recGpu}
                        onChange={(e) => setGameFormData({ ...gameFormData, recGpu: e.target.value })}
                        placeholder="مثال: RTX 3070 یا RX 6800 XT"
                        className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-green-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-gray-400 font-bold mb-1">فضای ذخیره‌سازی (Storage)</label>
                      <select
                        value={gameFormData.recStorage}
                        onChange={(e) => setGameFormData({ ...gameFormData, recStorage: e.target.value })}
                        className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-green-500 focus:outline-none"
                      >
                        <option value="50 GB NVMe SSD">50 GB NVMe SSD</option>
                        <option value="70 GB NVMe SSD">70 GB NVMe SSD</option>
                        <option value="90 GB NVMe SSD">90 GB NVMe SSD</option>
                        <option value="120 GB NVMe SSD">120 GB NVMe SSD</option>
                        <option value="150 GB NVMe SSD">150 GB NVMe SSD</option>
                        <option value="200 GB NVMe SSD">200 GB NVMe SSD</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* دکمه‌های ثبت نهایی */}
              <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-gray-800 sticky bottom-0 bg-gray-950 py-3">
                <button
                  type="button"
                  onClick={() => setIsGameModalOpen(false)}
                  className="px-5 py-3 bg-gray-800 text-gray-300 font-bold rounded-xl hover:bg-gray-700 transition-all cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-black rounded-xl hover:from-green-400 hover:to-emerald-400 transition-all cursor-pointer shadow-[0_0_30px_rgba(74,222,128,0.4)] hover:scale-[1.02]"
                >
                  {editingGameId ? 'ذخیره تغییرات بازی' : 'ثبت و انتشار کامل بازی در گیم‌هاب'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================= مودال افزودن دسته‌بندی ======================= */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-gray-950 border border-green-500/30 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-[0_0_60px_rgba(74,222,128,0.2)]">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
              <div className="flex items-center gap-2.5">
                <FolderTree className="w-6 h-6 text-green-400" />
                <h3 className="text-lg font-black text-white">افزودن دسته‌بندی جدید</h3>
              </div>
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="p-2 text-gray-400 hover:text-white bg-gray-900 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCategory} className="flex flex-col gap-4 text-xs sm:text-sm">
              <div>
                <label className="block text-gray-300 font-bold mb-1.5">عنوان فارسی دسته‌بندی *</label>
                <input
                  type="text"
                  required
                  value={categoryFormData.title}
                  onChange={(e) => setCategoryFormData({ ...categoryFormData, title: e.target.value })}
                  placeholder="مثال: نقش‌آفرینی (RPG)"
                  className="w-full bg-gray-900 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1.5">نام انگلیسی یا شناسه (Slug) *</label>
                <input
                  type="text"
                  required
                  value={categoryFormData.name}
                  onChange={(e) => setCategoryFormData({ ...categoryFormData, name: e.target.value })}
                  placeholder="مثال: rpg"
                  className="w-full bg-gray-900 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-gray-800">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-800 text-gray-300 font-bold rounded-xl hover:bg-gray-700 transition-all cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-black rounded-xl hover:from-green-400 hover:to-emerald-400 transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.3)]"
                >
                  ایجاد دسته‌بندی
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
