import type { AppPitch } from "@/data/app-pitch";
import type { LegalLocale } from "@/data/rollbye-legal";

export const rollbyePitch: Record<LegalLocale, AppPitch> = {
  en: {
    headline: "Clean up your photos, one swipe at a time",
    lead: "Rollbye shows your photos month by month. Swipe right to keep one, left to put it in the Delete Box. Nothing is deleted until you check the box and say OK.",
    facts: [
      "Swiping is free, with no limit",
      "No account",
      "Photos stay on your phone",
      "Nine languages"
    ],
    tryIt: "Try it on this phone. These are not your photos.",
    why: "Why Rollbye",
    reasons: [
      { title: "You never face the whole gallery", text: "It is one month at a time. You can stop, and carry on from the same place later." },
      { title: "Mistakes are easy to undo", text: "Everything you swipe left waits in the Delete Box. Take a photo out again before you confirm." },
      { title: "It finds what takes up space", text: "Screenshots and large videos come up in their own lists. Both tools are free." },
      { title: "Your photos go nowhere", text: "The app looks at them on your phone. There is no upload and no cloud copy." }
    ],
    goodTitle: "Who it is for",
    good: [
      "You have thousands of photos and never start",
      "Your phone says storage is full",
      "You want to look before anything is deleted"
    ],
    notTitle: "Who it is not for",
    notFor: [
      "You want an app that deletes by itself",
      "You want a cloud backup: Rollbye does not store photos",
      "You have an iPhone: that version is not out yet"
    ],
    questions: [
      {
        title: "Using it",
        known: [2, 4],
        more: [
          { question: "Can I undo a swipe?", answer: "Yes. You can go back up to 50 steps, and take anything out of the Delete Box before you confirm." },
          { question: "Which permission does it need?", answer: "Access to your photos and videos, because sorting them is what it does. Notifications are optional, for a weekly reminder." }
        ]
      },
      {
        title: "Price",
        known: [1, 3],
        more: [
          { question: "How do I pay for Premium?", answer: "Monthly, yearly, or once for life. The store shows the price before you confirm, and you cancel a subscription in your store account." }
        ]
      },
      {
        title: "Your data",
        known: [0],
        more: [
          { question: "What do you collect?", answer: "Your photos and videos are never sent. After you make a choice in the consent form, Google services are used for usage statistics, crash reports, and ads. RevenueCat validates Premium." },
          { question: "How do I delete everything?", answer: "Open Settings and tap “Reset app data”, or uninstall the app. Your photos stay in your gallery." }
        ]
      }
    ]
  },
  tr: {
    headline: "Fotoğraflarını kaydıra kaydıra temizle",
    lead: "Rollbye fotoğraflarını ay ay gösterir. Sağa kaydırınca kalır, sola kaydırınca Silme Kutusu’na girer. Sen kutuya bakıp onaylamadan hiçbir şey silinmez.",
    facts: [
      "Kaydırmak ücretsiz ve sınırsız",
      "Hesap yok",
      "Fotoğrafların telefonunda kalır",
      "Dokuz dil"
    ],
    tryIt: "Bu telefonda dene. Bunlar senin fotoğrafların değil.",
    why: "Neden Rollbye?",
    reasons: [
      { title: "Bütün galeriyle tek seferde uğraşmazsın", text: "Karşına bir seferde bir ay gelir. İstediğin yerde bırakır, sonra oradan devam edersin." },
      { title: "Yanlışını kolayca geri alırsın", text: "Sola kaydırdığın her şey Silme Kutusu’nda bekler. Onaylamadan önce istediğini geri çıkarırsın." },
      { title: "Yer kaplayanı bulur", text: "Ekran görüntüleri ve büyük videolar ayrı listelerde çıkar. İki araç da ücretsiz." },
      { title: "Fotoğrafların bir yere gitmez", text: "Uygulama onlara telefonunda bakar. Yükleme yok, bulut kopyası yok." }
    ],
    goodTitle: "Kimler için?",
    good: [
      "Binlerce fotoğrafı olup bir türlü başlayamayanlar",
      "Telefonu “depolama dolu” diyenler",
      "Silmeden önce bakmak isteyenler"
    ],
    notTitle: "Kimler için değil?",
    notFor: [
      "Kendi kendine silen bir uygulama isteyenler",
      "Bulut yedeği arayanlar: Rollbye fotoğraf saklamaz",
      "iPhone kullananlar: o sürüm henüz çıkmadı"
    ],
    questions: [
      {
        title: "Kullanım",
        known: [2, 4],
        more: [
          { question: "Kaydırmayı geri alabilir miyim?", answer: "Evet. 50 adıma kadar geri dönebilir, onaylamadan önce istediğini Silme Kutusu’ndan çıkarabilirsin." },
          { question: "Hangi izni ister?", answer: "Fotoğraf ve videolarına erişim, çünkü işi onları ayıklamak. Bildirim izni isteğe bağlıdır, haftalık hatırlatma içindir." }
        ]
      },
      {
        title: "Ücret",
        known: [1, 3],
        more: [
          { question: "Premium’u nasıl öderim?", answer: "Aylık, yıllık veya bir kez ömür boyu. Fiyatı onaylamadan önce mağazada görürsün. Aboneliği mağaza hesabından iptal edersin." }
        ]
      },
      {
        title: "Verilerin",
        known: [0],
        more: [
          { question: "Hangi verileri topluyorsunuz?", answer: "Fotoğraf ve videoların hiçbir yere gönderilmez. İzin formunda seçimini yaptıktan sonra kullanım istatistikleri, çökme raporları ve reklamlar için Google hizmetleri kullanılır. Premium’u RevenueCat doğrular." },
          { question: "Her şeyi nasıl silerim?", answer: "Ayarlar’da “Uygulama verilerini sıfırla” seçeneğine dokun veya uygulamayı kaldır. Fotoğrafların galerinde kalır." }
        ]
      }
    ]
  }
};
