'use client';

/**
 * لودر امن SweetAlert2 از طریق CDN بدون وابستگی به node_modules جهت جلوگیری از خطای ماژول
 */
const loadSweetAlert = () => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      return resolve(null);
    }

    if (window.Swal) {
      return resolve(window.Swal);
    }

    // بررسی اسکریپت در صورت وجود
    const existingScript = document.getElementById('sweetalert2-cdn');
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(window.Swal));
      return;
    }

    const script = document.createElement('script');
    script.id = 'sweetalert2-cdn';
    script.src = 'https://cdn.jsdelivr.net/npm/sweetalert2@11';
    script.async = true;

    script.onload = () => {
      resolve(window.Swal);
    };

    script.onerror = () => {
      resolve(null);
    };

    document.head.appendChild(script);
  });
};

/**
 * نمایش پیام موفقیت
 */
export const showSuccessAlert = async (title, text, confirmButtonText = 'باشه') => {
  const Swal = await loadSweetAlert();
  if (Swal) {
    return Swal.fire({
      icon: 'success',
      title: title || 'عملیات با موفقیت انجام شد',
      text: text || '',
      confirmButtonText: confirmButtonText,
      background: '#0b0f17',
      color: '#ffffff',
      iconColor: '#4ade80',
      customClass: {
        popup: 'border border-green-500/30 rounded-2xl shadow-[0_0_50px_rgba(74,222,128,0.2)]',
        confirmButton: 'bg-green-500 text-black font-bold px-6 py-2.5 rounded-xl hover:bg-green-400 transition-all cursor-pointer',
      },
      buttonsStyling: false,
    });
  }
};

/**
 * نمایش پیام خطا
 */
export const showErrorAlert = async (title, text, confirmButtonText = 'متوجه شدم') => {
  const Swal = await loadSweetAlert();
  if (Swal) {
    return Swal.fire({
      icon: 'error',
      title: title || 'خطایی رخ داد',
      text: text || '',
      confirmButtonText: confirmButtonText,
      background: '#0b0f17',
      color: '#ffffff',
      iconColor: '#ef4444',
      customClass: {
        popup: 'border border-red-500/30 rounded-2xl shadow-[0_0_50px_rgba(239,68,68,0.2)]',
        confirmButton: 'bg-red-500 text-white font-bold px-6 py-2.5 rounded-xl hover:bg-red-600 transition-all cursor-pointer',
      },
      buttonsStyling: false,
    });
  }
};

/**
 * نمایش توست اعلان گوشه بالا
 */
export const showToast = async (icon = 'success', title = '') => {
  const Swal = await loadSweetAlert();
  if (Swal) {
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      background: '#0b0f17',
      color: '#ffffff',
      iconColor: icon === 'success' ? '#4ade80' : '#ef4444',
      customClass: {
        popup: 'border border-gray-800 rounded-xl shadow-xl',
      },
    });

    return Toast.fire({
      icon,
      title,
    });
  }
};
