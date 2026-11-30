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
    href: "/privacy-policy",
  },
  tr: {
    msg: "Trafiği ve çevrimiçi kampanyalarımızın performansını ölçmek için bir Google etiketi kullanıyoruz. Çerezler yalnızca kabul etmeniz hâlinde yerleştirilir.",
    accept: "Kabul Et",
    decline: "Reddet",
    more: "Gizlilik Politikası",
    href: "/tr/privacy-policy",
  },
  ar: {
    msg: "نستخدم وسم Google لقياس حركة الزيارات وأداء حملاتنا عبر الإنترنت. لا يتم وضع ملفات تعريف الارتباط إلا إذا وافقت.",
    accept: "موافق",
    decline: "رفض",
    more: "سياسة الخصوصية",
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
  const [show, setShow] = useState(false);

  useEffect(() => {
    let saved = null;
    try {
      saved = window.localStorage.getItem(KEY);
    } catch (e) {}
    if (saved === "granted") updateConsent(true);
    else if (saved === "denied") updateConsent(false);
    else setShow(true);
  }, []);

  function choose(granted) {
    try {
      window.localStorage.setItem(KEY, granted ? "granted" : "denied");
    } catch (e) {}
    updateConsent(granted);
    setShow(false);
  }

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-2xl border border-black/10 bg-white p-5 shadow-2xl md:flex md:items-center md:gap-6"
    >
      <p className="text-sm leading-relaxed text-slate-600 md:flex-1">
        {t.msg}{" "}
        <Link href={t.href} className="underline text-green-dark">
          {t.more}
        </Link>
      </p>
      <div className="mt-4 flex gap-3 md:mt-0 md:shrink-0">
        <button
          type="button"
          onClick={() => choose(false)}
          className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-navy-deep hover:bg-slate-50"
        >
          {t.decline}
        </button>
        <button
          type="button"
          onClick={() => choose(true)}
          className="rounded-full bg-green-dark px-5 py-2 text-sm font-semibold text-white hover:opacity-90"
        >
          {t.accept}
        </button>
      </div>
    </div>
  );
}
