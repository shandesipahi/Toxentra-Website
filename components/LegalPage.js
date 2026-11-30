import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LegalPage({ title, updated, intro, sections, locale = "en" }) {
  const rtl = locale === "ar";
  const body = (
    <>
      <Navbar active="" locale={locale} />
      <section className="max-w-3xl mx-auto px-6 pt-16 pb-20">
        <h1 className="text-4xl font-bold font-serif text-navy-deep mb-3">{title}</h1>
        <p className="text-sm text-slate-500 mb-8">{updated}</p>
        <div className="w-14 h-[3px] mb-8 bg-green" />
        {intro && <p className="text-slate-600 leading-relaxed mb-8">{intro}</p>}
        <div className="space-y-8">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-xl font-bold font-serif text-navy-deep mb-2">{s.h}</h2>
              {s.p.map((t, i) => (
                <p key={i} className="text-slate-600 leading-relaxed text-sm mb-3">{t}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
      <Footer locale={locale} />
    </>
  );
  return rtl ? (
    <div dir="rtl" lang="ar" className="font-arabic">{body}</div>
  ) : (
    body
  );
}
