import { FileText, Scale, Layers, Search } from "lucide-react";
import ServiceDetailLayout from "../../../../components/ServiceDetailLayout";

export const metadata = {
  title: "İlaç Ruhsat Dosyaları ve CTD — TOXENTRA",
  description:
    "AB ve Türkiye ruhsat başvuruları için CTD 2.4 Klinik Dışı Genel Bakış raporu, klinik dışı uzman beyanı ve CTD 2.5 Klinik Genel Bakış bilimsel yazım desteği",
};

const services = [
  { icon: FileText, title: "CTD 2.4 Klinik Dışı Genel Bakış", text: "Rapor hazırlama, bilimsel revizyon ve dosya kapsamına göre Modül 1.4.2 klinik dışı uzman beyanı." },
  { icon: Scale, title: "CTD 2.5 Klinik Genel Bakış", text: "Bilimsel yazım, klinik güvenlilik değerlendirmesi ve mevcut raporların revizyonu." },
  { icon: Layers, title: "CTD 2.6 Klinik Dışı Özetler", text: "Dosya gerektirdiğinde yazılı ve tablolu toksikoloji özetlerinin hazırlanması." },
  { icon: Search, title: "Ruhsat dosyası incelemesi", text: "Klinik dışı veri boşluğu analizi ve otoritenin toksikoloji ve güvenlilik sorularına bilimsel yanıt desteği." }
];

const whyUs = [
  "Toksikoloji ve risk değerlendirmesinde bağımsız bilimsel uzmanlık.",
  "Uluslararası regülasyon beklentileriyle uyumlu, kanıta dayalı değerlendirmeler.",
  "İlaç, tıbbi cihaz, kozmetik ve kimyasallar genelinde deneyim.",
  "Şeffaf, bilimsel olarak gerekçelendirilmiş karar alma.",
  "Regülasyon ve ürün geliştirme ihtiyaçlarına özel, projeye özgü çözümler."
];

const faqs = [];

const related = [
  { title: "Toksikolojik Risk Değerlendirmesi", href: "/services/toxicological-risk-assessment" },
  { title: "Klinik ve Farmakolojik Değerlendirme", href: "/services/clinical-pharmacological-evaluation" },
  { title: "Bilimsel ve Toksikoloji Danışmanlığı", href: "/services/scientific-regulatory-consulting" }
];

export default function Page() {
  return (
    <ServiceDetailLayout
      eyebrow="İlaç Ruhsat Dosyaları ve CTD"
      title="İlaç Ruhsat Dosyaları ve CTD"
      subtitle="AB ve Türkiye ruhsat başvuruları için CTD 2.4 Klinik Dışı Genel Bakış raporu, klinik dışı uzman beyanı ve CTD 2.5 Klinik Genel Bakış bilimsel yazım desteği"
      overview={[
        "AB ve Türkiye ruhsat başvuruları için CTD 2.4 Klinik Dışı Genel Bakış raporu, klinik dışı uzman beyanı ve CTD 2.5 Klinik Genel Bakış bilimsel yazım desteği"
      ]}
      services={services}
      whyUs={whyUs}
      faqs={faqs}
      related={related}
      ctaTitle="Bağımsız bilimsel uzmanlık mı arıyorsunuz?"
      ctaText="Her ürün kendine özgü toksikolojik ve regülasyon zorlukları taşır. Uzmanlarımız; ürün güvenliliğini, regülasyon uyumunu ve başarılı ürün geliştirmeyi desteklemek üzere tasarlanmış, kişiselleştirilmiş ve kanıta dayalı çözümler sunar."
      locale="tr"
    />
  );
}
