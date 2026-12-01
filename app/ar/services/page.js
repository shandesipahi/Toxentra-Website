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
  title: "الخدمات — TOXENTRA",
  description:
    "تقدّم  TOXENTRA خدمات علمية وخدمات في علم السموم لدعم سلامة المنتجات واتخاذ القرارات القائمة على الأدلة عبر مختلف مراحل تطوير المنتج.",
};

const services = [
  {
    n: "1",
    icon: FlaskConical,
    title: "تقييم المخاطر السُّمّية",
    href: "/ar/services/toxicological-risk-assessment",
    text: "تقييمات شاملة للمخاطر تهدف إلى حماية صحة الإنسان ودعم الامتثال للمتطلبات التنظيمية.",
  },
  {
    n: "2",
    icon: FileCheck,
    title: "ملفات تسجيل الأدوية وCTD",
    href: "/ar/services/drug-registration-ctd",
    text: "دعم لطلبات تسجيل الأدوية في الاتحاد الأوروبي وتركيا: إعداد النظرة العامة غير الإكلينيكية (CTD 2.4)، وتقرير الخبير غير الإكلينيكي، والكتابة العلمية للنظرة العامة الإكلينيكية (CTD 2.5)",
  },
  {
    n: "3",
    icon: Microscope,
    title: "التقييم البيولوجي (ISO 10993)",
    text: "خدمات التقييم البيولوجي والتوافق الحيوي وفقًا لمتطلبات معايير ISO 10993.",
    href: "/ar/services/biological-evaluation-iso-10993",
  },
  {
    n: "4",
    icon: ShieldCheck,
    title: "علم السموم للأجهزة الطبية",
    href: "/ar/services/medical-device-safety",
    text: "دعم لتقييم السلامة والتقييم البيولوجي طوال دورة حياة الجهاز الطبي.",
  },
  {
    n: "5",
    icon: SprayCan,
    title: "سلامة مستحضرات التجميل (CPSR)",
    href: "/ar/services/cosmetic-product-safety",
    text: "إجراء تقييم علمي للسلامة وإعداد التقارير بما يتوافق مع لائحة الاتحاد الأوروبي لمستحضرات التجميل (EC) رقم 1223/2009.",
  },
  {
    n: "6",
    icon: TrendingUp,
    title: "التقييم الإكلينيكي والفارماكولوجي",
    href: "/ar/services/clinical-pharmacological-evaluation",
    text: "تقييم البيانات الإكلينيكية والفارماكولوجية والصيدلانية الحيوية لدعم تطوير المنتجات وإعداد الملفات التنظيمية وتقديمها.",
  },
  {
    n: "7",
    icon: Pill,
    title: "اليقظة الدوائية",
    href: "/ar/services/pharmacovigilance",
    bullets: ["دعم اكتشاف إشارات السلامة الدوائية", "دعم مراجعة الأدبيات العلمية", "التدريب"],
  },
  {
    n: "8",
    icon: Atom,
    title: "التصميم الجزيئي وعلم السموم الحاسوبي",
    href: "/ar/services/molecular-design-computational-toxicology",
    text: "حلول حاسوبية تشمل CADD، وتصميم الجزيئات الصغيرة، وتخليق المستقلبات، وQSAR، والالتحام الجزيئي، وعلم السموم التنبؤي.",
  },
  {
    n: "9",
    icon: FileText,
    title: "الاستشارات العلمية والسُّمّية",
    href: "/ar/services/scientific-regulatory-consulting",
    text: "حلول علمية مصممة وفقًا لمنتجك والأسواق المستهدفة، ومتوافقة مع المتطلبات التنظيمية.",
  },
  {
    n: "10",
    icon: GraduationCap,
    title: "التدريب والتأهيل العلمي",
    href: "/ar/services/training-scientific-education",
    text: "برامج تدريبية وورش عمل مخصصة في مجالات علم السموم، واليقظة الدوائية، وسلامة المنتجات.",
  },
];

const process = [
  {
    n: "01",
    icon: MessageCircle,
    title: "الاستشارة الأولية",
    text: "نتعرّف على منتجك وأهدافك واحتياجاتك التنظيمية.",
  },
  {
    n: "02",
    icon: Microscope,
    title: "التقييم العلمي",
    text: "يجري خبراؤنا التقييمات والدراسات اللازمة وفقًا لاحتياجات مشروعك.",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "استراتيجية متوافقة مع المتطلبات التنظيمية",
    text: "نقدّم حلولًا علمية متوافقة مع المتطلبات التنظيمية المعمول بها.",
  },
  {
    n: "04",
    icon: FileText,
    title: "التقرير النهائي والدعم المستمر",
    text: "نقدّم تقارير شاملة ونواصل دعمك خلال المراحل اللاحقة.",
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
    <div dir="rtl" lang="ar" className="font-arabic">
    <>
      <Navbar active="services" locale="ar" />

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-16 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <Eyebrow>خدماتنا</Eyebrow>
          <h1 className="text-4xl md:text-[2.75rem] leading-[1.15] font-bold font-serif mt-3 mb-6">
            <span className="text-navy-deep">خبرة علمية.</span>
            <br />
            <span className="text-green">حلول لسلامة المنتجات.</span>
          </h1>
          <div className="w-14 h-[3px] mb-6 bg-green" />
          <p className="text-slate-600 leading-relaxed max-w-md">
            تقدّم TOXENTRA خدمات علمية وخدمات في علم السموم لدعم سلامة المنتجات واتخاذ القرارات القائمة على الأدلة عبر مختلف مراحل تطوير المنتج.
          </p>
        </div>
        <div
          className="rounded-2xl overflow-hidden shadow-2xl p-10 md:p-14 flex justify-center"
          style={{ background: "linear-gradient(135deg, #EDE7DA 0%, #F7F3EA 50%, #E4DED0 100%)" }}
        >
          <div className="w-full max-w-sm bg-white rounded-md shadow-xl p-8 relative" style={{ minHeight: 300 }}>
            <Image src="/logo.png" alt="TOXENTRA" width={112} height={24} className="h-6 w-auto mb-8" />
            <h3 className="text-xl font-bold font-serif leading-tight text-navy-deep">
              العلم.
              <br />
              التقييم.
              <br />
              الثقة.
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
                  اعرف المزيد <ArrowRight size={15} />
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
                ناقش مشروعك معنا
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-md">
                من مراحل التطوير المبكرة وحتى الحصول على الموافقات التنظيمية، تقدّم س حلولًا علمية مصممة لتلبية احتياجات كل مرحلة من مراحل دورة حياة منتجك.
              </p>
            </div>
          </div>
          <Link
            href="/ar/contact"
            className="relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shrink-0 transition-transform hover:scale-[1.03] bg-green"
          >
            اطلب استشارة <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* PROCESS */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-14 max-w-xl mx-auto">
          <Eyebrow>كيف ندعم مشروعك؟</Eyebrow>
          <h2 className="text-2xl md:text-3xl font-bold font-serif mt-3 text-navy-deep">
            منهجية واضحة تركّز على نجاح مشروعك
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

      <Footer locale="ar" />
    </>
    </div>
  );
}
