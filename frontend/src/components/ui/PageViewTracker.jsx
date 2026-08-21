"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function PageViewTracker() {
  const pathname = usePathname();
  const lastRecordedPath = useRef("");

  useEffect(() => {
    // از ثبت تکراری مسیر در یک رندر خودداری شود
    if (!pathname || pathname === lastRecordedPath.current) return;
    lastRecordedPath.current = pathname;

    const API_URL =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/v1";

    // ارسال آمار بازدید به بک‌اند
    fetch(`${API_URL}/analytics/hit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        path: pathname,
        referrer: typeof document !== "undefined" ? document.referrer : "",
      }),
      credentials: "include",
    }).catch(() => {
      // ادامه بدون اثرگذاری روی تجربه کاربر
    });
  }, [pathname]);

  return null;
}
