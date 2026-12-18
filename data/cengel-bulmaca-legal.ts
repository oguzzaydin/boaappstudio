import type { AppData } from "./apps";
import type { LegalBlock, LegalDoc, LegalLocale } from "./rollbye-legal";

export const CENGEL_APP_ID = "cengel-bulmaca";
export const CENGEL_UPDATED = "2026-12-18";

export const cengelLegalPaths = {
  app: "/apps/cengel-bulmaca",
  privacy: "/apps/cengel-bulmaca/privacy",
  terms: "/apps/cengel-bulmaca/terms",
  deleteData: "/apps/cengel-bulmaca/delete-data",
} as const;

export const cengelLastUpdated: Record<LegalLocale, string> = {
  en: "December 18, 2026",
  tr: "18 Aralık 2026",
};

export const cengelUi = {
  en: {
    backToApp: "Back to Çengel Bulmaca: Günlük Kelime",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    deleteData: "Delete your data",
  },
  tr: {
    backToApp: "Çengel Bulmaca: Günlük Kelime sayfasına dön",
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Koşulları",
    deleteData: "Verilerinizi silin",
  },
} as const;

export function cengelLegalLinks(locale: LegalLocale) {
  const labels = cengelUi[locale];
  return [
    { href: cengelLegalPaths.privacy, label: labels.privacy },
    { href: cengelLegalPaths.terms, label: labels.terms },
    { href: cengelLegalPaths.deleteData, label: labels.deleteData },
  ];
}

/* -------------------------------------------------------------------------- */
/* Privacy policy: app-specific sections shown inside AppPrivacyPolicy        */
/* -------------------------------------------------------------------------- */

export const cengelPrivacySections: Record<LegalLocale, LegalBlock[]> = {
  en: [
    {
      heading: "Who is responsible",
      paragraphs: [
        "The data controller for Çengel Bulmaca: Günlük Kelime (package / bundle ID com.boaapps.cengel) is Boa Apps Studio. This policy applies to the iOS and Android apps and to these app pages. You can reach us at contact@boaappstudio.com for any privacy question or request.",
      ],
    },
    {
      heading: "What the app does",
      paragraphs: [
        "Çengel Bulmaca: Günlük Kelime is a Turkish daily crossword (çengel bulmaca) and newspaper puzzle game with 123 handcrafted puzzles, a puzzle of the day, and a daily streak. It works offline. There is no account, no sign-in, and no Boa Apps Studio backend or user database.",
      ],
    },
    {
      heading: "Data stored only on your device",
      paragraphs: [
        "Your game progress, puzzle states, streaks, and settings (such as theme, font, and the anonymous usage data preference) are stored locally on your device. They are not uploaded to Boa Apps Studio. Uninstalling the app removes this local data.",
      ],
    },
    {
      heading: "Advertising and consent",
      paragraphs: [
        "The free version may show rewarded ads from Google AdMob when you choose to watch one to get a hint. AdMob may process the advertising identifier, advertising data, device and app information, approximate location derived from your IP address, and diagnostics, as described in Google’s privacy policy.",
      ],
      bullets: [
        "Where required (for example in the EEA, UK, and Türkiye where configured), the Google User Messaging Platform (UMP) consent form is shown before ad requests. You can change your choice later from the privacy options in the app, where available.",
        "On iOS, Apple’s App Tracking Transparency (ATT) prompt may be shown. If you decline, the IDFA is not available to AdMob and ads are not personalised based on tracking. You can change this in iOS Settings → Privacy & Security → Tracking.",
        "Pro removes ads.",
      ],
    },
    {
      heading: "Optional Pro: yearly subscription or lifetime unlock",
      paragraphs: [
        "Pro removes ads and unlocks unlimited hints. It is sold as a yearly auto-renewing subscription (cengel_yearly) or a one-time lifetime unlock (cengel_lifetime) through the Apple App Store or Google Play. Payments are processed by Apple or Google; we never receive your card details.",
        "RevenueCat validates purchases and keeps the Pro entitlement status linked to an anonymous app user ID. RevenueCat does not receive your game progress.",
      ],
    },
    {
      heading: "Analytics",
      paragraphs: [
        "Version 1.0.0 does not include Firebase Analytics or Firebase Crashlytics and does not send usage analytics to Boa Apps Studio. If this changes in a future version, we will update this page and the store privacy labels in the same release.",
      ],
    },
    {
      heading: "Support email",
      paragraphs: [
        "If you write to us, we process your email address and the content of your message in order to reply. We do not use support mail for advertising.",
      ],
    },
  ],
  tr: [
    {
      heading: "Sorumlu kim",
      paragraphs: [
        "Çengel Bulmaca: Günlük Kelime (paket / bundle kimliği com.boaapps.cengel) için veri sorumlusu Boa Apps Studio’dur. Bu politika iOS ve Android uygulamaları ile bu uygulama sayfaları için geçerlidir. Gizlilikle ilgili her soru veya talep için bize contact@boaappstudio.com adresinden ulaşabilirsiniz.",
      ],
    },
    {
      heading: "Uygulama ne yapar",
      paragraphs: [
        "Çengel Bulmaca: Günlük Kelime; 123 özenle hazırlanmış bulmaca, günün bulmacası ve günlük seri içeren bir Türkçe günlük çengel bulmaca ve gazete bulmacası oyunudur. İnternetsiz çalışır. Hesap, giriş ve Boa Apps Studio’ya ait bir sunucu veya kullanıcı veritabanı yoktur.",
      ],
    },
    {
      heading: "Yalnızca cihazınızda saklanan veriler",
      paragraphs: [
        "Oyun ilerlemeniz, bulmaca durumları, serileriniz ve ayarlarınız (tema, yazı tipi ve anonim kullanım verisi tercihi gibi) cihazınızda yerel olarak saklanır. Boa Apps Studio’ya yüklenmez. Uygulamayı kaldırmak bu yerel verileri siler.",
      ],
    },
    {
      heading: "Reklamlar ve onay",
      paragraphs: [
        "Ücretsiz sürüm, ipucu almak için izlemeyi seçtiğinizde Google AdMob’dan ödüllü reklam gösterebilir. AdMob; reklam kimliğini, reklam verilerini, cihaz ve uygulama bilgilerini, IP adresinden türetilen yaklaşık konumu ve tanılama verilerini Google’ın gizlilik politikasında açıklandığı şekilde işleyebilir.",
      ],
      bullets: [
        "Gerekli yerlerde (örneğin AEA, Birleşik Krallık ve yapılandırıldığı yerlerde Türkiye) reklam isteklerinden önce Google Kullanıcı Mesajlaşma Platformu (UMP) onay formu gösterilir. Seçiminizi daha sonra, sunuluyorsa uygulamadaki gizlilik seçeneklerinden değiştirebilirsiniz.",
        "iOS’ta Apple’ın Uygulama İzleme Şeffaflığı (ATT) istemi gösterilebilir. Reddederseniz IDFA AdMob için kullanılamaz ve reklamlar izlemeye dayalı kişiselleştirilmez. Bunu iOS Ayarlar → Gizlilik ve Güvenlik → İzleme’den değiştirebilirsiniz.",
        "Pro reklamları kaldırır.",
      ],
    },
    {
      heading: "İsteğe bağlı Pro: yıllık abonelik veya ömür boyu açma",
      paragraphs: [
        "Pro, reklamları kaldırır ve sınırsız ipucu açar. Apple App Store veya Google Play üzerinden yıllık, otomatik yenilenen abonelik (cengel_yearly) veya tek seferlik ömür boyu açma (cengel_lifetime) olarak satılır. Ödemeler Apple veya Google tarafından işlenir; kart bilgileriniz bize hiçbir zaman ulaşmaz.",
        "RevenueCat satın alımları doğrular ve Pro hak durumunu anonim bir uygulama kullanıcı kimliğine bağlı olarak tutar. RevenueCat oyun ilerlemenizi almaz.",
      ],
    },
    {
      heading: "Analitik",
      paragraphs: [
        "1.0.0 sürümü Firebase Analytics veya Firebase Crashlytics içermez ve Boa Apps Studio’ya kullanım analitiği göndermez. Bu durum ileriki bir sürümde değişirse bu sayfayı ve mağaza gizlilik etiketlerini aynı sürümde güncelleriz.",
      ],
    },
    {
      heading: "Destek e-postası",
      paragraphs: [
        "Bize yazarsanız yanıt verebilmek için e-posta adresinizi ve mesajınızın içeriğini işleriz. Destek e-postalarını reklam için kullanmayız.",
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Terms: app-specific sections                                               */
/* -------------------------------------------------------------------------- */

export const cengelTermsSections: Record<LegalLocale, LegalBlock[]> = {
  en: [
    {
      heading: "Free use, ads, and hints",
      paragraphs: [
        "The game is free to download and play. In the free version you may choose to watch a rewarded ad to get a hint. Ad availability depends on your connection, region, and consent choices.",
      ],
    },
    {
      heading: "Pro: subscription and lifetime unlock",
      paragraphs: [
        "Pro (ad-free play and unlimited hints) is available as a yearly auto-renewing subscription or a one-time lifetime unlock. The price is shown in the store before you confirm.",
        "The yearly subscription renews automatically unless you cancel at least 24 hours before the end of the current period. Payment is charged to your Apple ID or Google Play account at confirmation of purchase. You can manage or cancel the subscription in your store account settings. The lifetime unlock is a one-time purchase and does not renew.",
        "Purchases are tied to your store account and can be restored on a new installation with the same account using “Restore purchases”. Payments, cancellations, and refunds are handled by Apple or Google Play under their terms. Nothing in these terms limits mandatory consumer rights under the law of your country.",
      ],
    },
    {
      heading: "Apple EULA",
      paragraphs: [
        "For iOS, the Apple Licensed Application End User License Agreement (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) also applies. If these terms and Apple’s EULA conflict on an iOS issue, Apple’s terms control to the extent required.",
      ],
    },
  ],
  tr: [
    {
      heading: "Ücretsiz kullanım, reklamlar ve ipuçları",
      paragraphs: [
        "Oyunu indirmek ve oynamak ücretsizdir. Ücretsiz sürümde ipucu almak için ödüllü reklam izlemeyi seçebilirsiniz. Reklamların sunulması bağlantınıza, bölgenize ve onay seçimlerinize bağlıdır.",
      ],
    },
    {
      heading: "Pro: abonelik ve ömür boyu açma",
      paragraphs: [
        "Pro (reklamsız oyun ve sınırsız ipucu), yıllık otomatik yenilenen abonelik veya tek seferlik ömür boyu açma olarak sunulur. Fiyat, onaylamadan önce mağazada gösterilir.",
        "Yıllık abonelik, mevcut dönemin bitiminden en az 24 saat önce iptal edilmedikçe otomatik olarak yenilenir. Ödeme, satın alma onayında Apple Kimliğinizden veya Google Play hesabınızdan tahsil edilir. Aboneliği mağaza hesabınızın ayarlarından yönetebilir veya iptal edebilirsiniz. Ömür boyu açma tek seferlik bir satın almadır ve yenilenmez.",
        "Satın almalar mağaza hesabınıza bağlıdır ve aynı hesapla yapılan yeni bir kurulumda “Satın Almaları Geri Yükle” ile geri yüklenebilir. Ödemeler, iptaller ve iadeler kendi koşullarına göre Apple veya Google Play tarafından yürütülür. Bu koşulların hiçbir hükmü, ülkenizin hukukundan doğan zorunlu tüketici haklarınızı sınırlamaz.",
      ],
    },
    {
      heading: "Apple EULA",
      paragraphs: [
        "iOS için Apple Lisanslı Uygulama Son Kullanıcı Lisans Sözleşmesi (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) de geçerlidir. Bu koşullar ile Apple’ın EULA’sı bir iOS konusunda çelişirse, gerektiği ölçüde Apple’ın koşulları geçerlidir.",
      ],
    },
  ],
};

export const cengelTermsPrivacyNote: Record<LegalLocale, string> = {
  en: "For Çengel Bulmaca: Günlük Kelime, your game progress and settings stay on your device. There is no account. Rewarded ads are provided by Google AdMob, and optional Pro purchases are billed by Apple or Google Play and validated with RevenueCat. You can delete your data as described on the data deletion page.",
  tr: "Çengel Bulmaca: Günlük Kelime’de oyun ilerlemeniz ve ayarlarınız cihazınızda kalır. Hesap yoktur. Ödüllü reklamlar Google AdMob tarafından sunulur; isteğe bağlı Pro satın almaları Apple veya Google Play tarafından faturalandırılır ve RevenueCat ile doğrulanır. Verilerinizi veri silme sayfasında anlatıldığı gibi silebilirsiniz.",
};

/* -------------------------------------------------------------------------- */
/* Delete-data page                                                           */
/* -------------------------------------------------------------------------- */

export const cengelDeleteDataDocs: Record<LegalLocale, LegalDoc> = {
  en: {
    title: "Delete your data — Çengel Bulmaca: Günlük Kelime",
    summary:
      "Çengel Bulmaca: Günlük Kelime has no account and no cloud database, so your game data lives only on your device. This page explains how to delete it, and how to ask us to delete purchase or advertising records held by our service providers.",
    updatedLabel: "Last updated: December 18, 2026",
    sections: [
      {
        heading: "1. There is no account to delete",
        paragraphs: [
          "The game does not ask you to sign up, and Boa Apps Studio does not run a server or user database that stores your progress or settings. There is therefore no online account to close.",
        ],
      },
      {
        heading: "2. Delete the data on your device",
        paragraphs: [
          "Puzzle progress, puzzle states, streaks, and settings are stored locally. You can delete them in either of these ways:",
        ],
        bullets: [
          "Uninstall the app. iOS and Android delete the app’s local data when it is removed.",
          "On Android, you can keep the app and open Settings > Apps > Çengel Bulmaca > Storage > Clear storage. Menu names can differ slightly by device and Android version.",
        ],
      },
      {
        heading: "3. Purchase records",
        bullets: [
          "Your App Store or Google Play purchase history is managed by Apple or Google. Refunds are handled by the store. Deleting app data does not cancel a subscription; cancel it in your store account settings.",
          "If you bought Pro, RevenueCat keeps a purchase record linked to an anonymous app user ID. To delete it, email contact@boaappstudio.com and include, if possible, the order number from your store receipt. We will delete the related customer record in RevenueCat where RevenueCat allows it.",
          "Deleting the RevenueCat record does not cancel or refund the purchase in the store. If you still own the purchase, you can restore it later with “Restore purchases”.",
        ],
      },
      {
        heading: "4. Advertising identifiers",
        paragraphs: [
          "You can reset or delete the advertising ID in Android system settings, or on iOS turn off tracking in Settings → Privacy & Security → Tracking. To ask about advertising data associated with the app that Google or we can delete, use the email address below.",
        ],
      },
      {
        heading: "5. How to contact us",
        paragraphs: [
          "Email contact@boaappstudio.com or support@boaappstudio.com with the subject “Çengel Bulmaca data deletion”. Tell us the platform (iOS or Android) and what you want deleted. We aim to respond within 30 days.",
        ],
      },
    ],
  },
  tr: {
    title: "Verilerinizi silin — Çengel Bulmaca: Günlük Kelime",
    summary:
      "Çengel Bulmaca: Günlük Kelime’de hesap ve bulut veritabanı yoktur; oyun verileriniz yalnızca cihazınızda bulunur. Bu sayfa bu verileri nasıl sileceğinizi ve hizmet sağlayıcılarımızdaki satın alma veya reklam kayıtlarının silinmesini nasıl isteyeceğinizi açıklar.",
    updatedLabel: "Son güncelleme: 18 Aralık 2026",
    sections: [
      {
        heading: "1. Silinecek bir hesap yok",
        paragraphs: [
          "Oyun kayıt olmanızı istemez; Boa Apps Studio ilerlemenizi veya ayarlarınızı saklayan bir sunucu ya da kullanıcı veritabanı işletmez. Bu nedenle kapatılacak çevrimiçi bir hesap yoktur.",
        ],
      },
      {
        heading: "2. Cihazınızdaki verileri silin",
        paragraphs: [
          "Bulmaca ilerlemesi, bulmaca durumları, seriler ve ayarlar yerel olarak saklanır. Bunları şu iki yoldan biriyle silebilirsiniz:",
        ],
        bullets: [
          "Uygulamayı kaldırın. iOS ve Android, uygulama kaldırıldığında yerel verilerini siler.",
          "Android’de uygulamayı tutup Ayarlar > Uygulamalar > Çengel Bulmaca > Depolama > Depolamayı temizle yolunu açabilirsiniz. Menü adları cihaza ve Android sürümüne göre biraz değişebilir.",
        ],
      },
      {
        heading: "3. Satın alma kayıtları",
        bullets: [
          "App Store veya Google Play satın alma geçmişiniz Apple veya Google tarafından yönetilir. İadeler mağaza tarafından yapılır. Uygulama verilerini silmek aboneliği iptal etmez; aboneliği mağaza hesabınızın ayarlarından iptal edin.",
          "Pro satın aldıysanız RevenueCat, anonim bir uygulama kullanıcı kimliğine bağlı bir satın alma kaydı tutar. Silmek için mağaza makbuzunuzdaki sipariş numarasını mümkünse ekleyerek contact@boaappstudio.com adresine e-posta gönderin. RevenueCat’in izin verdiği ölçüde ilgili müşteri kaydını RevenueCat’te sileriz.",
          "RevenueCat kaydını silmek mağazadaki satın almayı iptal etmez veya iade etmez. Satın alma hâlâ size aitse daha sonra “Satın Almaları Geri Yükle” ile geri yükleyebilirsiniz.",
        ],
      },
      {
        heading: "4. Reklam kimlikleri",
        paragraphs: [
          "Android sistem ayarlarından reklam kimliğini sıfırlayabilir veya silebilir, iOS’ta Ayarlar → Gizlilik ve Güvenlik → İzleme’den izlemeyi kapatabilirsiniz. Uygulamayla ilişkili olup Google’ın veya bizim silebildiğimiz reklam verileri hakkında sormak için aşağıdaki e-posta adresini kullanın.",
        ],
      },
      {
        heading: "5. Bize nasıl ulaşırsınız",
        paragraphs: [
          "Konu satırına «Çengel Bulmaca veri silme» yazarak contact@boaappstudio.com veya support@boaappstudio.com adresine e-posta gönderin. Platformu (iOS veya Android) ve silinmesini istediğiniz veriyi belirtin. 30 gün içinde yanıt vermeyi amaçlarız.",
        ],
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/* Turkish landing page overrides                                             */
/* -------------------------------------------------------------------------- */

export const cengelTr: Partial<AppData> = {
  tagline: "Türkçe günlük çengel bulmaca oyunu",
  description:
    "Çengel Bulmaca: Günlük Kelime, klasik gazete çengel bulmacasını telefonunuza getirir. Özenle hazırlanmış 123 bulmacayı çözün, günün bulmacasını oynayın, günlük serinizi büyütün ve ipuçlarını okumak için yakınlaşın. Oyun internetsiz çalışır.",
  screenshotAlts: [
    "Gazete çengeli cebinde. Büyük gazete sayfaları, internetsiz oynanır.",
    "Yol boyunca bulmaca çöz. Bölüm bölüm ilerleyen bulmaca yolu.",
    "Büyük sayfalar üç zorlukta. Kolay, Orta ve Zor gazete bulmacaları.",
    "Yakınlaş, ipucunu rahat oku. Oklar kelimenin yönünü gösterir.",
    "Her gün serini büyüt. Günün bulmacası ve günlük seri.",
    "El yazısı ve karanlık tema. Ayarlardan istediğin gibi seç.",
  ],
  monetization: "Ücretsiz • isteğe bağlı Pro",
  adNote:
    "Ödüllü reklamlar yalnızca ipucu için izlemeyi seçtiğinizde gösterilir. İsteğe bağlı Pro (yıllık abonelik veya tek seferlik ömür boyu açma) reklamları kaldırır ve sınırsız ipucu açar.",
  features: [
    "Özenle hazırlanmış 123 Türkçe çengel bulmaca",
    "Günün bulmacası ve günlük seri",
    "Kolay, Orta ve Zor gazete boyutunda sayfalar",
    "Bölüm bölüm ilerleyen bulmaca yolu",
    "İpuçlarını okumak için yakınlaştırma; oklar kelimenin yönünü gösterir",
    "El yazısı yazı tipi ve karanlık tema",
    "İnternetsiz oynama; ilerleme cihazınızda kalır",
    "İsteğe bağlı Pro: reklamsız oyun ve sınırsız ipucu",
  ],
  lastUpdated: cengelLastUpdated.tr,
  collectionLimits:
    "Bulmaca ilerlemesi, bulmaca durumları, seriler ve ayarlar yalnızca cihazınızda saklanır. Hesap, giriş ve Boa Apps Studio’ya ait bir sunucu veya kullanıcı veritabanı yoktur. Uygulama rehber, hassas konum, kamera veya fotoğraf galerisi erişimi istemez.",
  dataUsageNote:
    "Gizliliğine saygı duyuyoruz. Bulmaca ilerlemen ve ayarların cihazında kalır; hesap yoktur. Ödüllü ipucu reklamları için Google AdMob reklam verilerini işleyebilir; gerekli yerlerde önce onay istenir. Satın almalar Apple veya Google Play tarafından işlenir ve RevenueCat ile doğrulanır.",
  advertisingIntro:
    "Oyunu ücretsiz tutmak için Google AdMob ödüllü reklamlarını kullanırız. Ödüllü reklam yalnızca ipucu almak için izlemeyi seçtiğinizde gösterilir. Pro reklamları kaldırır.",
  advertisingServices: [
    {
      name: "Google AdMob",
      description:
        "Yalnızca izlemeyi seçtiğinizde ödüllü ipucu reklamları göstermek için Google AdMob kullanırız. AdMob; reklam kimliğini (iOS’ta yalnızca Apple’ın Uygulama İzleme Şeffaflığı isteminde izlemeye izin verirseniz IDFA), reklam verilerini, cihaz ve uygulama bilgilerini, IP adresinden türetilen yaklaşık konumu ve tanılama verilerini işleyebilir. Gerekli yerlerde reklam istenmeden önce Google UMP onay formu gösterilir.",
    },
  ],
  childrenPrivacyNote:
    "Çengel Bulmaca: Günlük Kelime genel kitleye yönelik bir bulmaca oyunudur ve 13 yaşından küçük çocuklara yönelik değildir. 13 yaşından küçük çocuklardan bilerek kişisel veri toplamayız. 13 yaşından küçük bir çocuğun uygulama üzerinden kişisel veri paylaştığını düşünüyorsanız bize ulaşın; verinin silinmesine yardımcı oluruz. Kişisel verilerinizi üçüncü taraflara satmaz, kiralamaz veya takas etmeyiz.",
  privacyHighlights: [
    {
      icon: "Smartphone",
      title: "İlerleme cihazda kalır",
      description: "Bulmaca ilerlemesi, seriler ve ayarlar yalnızca telefonunuzda saklanır.",
      color: "emerald",
    },
    {
      icon: "Shield",
      title: "Hesap gerekmez",
      description: "Oyun hesap oluşturmanızı veya giriş yapmanızı istemez.",
      color: "blue",
    },
    {
      icon: "CheckCircle",
      title: "Reklam yalnızca siz seçince",
      description: "Ödüllü reklamlar yalnızca ipucu için izlemeyi seçtiğinizde görünür. Pro reklamları kaldırır.",
      color: "purple",
    },
  ],
  dataCollection: [
    {
      icon: "Smartphone",
      title: "Cihazdaki oyun verileri",
      description:
        "Bulmaca ilerlemesi, bulmaca durumları, seriler ve ayarlar yalnızca cihazınızda saklanır ve Boa Apps Studio’ya gönderilmez.",
    },
    {
      icon: "Ad",
      title: "Reklam verileri",
      description:
        "Ödüllü ipucu reklamları kullanıldığında Google AdMob reklam kimliğini ve teknik verileri işleyebilir. Gerekli yerlerde önce onay istenir.",
    },
    {
      icon: "Database",
      title: "Satın almalar",
      description:
        "İsteğe bağlı Pro satın almaları (yıllık abonelik veya ömür boyu açma) Apple veya Google Play tarafından işlenir ve RevenueCat ile anonim bir uygulama kullanıcı kimliği üzerinden doğrulanır. Kart bilgileriniz bize ulaşmaz.",
    },
  ],
  ogImageAlt:
    "Gazete görünümlü arka planda Her gün bir çengel yazan Çengel Bulmaca tanıtım görseli.",
  faqs: [
    {
      question: "Oyun internetsiz çalışır mı?",
      answer:
        "Evet. Bulmacalar internet bağlantısı olmadan çözülebilir. Reklamlar ve satın almalar için internet bağlantısı gerekir.",
    },
    {
      question: "Oyun ücretsiz mi?",
      answer:
        "Evet. Oyun ücretsizdir. İpucu almak için ödüllü reklam izlemeyi seçebilirsiniz. İsteğe bağlı Pro reklamları kaldırır ve sınırsız ipucu açar.",
    },
    {
      question: "Pro neleri içerir?",
      answer:
        "Pro, reklamsız oyun ve sınırsız ipucu sunar. App Store veya Google Play üzerinden yıllık abonelik ya da tek seferlik ömür boyu açma olarak alınabilir.",
    },
    {
      question: "İlerlemem internette saklanıyor mu?",
      answer:
        "Hayır. Bulmaca ilerlemeniz, serileriniz ve ayarlarınız cihazınızda kalır. Hesap yoktur.",
    },
    {
      question: "Kaç bulmaca var?",
      answer:
        "Oyunda Kolay, Orta ve Zor zorluklarında özenle hazırlanmış 123 Türkçe çengel bulmaca ve ayrıca günün bulmacası bulunur.",
    },
  ],
};
