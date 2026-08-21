'use client';

import {
  Edit,
  Gamepad2,
  X,
  Sparkles,
  Layers,
  Check,
  Cpu,
  Image as ImageIcon,
  Trash2,
  Video,
  Award,
  CheckCircle2,
  ThumbsUp,
  ThumbsDown,
  Film,
  HardDrive,
} from 'lucide-react';

export default function GameFormModal({
  isOpen,
  onClose,
  editingGameId,
  gameFormData,
  setGameFormData,
  availableGenres,
  availablePlatforms,
  toggleGenre,
  togglePlatform,
  handleCoverChange,
  gameCoverPreview,
  gameCoverFile,
  handleGalleryUpload,
  existingGallery,
  handleRemoveExistingGalleryItem,
  galleryPreviews,
  handleRemoveGalleryItem,
  newProInput,
  setNewProInput,
  handleAddPro,
  handleRemovePro,
  prosList,
  newConInput,
  setNewConInput,
  handleAddCon,
  handleRemoveCon,
  consList,
  handleSaveGame,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-5">
      <div className="bg-gray-950 border border-green-500/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8 max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-[0_0_70px_rgba(74,222,128,0.2)]">
        {/* هدر مودال */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                editingGameId
                  ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
                  : 'bg-green-500/10 border-green-500/30 text-green-400'
              }`}
            >
              {editingGameId ? <Edit className="w-5 h-5" /> : <Gamepad2 className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-base sm:text-xl font-black text-white">
                {editingGameId
                  ? `ویرایش بازی: ${gameFormData.title || 'در حال ویرایش'}`
                  : 'ثبت و انتشار بازی جدید در کاتالوگ'}
              </h3>
              <p className="text-xs text-gray-400">
                {editingGameId
                  ? 'به‌روزرسانی مشخصات فنی، نمرات تخصصی، ژانرها و تصاویر بازی'
                  : 'انتخاب گزینه‌ای پلتفرم‌ها و ژانرها، آپلود تصاویر کاور و گالری، نقد تخصصی'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white bg-gray-900 rounded-xl cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* باکس راهنمای حالت به‌زودی و انتشار */}
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-3.5 sm:p-4 mb-2 flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-yellow-500/20 text-yellow-400 flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="text-xs leading-relaxed">
            <span className="text-yellow-400 font-black block mb-0.5">
              💡 راهنمای ثبت بازی در بخش «به‌زودی» (Coming Soon):
            </span>
            <p className="text-gray-300">
              برای قرار دادن بازی در وضعیت به‌زودی، تنها کافی است <strong className="text-white">۵ بخش اول</strong> (عنوان و معرفی، ژانرها، پلتفرم‌ها، سازنده/ناشر و کاور اصلی) را پر کرده و در بخش ۴ وضعیت را روی <strong className="text-yellow-400">به‌زودی (Coming Soon)</strong> قرار دهید.
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveGame} className="flex flex-col gap-6 text-xs sm:text-sm">
          {/* بخش ۱: اطلاعات پایه و شناسنامه بازی */}
          <div className="bg-gray-900/40 p-4 sm:p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
            <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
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

          {/* بخش ۲: انتخاب ژانرها */}
          <div className="bg-gray-900/40 p-4 sm:p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                <Layers className="w-4 h-4 shrink-0" />
                <span>۲. ژانرها و سبک‌های بازی *</span>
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
                    className={`p-2.5 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-green-500/20 text-green-400 border-green-500/60 shadow-[0_0_12px_rgba(74,222,128,0.15)]'
                        : 'bg-gray-950 text-gray-400 border-gray-800 hover:border-gray-700 hover:text-white'
                    }`}
                  >
                    <span className="truncate">{genre}</span>
                    <div
                      className={`w-3.5 h-3.5 rounded flex items-center justify-center border shrink-0 mr-1.5 ${
                        isSelected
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

          {/* بخش ۳: انتخاب پلتفرم‌ها */}
          <div className="bg-gray-900/40 p-4 sm:p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                <Gamepad2 className="w-4 h-4 shrink-0" />
                <span>۳. پلتفرم‌های مقصد بازی *</span>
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
                    className={`p-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-green-500/20 text-green-400 border-green-500/60 shadow-[0_0_15px_rgba(74,222,128,0.2)]'
                        : 'bg-gray-950 text-gray-400 border-gray-800 hover:border-gray-700 hover:text-white'
                    }`}
                  >
                    <span>{plat}</span>
                    <div
                      className={`w-4 h-4 rounded-md flex items-center justify-center border ${
                        isSelected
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

          {/* بخش ۴: سازنده، ناشر و موتور */}
          <div className="bg-gray-900/40 p-4 sm:p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
            <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
              <Cpu className="w-4 h-4 shrink-0" />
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

          {/* بخش ۵: آپلود کاور و گالری و تریلر */}
          <div className="bg-gray-900/40 p-4 sm:p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
            <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 shrink-0" />
              <span>۵. آپلود کاور اصلی و اسکرین‌شات‌های بازی</span>
            </h4>

            {/* کاور اصلی */}
            <div>
              <label className="block text-gray-300 font-bold mb-1.5 flex flex-wrap items-center justify-between gap-1">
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

            {/* گالری اسکرین‌شات‌ها */}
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

                {/* تصاویر قبلی */}
                {existingGallery.length > 0 && (
                  <div className="pt-1">
                    <span className="text-[11px] text-gray-400 font-bold block mb-1.5">
                      عکس‌های فعلی موجود در گالری:
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                      {existingGallery.map((imgName, idx) => (
                        <div key={idx} className="relative group rounded-xl overflow-hidden border border-green-500/30 h-20 bg-gray-900">
                          <img
                            src={
                              imgName.startsWith('http')
                                ? imgName
                                : `http://localhost:5000/games/covers/${imgName}`
                            }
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

                {/* پیش‌نمایش جدید */}
                {galleryPreviews.length > 0 && (
                  <div className="pt-1">
                    <span className="text-[11px] text-green-400 font-bold block mb-1.5">
                      + عکس‌های جدید در انتظار آپلود:
                    </span>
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

            {/* لینک تریلر */}
            <div>
              <label className="block text-gray-300 font-bold mb-1.5 flex items-center gap-1.5">
                <Video className="w-4 h-4 text-green-400 shrink-0" />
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

          {/* بخش ۶: نقد و بررسی و تفکیک نمرات */}
          <div className="bg-gray-900/40 p-4 sm:p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
            <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
              <Award className="w-4 h-4 shrink-0" />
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

            {/* نمرات کلی و تخصصی */}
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
                  ★ نمره متاکریتیک (از ۱۰۰)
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
                  <label className="block text-gray-400 text-xs font-bold mb-1">موسیقی (Soundtrack)</label>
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

          {/* بخش ۷: نقاط قوت و ضعف */}
          <div className="bg-gray-900/40 p-4 sm:p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
            <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>۷. نقاط قوت و نقاط ضعف بازی (Pros & Cons)</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {/* نقاط قوت */}
              <div className="flex flex-col gap-2.5 bg-gray-950/60 p-3.5 sm:p-4 rounded-2xl border border-green-500/20">
                <div className="flex items-center gap-2 text-green-400 font-bold text-xs">
                  <ThumbsUp className="w-4 h-4 shrink-0" />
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
                    className="px-3 bg-green-500/20 text-green-400 hover:bg-green-500/30 rounded-xl text-xs font-bold cursor-pointer shrink-0"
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
                        className="text-red-400 hover:text-red-300 shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* نقاط ضعف */}
              <div className="flex flex-col gap-2.5 bg-gray-950/60 p-3.5 sm:p-4 rounded-2xl border border-red-500/20">
                <div className="flex items-center gap-2 text-red-400 font-bold text-xs">
                  <ThumbsDown className="w-4 h-4 shrink-0" />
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
                    className="px-3 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded-xl text-xs font-bold cursor-pointer shrink-0"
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
                        className="text-red-400 hover:text-red-300 shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* بخش ۸: نتیجه نهایی */}
          <div className="bg-gray-900/40 p-4 sm:p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-3">
            <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
              <Film className="w-4 h-4 shrink-0" />
              <span>۸. حکم و نتیجه نهایی (Final Verdict)</span>
            </h4>

            <div>
              <label className="block text-gray-300 font-bold mb-1.5">جمع‌بندی نهایی نقد و نظر کلی برای گیمرها</label>
              <textarea
                rows={3}
                value={gameFormData.verdict}
                onChange={(e) => setGameFormData({ ...gameFormData, verdict: e.target.value })}
                placeholder="مثال: بازی سایبرپانک ۲۰۷۷ امروز یک تجربه نقش‌آفرینی فراموش‌نشدنی است..."
                className="w-full bg-gray-950 text-white p-3 rounded-xl border border-gray-800 focus:border-green-500 focus:outline-none resize-none"
              ></textarea>
            </div>
          </div>

          {/* بخش ۹: مشخصات سخت‌افزاری */}
          <div className="bg-gray-900/40 p-4 sm:p-5 rounded-2xl border border-gray-800/80 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-black text-green-400 flex items-center gap-2">
                <HardDrive className="w-4 h-4 shrink-0" />
                <span>۹. مشخصات سخت‌افزاری استاندارد (حداقل و پیشنهادی)</span>
              </h4>
              <span className="text-[11px] text-gray-400">فرمت استاندارد و بدون به‌هم‌ریختگی</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
              {/* حداقل سیستم */}
              <div className="bg-gray-950 p-4 sm:p-5 rounded-2xl border border-yellow-500/20 flex flex-col gap-3.5">
                <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                  <span className="text-xs font-black text-yellow-400">حداقل سیستم مورد نیاز (Minimum)</span>
                  <span className="text-[10px] px-2 py-0.5 bg-yellow-500/10 text-yellow-400 rounded-md">پایین‌ترین حد اجرا</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                  <label className="block text-[11px] text-gray-400 font-bold mb-1">پردازنده (CPU)</label>
                  <input
                    type="text"
                    value={gameFormData.minCpu}
                    onChange={(e) => setGameFormData({ ...gameFormData, minCpu: e.target.value })}
                    placeholder="مثال: Core i5-8400 یا Ryzen 5 2600"
                    className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-yellow-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-gray-400 font-bold mb-1">کارت گرافیک (GPU)</label>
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                  <label className="block text-[11px] text-gray-400 font-bold mb-1">پردازنده (CPU)</label>
                  <input
                    type="text"
                    value={gameFormData.recCpu}
                    onChange={(e) => setGameFormData({ ...gameFormData, recCpu: e.target.value })}
                    placeholder="مثال: Core i7-12700 یا Ryzen 7 7800X3D"
                    className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-800 text-xs focus:border-green-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-gray-400 font-bold mb-1">کارت گرافیک (GPU)</label>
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
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 mt-4 pt-4 border-t border-gray-800 sticky bottom-0 bg-gray-950 py-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 bg-gray-800 text-gray-300 font-bold rounded-xl hover:bg-gray-700 transition-all cursor-pointer text-center"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-black rounded-xl hover:from-green-400 hover:to-emerald-400 transition-all cursor-pointer shadow-[0_0_30px_rgba(74,222,128,0.4)] text-center"
            >
              {editingGameId ? 'ذخیره تغییرات بازی' : 'ثبت و انتشار کامل بازی در گیم‌هاب'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
