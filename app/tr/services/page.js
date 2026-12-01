import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  FlaskConical,
  Microscope,
  ShieldCheck,
  SprayCan,
  TrendingUp,
  Pill,
  Atom,
  FileText,
  FileCheck,
  GraduationCap,
  MessageCircle,
} from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

export const metadata = {
  title: "Hizmetler — TOXENTRA",
  description:
    "TOXENTRA, ürün geliştirmenin farklı aşamalarında ürün güvenliliğini ve kanıta dayalı karar süreçlerini destekleyen bilimsel ve toksikolojik hizmetler sunar.",
};

const services = [
  {
    n: "1",
    icon: FlaskConical,
    title: "Toksikolojik Risk Değerlendirmesi",
    href: "/tr/services/toxicological-risk-assessment",
    text: "İnsan sağlığını korumak ve regülasyon uyumunu desteklemek için kapsamlı risk değerlendirmeleri.",
  },
  {
    n: "2",
    icon: FileCheck,
    title: "İlaç Ruhsat Dosyaları ve CTD",
    href: "/tr/services/drug-registration-ctd",
    text: "AB ve Türkiye ruhsat başvuruları için CTD 2.4 Klinik Dışı Genel Bakış raporu, klinik dışı uzman beyanı ve CTD 2.5 Klinik Genel Bakış bilimsel yazım desteği",
  },
  {
    n: "3",
    icon: Microscope,
    title: "Biyolojik Değerlendirme (ISO 10993)",
    text: "ISO 10993 standartlarına uygun biyolojik değerlendirme ve biyouyumluluk hizmetleri.",
    href: "/tr/services/biological-evaluation-iso-10993",
  },
  {
    n: "4",
    icon: ShieldCheck,
    title: "Tıbbi Cihaz Toksikolojisi",
    href: "/tr/services/medical-device-safety",
    text: "Tıbbi cihazın yaşam döngüsü boyunca güvenlik ve biyolojik değerlendirme desteği.",
  },
  {
    n: "5",
    icon: SprayCan,
    title: "Kozmetik Ürün Güvenliliği (CPSR)",
    href: "/tr/services/cosmetic-product-safety",
    text: "AB Kozmetik Regülasyonu (EC) No 1223/2009'a uygun bilimsel güvenlilik değerlendirmesi ve rapor hazırlığı.",
  },
  {
    n: "6",
    icon: TrendingUp,
    title: "Klinik ve Farmakolojik Değerlendirme",
    href: "/tr/services/clinical-pharmacological-evaluation",
    text: "Ürün geliştirme ve regülasyon başvurularını desteklemek için klinik, farmakolojik ve biyofarmasötik verilerin değerlendirilmesi.",
  },
  {
    n: "7",
    icon: Pill,
    title: "Farmakovijilans",
    href: "/tr/services/pharmacovigilance",
    bullets: ["Sinyal tespiti desteği", "Literatür taraması desteği", "Eğitim"],
  },
  {
    n: "8",
    icon: Atom,
    title: "Moleküler Tasarım ve Hesaplamalı Toksikoloji",
    href: "/tr/services/molecular-design-computational-toxicology",
    text: "CADD, küçük molekül tasarımı, metabolit sentezi, QSAR, docking ve öngörücü toksikoloji dahil in silico çözümler.",
  },
  {
    n: "9",
    icon: FileText,
    title: "Bilimsel ve Toksikoloji Danışmanlığı",
    href: "/tr/services/scientific-regulatory-consulting",
    text: "Ürününüze ve hedef pazarlarınıza özel, ilgili regülasyon gereklilikleriyle uyumlu bilimsel çözümler.",
  },
  {
    n: "10",
    icon: GraduationCap,
    title: "Bilimsel Eğitim ve Öğretim",
    href: "/tr/services/training-scientific-education",
    text: "Toksikoloji, farmakovijilans ve ürün güvenliği alanlarında ihtiyaca özel eğitim programları ve atölyeler.",
  },
];

const process = [
  {
    n: "01",
    icon: MessageCircle,
    title: "İlk Görüşme",
    text: "Ürününüzü, hedeflerinizi ve bilimsel ihtiyaçlarınızı değerlendiriyoruz.",
  },
  {
    n: "02",
    icon: Microscope,
    title: "Bilimsel Değerlendirme",
    text: "İlgili bilimsel değerlendirmeleri gerçekleştiriyor ve uygun değerlendirme ihtiyaçlarını belirliyoruz.",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "Regülasyonlarla Uyumlu Strateji",
    text: "İlgili regülasyon gereklilikleriyle uyumlu bilimsel çözümler sunuyoruz.",
  },
  {
    n: "04",
    icon: FileText,
    title: "Nihai Rapor ve Sürekli Destek",
    text: "Kapsamlı raporlar sunuyor ve desteğimizi sürdürüyoruz.",
  },
];

function Eyebrow({ children }) {
  return (
    <span className="text-xs font-semibold tracking-widest uppercase text-green">
      {children}
    </span>
  );
}

function IconCircle({ Icon }) {
  return (
    <div className="w-14 h-14 rounded-full flex items-center justify-center mb-5 bg-green-pale text-green">
      <Icon size={24} />
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <Navbar active="services" locale="tr" />

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-16 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <Eyebrow>Hizmetlerimiz</Eyebrow>
          <h1 className="text-4xl md:text-[2.75rem] leading-[1.15] font-bold font-serif mt-3 mb-6">
            <span className="text-navy-deep">Bilimsel Uzmanlık.</span>
            <br />
            <span className="text-green">Ürün Güvenliliğine Yönelik Çözümler.</span>
          </h1>
          <div className="w-14 h-[3px] mb-6 bg-green" />
          <p className="text-slate-600 leading-relaxed max-w-md">
            TOXENTRA, ürün geliştirmenin farklı aşamalarında ürün güvenliliğini ve kanıta dayalı karar süreçlerini destekleyen bilimsel ve toksikolojik hizmetler sunar.
          </p>
        </div>
        <div
          className="rounded-2xl overflow-hidden shadow-2xl p-10 md:p-14 flex justify-center"
          style={{ background: "linear-gradient(135deg, #EDE7DA 0%, #F7F3EA 50%, #E4DED0 100%)" }}
        >
          <div className="w-full max-w-sm bg-white rounded-md shadow-xl p-8 relative" style={{ minHeight: 300 }}>
            <Image src="/logo.png" alt="TOXENTRA" width={112} height={24} className="h-6 w-auto mb-8" />
            <h3 className="text-xl font-bold font-serif leading-tight text-navy-deep">
              Bilim.
              <br />
              Değerlendirme.
              <br />
              Güven.
            </h3>
            <svg className="absolute bottom-0 left-0 w-full opacity-70" height="60" viewBox="0 0 400 60" preserveAspectRatio="none">
              <path d="M0,40 C100,10 300,60 400,20 L400,60 L0,60 Z" fill="#2E8B57" opacity="0.15" />
            </svg>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.n}
                href={s.href || "#"}
                className="bg-white rounded-2xl border border-black/5 p-7 hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col"
              >
                <IconCircle Icon={Icon} />
                <h3 className="font-semibold text-base mb-2 leading-snug text-navy-deep">
                  {s.n}. {s.title}
                </h3>
                {s.bullets ? (
                  <ul className="text-sm text-slate-600 leading-relaxed space-y-1 mb-4 flex-1">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-green" />
                        {b}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">{s.text}</p>
                )}
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-dark">
                  Daha Fazla Bilgi <ArrowRight size={15} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA BANNER (contained) */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl px-8 py-10 md:px-12 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 bg-navy-deep">
          <svg
            className="absolute right-0 top-0 h-full opacity-[0.15] pointer-events-none"
            width="360"
            viewBox="0 0 360 240"
            preserveAspectRatio="xMidYMid slice"
          >
            {[
              [40, 40], [100, 20], [160, 80], [220, 30], [280, 70],
              [330, 130], [260, 150], [180, 170], [100, 140], [50, 190],
            ].map(([x, y], i, arr) => (
              <g key={i}>
                {i < arr.length - 1 && (
                  <line x1={x} y1={y} x2={arr[i + 1][0]} y2={arr[i + 1][1]} stroke="#2E8B57" strokeWidth="1" />
                )}
                <circle cx={x} cy={y} r="3" fill="#2E8B57" />
              </g>
            ))}
          </svg>
          <div className="flex gap-5 relative">
            <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 border border-green text-green">
              <MessageCircle size={22} />
            </div>
            <div>
              <h3 className="text-2xl font-bold font-serif text-white mb-2">
                Projenizi Konuşalım
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-md">
                Erken geliştirmeden regülasyon onayına kadar, Toxentra ürün yaşam döngünüzün her aşaması için kişiselleştirilmiş bilimsel çözümler sunar.
              </p>
            </div>
          </div>
          <Link
            href="/tr/contact"
            className="relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shrink-0 transition-transform hover:scale-[1.03] bg-green"
          >
            Danışmanlık Talep Edin <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* PROCESS */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-14 max-w-xl mx-auto">
          <Eyebrow>Projenizi Nasıl Destekliyoruz</Eyebrow>
          <h2 className="text-2xl md:text-3xl font-bold font-serif mt-3 text-navy-deep">
            İhtiyaçlarınıza Odaklanan Bilimsel Bir Süreç
          </h2>
        </div>
        <div className="grid sm:grid-cols-4 gap-8 sm:gap-4 relative">
          {process.map((p, i) => {
            const Icon = p.icon;
            return (
              <div key={p.n} className="relative flex flex-col items-center text-center px-2">
                {i < process.length - 1 && (
                  <div className="hidden sm:block absolute top-7 left-1/2 w-full border-t-2 border-dashed border-[#C9D6CE]" />
                )}
                <div className="relative w-14 h-14 rounded-full flex items-center justify-center mb-3 border-2 border-green text-green bg-cream">
                  <Icon size={22} />
                </div>
                <span className="text-xs font-semibold mb-2 text-green">{p.n}</span>
                <h3 className="font-semibold text-sm mb-1.5 text-navy-deep">{p.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-[11rem]">{p.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <Footer locale="tr" />
    </>
  );
}
