import LegalPage from "../../../components/LegalPage";

export const metadata = {
  title: "Kullanım Koşulları — TOXENTRA",
  description: "TOXENTRA web sitesinin kullanım koşulları.",
};

const sections = [
  {
    "h": "1. Kabul",
    "p": [
      "toxentra.com'a erişerek veya siteyi kullanarak bu Kullanım Koşulları'nı kabul etmiş olursunuz. Kabul etmiyorsanız lütfen siteyi kullanmayın."
    ]
  },
  {
    "h": "2. Web Sitesinin Amacı",
    "p": [
      "Web sitesi, TOXENTRA Ar-Ge ve Danışmanlık Ltd. Şti.'nin hizmetleri hakkında genel bilgi sunar. İçerik yalnızca bilgilendirme amaçlıdır; bilimsel, düzenleyici, tıbbi veya hukuki danışmanlık niteliği taşımaz ve danışmanlık ilişkisi doğurmaz. Danışmanlık hizmetleri yalnızca ayrı bir yazılı sözleşme kapsamında sunulur."
    ]
  },
  {
    "h": "3. Fikri Mülkiyet",
    "p": [
      "Bu web sitesindeki metinler, grafikler, logo ve diğer içerikler TOXENTRA'ya veya lisans verenlerine aittir ve ilgili fikri mülkiyet mevzuatıyla korunur. İçeriği kendi ticari olmayan kullanımınız için görüntüleyebilir ve yazdırabilirsiniz; ancak önceden yazılı iznimiz olmadan kopyalayamaz, değiştiremez, dağıtamaz veya yeniden kullanamazsınız.",
      "Sitedeki telif hakkı ve marka bildirimlerini kaldıramaz veya değiştiremezsiniz."
    ]
  },
  {
    "h": "4. Bilgilerin Doğruluğu",
    "p": [
      "Sitedeki bilgileri doğru ve güncel tutmak için makul çaba gösteriyoruz; ancak bilgilerin eksiksiz, güncel veya hatasız olduğunu garanti etmiyoruz. Mevzuat ve bilimsel kılavuzlar değişebilir; ürününüze uygulanan gereklilikleri bizimle veya ilgili otoriteyle teyit etmenizi öneririz."
    ]
  },
  {
    "h": "5. Kabul Edilebilir Kullanım",
    "p": [
      "Siteyi kötüye kullanmamayı, yetkisiz erişim girişiminde bulunmamayı, zararlı kod yüklememeyi ve hukuka aykırı bir amaçla kullanmamayı kabul edersiniz. İletişim formuyla gönderdiğiniz bilgiler doğru olmalı ve başkalarının haklarını ihlal etmemelidir.",
      "Başkalarına ait kişisel verileri izinsiz paylaşmamayı ve site içeriğini izinsiz kopyalamamayı da kabul edersiniz. Bu koşulların ihlali hâlinde siteye erişiminizi kısıtlama veya sonlandırma hakkımızı saklı tutarız."
    ]
  },
  {
    "h": "6. Sorumluluğun Sınırlandırılması",
    "p": [
      "Kanunun izin verdiği ölçüde TOXENTRA, siteyi kullanmanızdan veya kullanamamanızdan ya da içeriğe güvenmenizden doğan hiçbir kayıp veya zarardan sorumlu değildir."
    ]
  },
  {
    "h": "7. Dış Bağlantılar",
    "p": [
      "Web sitesi, LinkedIn gibi üçüncü taraf sitelere bağlantı içerebilir. Bu sitelerin içeriğini ve uygulamalarını kontrol etmiyoruz ve sorumluluk kabul etmiyoruz."
    ]
  },
  {
    "h": "8. Gizlilik",
    "p": [
      "Kişisel veriler Gizlilik Politikamıza uygun olarak işlenir."
    ]
  },
  {
    "h": "9. Uygulanacak Hukuk",
    "p": [
      "Bu koşullara Türkiye Cumhuriyeti hukuku uygulanır. Emredici hükümler aksini öngörmedikçe uyuşmazlıklarda İstanbul mahkemeleri yetkilidir."
    ]
  },
  {
    "h": "10. Değişiklikler ve İletişim",
    "p": [
      "Bu koşulları, yeni sürümü bu sayfada yayımlayarak her zaman güncelleyebiliriz. Sorularınızı info@toxentra.com adresine iletebilirsiniz."
    ]
  }
];

export default function TermsOfUsePageTR() {
  return (
    <LegalPage
      locale="tr"
      title={"Kullanım Koşulları"}
      updated={"Son güncelleme: Kasım 2026"}
      intro={"Bu koşullar toxentra.com'u kullanımınızı düzenler."}
      sections={sections}
    />
  );
}
