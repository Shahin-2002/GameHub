'use client';

import { Plus, Trash2 } from 'lucide-react';

export default function AdminCategoriesTab({
  categories,
  setIsCategoryModalOpen,
  handleDeleteCategory,
}) {
  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-gray-900/40 p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-gray-800">
        <h3 className="text-sm sm:text-base font-bold text-white">فهرست ژانرها و دسته‌بندی‌ها</h3>
        <button
          onClick={() => setIsCategoryModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-400 text-black font-bold rounded-xl text-xs transition-all cursor-pointer shadow-[0_0_20px_rgba(74,222,128,0.2)] w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" />
          <span>دسته‌بندی جدید</span>
        </button>
      </div>

      {/* لیست کارت‌های دسته‌بندی */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {categories.map((cat) => (
          <div
            key={cat._id}
            className="p-4 bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl flex items-center justify-between group hover:border-green-500/40 transition-all"
          >
            <div>
              <span className="font-bold text-white block text-sm">{cat.title}</span>
              <span className="text-gray-500 text-xs font-mono">{cat.name}</span>
            </div>
            <button
              onClick={() => handleDeleteCategory(cat._id)}
              className="p-2 text-gray-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-colors cursor-pointer"
              title="حذف دسته‌بندی"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {categories.length === 0 && (
          <div className="col-span-full text-center p-8 bg-gray-900/20 rounded-2xl text-gray-500 text-xs">
            هیچ دسته‌بندی‌ای ثبت نشده است.
          </div>
        )}
      </div>
    </div>
  );
}
