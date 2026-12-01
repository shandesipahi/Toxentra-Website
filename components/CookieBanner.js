"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const KEY = "toxentra-cookie-consent";

const TEXT = {
  en: {
    msg: "We use a Google tag to measure traffic and the performance of our online campaigns. It sets cookies only if you accept.",
    accept: "Accept",
    decline: "Decline",
    more: "Privacy Policy",
    tab: "Cookies",
    close: "Close",
    href: "/privacy-policy",
  },
  tr: {
    msg: "Trafiği ve çevrimiçi kampanyalarımızın performansını ölçmek için bir Google etiketi kullanıyoruz. Çerezler yalnızca kabul etmeniz hâlinde yerleştirilir.",
    accept: "Kabul Et",
    decline: "Reddet",
    more: "Gizlilik Politikası",
    tab: "Çerezler",
    close: "Kapat",
    href: "/tr/privacy-policy",
  },
  ar: {
    msg: "نستخدم وسم Google لقياس حركة الزيارات وأداء حملاتنا عبر الإنترنت. لا يتم وضع ملفات تعريف الارتباط إلا إذا وافقت.",
    accept: "موافق",
    decline: "رفض",
    more: "سياسة الخصوصية",
    tab: "ملفات تعريف الارتباط",
    close: "إغلاق",
    href: "/ar/privacy-policy",
  },
};

function updateConsent(granted) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const v = granted ? "granted" : "denied";
  window.gtag("consent", "update", {
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
    analytics_storage: v,
  });
}

export default function CookieBanner() {
  const pathname = usePathname() || "/";
  const lang = pathname.startsWith("/tr") ? "tr" : pathname.startsWith("/ar") ? "ar" : "en";
  const t = TEXT[lang];
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let saved = null;
    try {
      saved = window.localStorage.getItem(KEY);
    } catch (e) {}
    if (saved === "granted") {
      updateConsent(true);
      setDone(true);
    }
    else if (saved === "denied") updateConsent(false);
  }, []);

  function choose(granted) {
    try {
      window.localStorage.setItem(KEY, granted ? "granted" : "denied");
    } catch (e) {}
    updateConsent(granted);
    setOpen(false);
    setDone(granted);
  }

  const isAr = lang === "ar";
  if (done) return null;

  return (
    <div dir={isAr ? "rtl" : "ltr"} className="fixed bottom-6 right-0 z-50 flex flex-col items-end gap-2">
      {open ? (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="mr-4 w-[calc(100vw-2rem)] max-w-xs rounded-2xl border border-black/10 bg-white p-4 shadow-xl"
        >
          <p className="text-xs leading-relaxed text-slate-600">
            {t.msg}{" "}
            <Link href={t.href} className="underline text-green-dark">
              {t.more}
            </Link>
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => choose(false)}
              className="rounded-full border border-slate-300 px-4 py-1.5 text-xs font-semibold text-navy-deep hover:bg-slate-50"
            >
              {t.decline}
            </button>
            <button
              type="button"
              onClick={() => choose(true)}
              className="rounded-full bg-green-dark px-4 py-1.5 text-xs font-semibold text-white hover:opacity-90"
            >
              {t.accept}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="ms-auto px-2 text-slate-400 hover:text-slate-600"
            >
              ✕
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-l-full border border-r-0 border-black/10 bg-white/90 py-2 pl-3 pr-2 text-xs font-medium text-slate-500 shadow-md backdrop-blur hover:text-navy-deep"
        >
          {t.tab}
        </button>
      )}
    </div>
  );
}
