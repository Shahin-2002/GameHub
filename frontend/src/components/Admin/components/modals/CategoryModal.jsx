'use client';

import { FolderTree, X } from 'lucide-react';

export default function CategoryModal({
  isOpen,
  onClose,
  categoryFormData,
  setCategoryFormData,
  handleCreateCategory,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-gray-950 border border-green-500/30 rounded-2xl sm:rounded-3xl p-6 max-w-md w-full shadow-[0_0_50px_rgba(74,222,128,0.2)]">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <FolderTree className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white">افزودن دسته‌بندی جدید</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleCreateCategory} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1.5">
              عنوان فارسی دسته‌بندی (مانند: اکشن، نقش‌آفرینی)
            </label>
            <input
              type="text"
              required
              value={categoryFormData.title}
              onChange={(e) =>
                setCategoryFormData({ ...categoryFormData, title: e.target.value })
              }
              className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-green-500"
              placeholder="مثال: شوتر اول شخص"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1.5">
              نام انگلیسی / شناسه (Slug)
            </label>
            <input
              type="text"
              required
              value={categoryFormData.name}
              onChange={(e) =>
                setCategoryFormData({ ...categoryFormData, name: e.target.value })
              }
              className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-green-500 font-mono"
              placeholder="مثال: fps-action"
            />
          </div>

          <div className="flex items-center justify-end gap-3 mt-4 pt-3 border-t border-gray-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-900 text-gray-400 rounded-xl text-xs font-bold hover:bg-gray-800 cursor-pointer"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-black rounded-xl text-xs font-bold cursor-pointer transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)]"
            >
              ثبت دسته‌بندی
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
