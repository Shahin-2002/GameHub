'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  Grid,
  List,
  Star,
  Eye,
  MessageSquare,
  Calendar,
  Sparkles,
  TrendingUp,
  Flame,
  ChevronDown,
  ArrowLeft,
  Filter,
  X,
  Award,
  Layers,
  Gamepad2,
  SlidersHorizontal,
} from 'lucide-react';

const GENRES = [
  { id: 'all', name: 'همه سبک‌ها', icon: Sparkles },
  { id: 'action', name: 'اکشن', icon: Flame },
  { id: 'rpg', name: 'نقش‌آفرینی (RPG)', icon: Star },
  { id: 'adventure', name: 'ماجرایی', icon: TrendingUp },
  { id: 'shooter', name: 'شوتر', icon: Layers },
  { id: 'horror', name: 'ترسناک', icon: Flame },
];

const PLATFORMS = [
  { id: 'all', name: 'همه پلتفرم‌ها' },
  { id: 'PC', name: 'PC' },
  { id: 'PS5', name: 'PlayStation 5' },
  { id: 'Xbox', name: 'Xbox Series X/S' },
  { id: 'Switch', name: 'Nintendo Switch' },
];

const SORT_OPTIONS = [
  { id: 'popular', name: 'محبوب‌ترین و پربازدیدترین' },
  { id: 'newest', name: 'جدیدترین تاریخ انتشار' },
  { id: 'highest_critic', name: 'بالاترین امتیاز منتقدین' },
  { id: 'highest_user', name: 'بالاترین امتیاز کاربران' },
  { id: 'reviews', name: 'بیشترین تعداد نقد' },
];

const INITIAL_GAMES = [
  {
    id: 1,
    title: 'Cyberpunk 2077',
    image: 'https://api2.zoomg.ir/media/2020-11-cyberpunk-2077-01-66cc7d0a2b5676090d01f2f2?w=1680&q=80',
    criticScore: 8.6,
    userScore: 8.2,
    reviews: 342,
    views: '2.5M',
    viewCount: 2500000,
    genre: 'RPG',
    genreKey: 'rpg',
    platforms: ['PC', 'PS5', 'Xbox'],
    year: '2020',
    developer: 'CD Projekt RED',
    isNew: false,
    isTrending: true,
  },
  {
    id: 2,
    title: 'Red Dead Redemption 2',
    image: 'https://par30games.net/wp-content/uploads/2021/05/Red-Dead-Redemption-2-8.jpg',
    criticScore: 9.7,
    userScore: 9.3,
    reviews: 528,
    views: '3.2M',
    viewCount: 3200000,
    genre: 'اکشن-ماجرایی',
    genreKey: 'adventure',
    platforms: ['PC', 'PS5', 'Xbox'],
    year: '2018',
    developer: 'Rockstar Games',
    isNew: false,
    isTrending: true,
  },
  {
    id: 3,
    title: 'Elden Ring: Shadow of the Erdtree',
    image: 'https://api2.zoomg.ir/media/2021-7-elden-ring-logo-66cc7d0c2b5676090d02301f',
    criticScore: 9.6,
    userScore: 9.4,
    reviews: 612,
    views: '4.1M',
    viewCount: 4100000,
    genre: 'RPG',
    genreKey: 'rpg',
    platforms: ['PC', 'PS5', 'Xbox'],
    year: '2024',
    developer: 'FromSoftware',
    isNew: true,
    isTrending: true,
  },
  {
    id: 4,
    title: 'God of War Ragnarök',
    image: 'https://api2.zoomg.ir/media/2022-10-god-of-war-ragnarok-battle-66cc7d0f2b5676090d028f9f?w=1920&q=80',
    criticScore: 9.4,
    userScore: 9.1,
    reviews: 428,
    views: '1.8M',
    viewCount: 1800000,
    genre: 'اکشن',
    genreKey: 'action',
    platforms: ['PS5', 'PC'],
    year: '2024',
    developer: 'Santa Monica Studio',
    isNew: true,
    isTrending: true,
  },
  {
    id: 5,
    title: 'The Last of Us Part II Remastered',
    image: 'https://gamefa.com/wp-content/uploads/2020/06/1-2.jpg.webp',
    criticScore: 9.3,
    userScore: 8.6,
    reviews: 734,
    views: '2.8M',
    viewCount: 2800000,
    genre: 'اکشن-ماجرایی',
    genreKey: 'adventure',
    platforms: ['PS5'],
    year: '2024',
    developer: 'Naughty Dog',
    isNew: true,
    isTrending: false,
  },
  {
    id: 6,
    title: "Marvel's Spider-Man 2",
    image: 'https://gamefa.com/wp-content/uploads/2023/06/FyH7BGwaQAEHi4b.jpg.webp',
    criticScore: 9.0,
    userScore: 8.8,
    reviews: 456,
    views: '2.1M',
    viewCount: 2100000,
    genre: 'اکشن',
    genreKey: 'action',
    platforms: ['PS5', 'PC'],
    year: '2023',
    developer: 'Insomniac Games',
    isNew: false,
    isTrending: true,
  },
  {
    id: 7,
    title: "Baldur's Gate 3",
    image: 'https://vgdl.ir/wp-content/uploads/2025/05/Baldurs-gate-3-chatacter-creation-guide.jpg',
    criticScore: 9.6,
    userScore: 9.3,
    reviews: 892,
    views: '3.5M',
    viewCount: 3500000,
    genre: 'RPG',
    genreKey: 'rpg',
    platforms: ['PC', 'PS5', 'Xbox'],
    year: '2023',
    developer: 'Larian Studios',
    isNew: false,
    isTrending: true,
  },
  {
    id: 8,
    title: 'Hogwarts Legacy',
    image: 'https://vigiato.net/wp-content/uploads/2023/02/EGS_HogwartsLegacy_AvalancheSoftware_S1_2560x1440-2baf3188eb3c1aa248bcc1af6a927b7e.jpeg',
    criticScore: 8.4,
    userScore: 8.7,
    reviews: 621,
    views: '2.9M',
    viewCount: 2900000,
    genre: 'RPG',
    genreKey: 'rpg',
    platforms: ['PC', 'PS5', 'Xbox', 'Switch'],
    year: '2023',
    developer: 'Avalanche Software',
    isNew: false,
    isTrending: false,
  },
  {
    id: 9,
    title: 'Starfield',
    image: 'https://par30games.net/wp-content/uploads/2023/10/Starfield-Story.jpg',
    criticScore: 8.7,
    userScore: 7.9,
    reviews: 512,
    views: '2.2M',
    viewCount: 2200000,
    genre: 'RPG',
    genreKey: 'rpg',
    platforms: ['PC', 'Xbox'],
    year: '2024',
    developer: 'Bethesda Game Studios',
    isNew: true,
    isTrending: true,
  },
  {
    id: 10,
    title: 'Alan Wake 2',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80',
    criticScore: 8.9,
    userScore: 8.7,
    reviews: 388,
    views: '1.7M',
    viewCount: 1700000,
    genre: 'ترسناک',
    genreKey: 'horror',
    platforms: ['PC', 'PS5', 'Xbox'],
    year: '2023',
    developer: 'Remedy Entertainment',
    isNew: false,
    isTrending: false,
  },
  {
    id: 11,
    title: 'Resident Evil 4 Remake',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80',
    criticScore: 9.3,
    userScore: 9.2,
    reviews: 490,
    views: '2.4M',
    viewCount: 2400000,
    genre: 'ترسناک',
    genreKey: 'horror',
    platforms: ['PC', 'PS5', 'Xbox'],
    year: '2023',
    developer: 'Capcom',
    isNew: false,
    isTrending: true,
  },
  {
    id: 12,
    title: 'DOOM Eternal',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
    criticScore: 8.8,
    userScore: 8.6,
    reviews: 410,
    views: '1.9M',
    viewCount: 1900000,
    genre: 'شوتر',
    genreKey: 'shooter',
    platforms: ['PC', 'PS5', 'Xbox', 'Switch'],
    year: '2020',
    developer: 'id Software',
    isNew: false,
    isTrending: false,
  },
];

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80';

export default function AllGamesPage() {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [selectedSort, setSelectedSort] = useState('popular');
  const [searchTerm, setSearchTerm] = useState('');
  const [onlyMasterpieces, setOnlyMasterpieces] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);

  const getScoreColor = (score) => {
    if (score >= 9) return 'text-green-400 border-green-500/30 bg-green-500/10';
    if (score >= 7.5) return 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10';
    return 'text-orange-400 border-orange-500/30 bg-orange-500/10';
  };

  const filteredGames = useMemo(() => {
    return INITIAL_GAMES.filter((game) => {
      // Search
      const matchesSearch =
        game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.genre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.developer.toLowerCase().includes(searchTerm.toLowerCase());

      // Genre
      const matchesGenre =
        selectedGenre === 'all' ||
        game.genreKey === selectedGenre ||
        game.genre.includes(selectedGenre);

      // Platform
      const matchesPlatform =
        selectedPlatform === 'all' || game.platforms.includes(selectedPlatform);

      // Masterpiece filter (Critic score >= 9.0)
      const matchesMasterpiece = !onlyMasterpieces || game.criticScore >= 9.0;

      return matchesSearch && matchesGenre && matchesPlatform && matchesMasterpiece;
    }).sort((a, b) => {
      if (selectedSort === 'popular') {
        return b.viewCount - a.viewCount;
      } else if (selectedSort === 'newest') {
        return parseInt(b.year) - parseInt(a.year);
      } else if (selectedSort === 'highest_critic') {
        return b.criticScore - a.criticScore;
      } else if (selectedSort === 'highest_user') {
        return b.userScore - a.userScore;
      } else if (selectedSort === 'reviews') {
        return b.reviews - a.reviews;
      }
      return 0;
    });
  }, [searchTerm, selectedGenre, selectedPlatform, onlyMasterpieces, selectedSort]);

  const displayedGames = filteredGames.slice(0, visibleCount);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedGenre('all');
    setSelectedPlatform('all');
    setSelectedSort('popular');
    setOnlyMasterpieces(false);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-green-500 selection:text-black" dir="rtl">
      {/* دکوراسیون نئونی پس‌زمینه */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-24 right-10 w-[450px] h-[450px] bg-green-500/10 rounded-full blur-[130px] animate-pulse"></div>
        <div
          className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: '1.5s' }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        {/* هدر صفحه */}
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-gray-800">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 mb-3 text-green-400 text-xs font-bold">
                <Gamepad2 className="w-3.5 h-3.5" />
                <span>بانک جامع بازی‌های ویدیویی</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-white via-green-100 to-gray-300 bg-clip-text text-transparent mb-3">
                آرشیو و نقد بازی‌ها
              </h1>
              <p className="text-gray-400 text-sm sm:text-base max-w-xl">
                مشاهده، جستجو و مقایسه نمرات تخصصی منتقدین و کاربران برای بیش از ۵۰۰ بازی برتر جهان
              </p>
            </div>

            {/* آمار سریع */}
            <div className="flex items-center gap-3 self-start md:self-auto">
              <div className="bg-gray-900/60 border border-gray-800 rounded-2xl px-4 py-2.5 text-center">
                <div className="text-xl font-black text-green-400">{INITIAL_GAMES.length}</div>
                <div className="text-[11px] text-gray-400">بازی در آرشیو</div>
              </div>
              <div className="bg-gray-900/60 border border-gray-800 rounded-2xl px-4 py-2.5 text-center">
                <div className="text-xl font-black text-yellow-400">۹.۱</div>
                <div className="text-[11px] text-gray-400">میانگین امتیاز</div>
              </div>
            </div>
          </div>
        </div>

        {/* جعبه کنترل، جستجو و فیلترها */}
        <div className="bg-gray-950/60 backdrop-blur-md border border-gray-800 rounded-3xl p-5 sm:p-7 mb-10 shadow-2xl">
          {/* نوار جستجوی زنده */}
          <div className="relative mb-6">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            <input
              type="text"
              placeholder="جستجو در میان عنوان بازی، سازنده یا سبک..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-900/80 text-white pr-12 pl-12 py-4 rounded-2xl border border-gray-800 focus:outline-none focus:border-green-500/60 focus:ring-2 focus:ring-green-500/20 placeholder-gray-500 text-sm transition-all duration-300 shadow-inner"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white p-1"
                aria-label="پاک کردن جستجو"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* فیلتر ژانرها */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-gray-400 font-bold flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-green-400" />
                انتخاب سبک (ژانر):
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {GENRES.map((genre) => {
                const Icon = genre.icon;
                const isActive = selectedGenre === genre.id;
                return (
                  <button
                    key={genre.id}
                    onClick={() => setSelectedGenre(genre.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-green-500 text-black shadow-[0_0_15px_rgba(74,222,128,0.4)]'
                        : 'bg-gray-900/70 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-800/80'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{genre.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* فیلترهای تکمیلی: پلتفرم، مرتب‌سازی، شاهکارها و نحوه نمایش */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-gray-800/80">
            {/* پلتفرم‌ها */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-gray-400 ml-1">پلتفرم:</span>
              {PLATFORMS.map((plat) => (
                <button
                  key={plat.id}
                  onClick={() => setSelectedPlatform(plat.id)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                    selectedPlatform === plat.id
                      ? 'bg-gray-800 text-green-400 border border-green-500/40'
                      : 'text-gray-400 hover:text-white bg-gray-900/40 border border-gray-800/60'
                  }`}
                >
                  {plat.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* فیلتر شاهکارها */}
              <button
                onClick={() => setOnlyMasterpieces(!onlyMasterpieces)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  onlyMasterpieces
                    ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40 shadow-[0_0_15px_rgba(234,179,8,0.2)]'
                    : 'bg-gray-900/60 text-gray-400 border-gray-800 hover:text-white'
                }`}
              >
                <Award className="w-3.5 h-3.5 text-yellow-400" />
                <span>فقط شاهکارها (+۹.۰)</span>
              </button>

              {/* دراپ‌داون مرتب‌سازی */}
              <div className="relative">
                <select
                  value={selectedSort}
                  onChange={(e) => setSelectedSort(e.target.value)}
                  className="bg-gray-900 text-gray-200 pl-8 pr-3 py-1.5 rounded-xl border border-gray-800 focus:outline-none focus:border-green-500/50 text-xs font-bold appearance-none cursor-pointer hover:border-gray-700"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-gray-900 text-white">
                      {opt.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              </div>

              {/* تغییر حالت نمایش Grid / List */}
              <div className="flex items-center bg-gray-900 p-1 rounded-xl border border-gray-800">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === 'grid'
                      ? 'bg-green-500 text-black'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  aria-label="نمایش شبکه‌ای"
                  title="نمایش شبکه‌ای"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === 'list'
                      ? 'bg-green-500 text-black'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  aria-label="نمایش لیستی"
                  title="نمایش لیستی"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* هدر وضعیت نتایج */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-xs sm:text-sm text-gray-400">
            یافت شده: <span className="text-green-400 font-bold font-mono">{filteredGames.length}</span> بازی
          </div>

          {(searchTerm || selectedGenre !== 'all' || selectedPlatform !== 'all' || onlyMasterpieces) && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-green-400 hover:text-green-300 font-bold flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              پاکسازی فیلترها
            </button>
          )}
        </div>

        {/* وضعیت عدم وجود نتیجه */}
        {filteredGames.length === 0 ? (
          <div className="text-center py-20 bg-gray-900/30 rounded-3xl border border-gray-800 my-8">
            <div className="w-16 h-16 rounded-2xl bg-gray-800/80 border border-gray-700 flex items-center justify-center text-gray-500 mx-auto mb-4">
              <Gamepad2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-200 mb-2">بازی با این فیلترها پیدا نشد!</h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
              می‌توانید کلمه جستجو را کوتاه‌تر کنید یا فیلترهای سبک و پلتفرم را بردارید.
            </p>
            <button
              onClick={handleResetFilters}
              className="bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/30 px-6 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer"
            >
              نمایش همه بازی‌ها
            </button>
          </div>
        ) : (
          <>
            {/* حالت نمایش شبکه‌ای (Grid View) */}
            {viewMode === 'grid' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {displayedGames.map((game) => (
                  <Link
                    key={game.id}
                    href={`/games/${game.id}`}
                    className="group relative bg-gray-900/40 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-green-500/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(74,222,128,0.2)] flex flex-col justify-between"
                  >
                    {/* برچسب‌های شناور */}
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
                      {game.isNew && (
                        <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-black px-2.5 py-0.5 rounded-full text-[11px] font-black flex items-center gap-1 shadow-[0_0_15px_rgba(74,222,128,0.4)]">
                          <Sparkles className="w-3 h-3" />
                          جدید
                        </span>
                      )}
                      {game.isTrending && (
                        <span className="bg-orange-500/90 text-white px-2.5 py-0.5 rounded-full text-[11px] font-black flex items-center gap-1">
                          <Flame className="w-3 h-3" />
                          ترند
                        </span>
                      )}
                    </div>

                    {/* کاور بازی */}
                    <div className="aspect-video overflow-hidden relative bg-gray-800">
                      <img
                        src={game.image}
                        alt={game.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

                      <div className="absolute bottom-2.5 right-3 flex items-center gap-1">
                        {game.platforms.map((p) => (
                          <span
                            key={p}
                            className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-black/70 text-gray-300 backdrop-blur-sm border border-white/10"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* اطلاعات کارت */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="text-green-400 text-xs font-bold px-2 py-0.5 bg-green-500/10 rounded-lg border border-green-500/20">
                            {game.genre}
                          </span>
                          <span className="text-gray-500 text-xs font-mono">{game.year}</span>
                        </div>

                        <h3 className="text-lg font-black text-white mb-1 group-hover:text-green-400 transition-colors line-clamp-1">
                          {game.title}
                        </h3>
                        <p className="text-xs text-gray-500 mb-4">{game.developer}</p>

                        {/* امتیازات */}
                        <div className="grid grid-cols-2 gap-2.5 mb-4">
                          <div className="bg-gray-800/50 rounded-xl p-2.5 border border-gray-700/60 text-center">
                            <div className="text-[11px] text-gray-400 mb-0.5">منتقدین</div>
                            <div className={`text-xl font-black ${getScoreColor(game.criticScore)}`}>
                              {game.criticScore}
                            </div>
                          </div>
                          <div className="bg-gray-800/50 rounded-xl p-2.5 border border-gray-700/60 text-center">
                            <div className="text-[11px] text-gray-400 mb-0.5">کاربران</div>
                            <div className={`text-xl font-black ${getScoreColor(game.userScore)}`}>
                              {game.userScore}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* فوتر کارت */}
                      <div className="flex items-center justify-between pt-3 border-t border-gray-800/80 text-xs text-gray-400">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <MessageSquare className="w-3.5 h-3.5 text-gray-500" />
                            <span>{game.reviews}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5 text-gray-500" />
                            <span>{game.views}</span>
                          </div>
                        </div>
                        <span className="text-green-400 group-hover:text-green-300 font-bold flex items-center gap-1">
                          مشاهده نقد
                          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* حالت نمایش لیستی (List View) */}
            {viewMode === 'list' && (
              <div className="space-y-4 mb-12">
                {displayedGames.map((game) => (
                  <Link
                    key={game.id}
                    href={`/games/${game.id}`}
                    className="group bg-gray-900/40 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-green-500/40 hover:bg-gray-900/60 transition-all duration-300 p-4 flex flex-col md:flex-row items-center justify-between gap-5"
                  >
                    <div className="flex items-center gap-4 w-full md:w-auto">
                      {/* تصویر ردیف */}
                      <div className="w-28 h-20 sm:w-36 sm:h-24 rounded-xl overflow-hidden relative shrink-0 bg-gray-800">
                        <img
                          src={game.image}
                          alt={game.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      </div>

                      {/* عنوان و توضیحات */}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-green-400 text-xs font-bold px-2 py-0.5 bg-green-500/10 rounded border border-green-500/20">
                            {game.genre}
                          </span>
                          <span className="text-gray-500 text-xs font-mono">{game.year}</span>
                          {game.isNew && (
                            <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-green-500 text-black">
                              NEW
                            </span>
                          )}
                        </div>

                        <h3 className="text-base sm:text-lg font-black text-white group-hover:text-green-400 transition-colors">
                          {game.title}
                        </h3>
                        <p className="text-xs text-gray-500">{game.developer}</p>
                      </div>
                    </div>

                    {/* امتیازات و دکمه در دسکتاپ */}
                    <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0 border-gray-800">
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-[10px] text-gray-400">منتقدین</div>
                          <div className={`font-black text-sm sm:text-base ${getScoreColor(game.criticScore)}`}>
                            {game.criticScore}
                          </div>
                        </div>
                        <div className="w-px h-6 bg-gray-800"></div>
                        <div className="text-center">
                          <div className="text-[10px] text-gray-400">کاربران</div>
                          <div className={`font-black text-sm sm:text-base ${getScoreColor(game.userScore)}`}>
                            {game.userScore}
                          </div>
                        </div>
                      </div>

                      <span className="bg-green-500/10 group-hover:bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all">
                        بررسی کامل
                        <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* دکمه بارگذاری بیشتر */}
            {visibleCount < filteredGames.length && (
              <div className="text-center pt-6">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 hover:from-green-500 hover:to-emerald-500 text-green-400 hover:text-black border border-green-500/40 px-8 py-3.5 rounded-2xl font-black text-sm transition-all duration-300 shadow-[0_0_25px_rgba(74,222,128,0.15)] hover:shadow-[0_0_30px_rgba(74,222,128,0.4)] cursor-pointer"
                >
                  نمایش بازی‌های بیشتر ({filteredGames.length - visibleCount} بازی باقی‌مانده)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}