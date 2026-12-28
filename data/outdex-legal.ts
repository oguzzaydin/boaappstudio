import type { AppData } from "./apps";
import type { LegalBlock, LegalDoc, LegalLocale } from "./rollbye-legal";

export const OUTDEX_APP_ID = "outdex";
export const OUTDEX_UPDATED = "2026-12-28";

export const outdexLegalPaths = {
  app: "/apps/outdex",
  privacy: "/apps/outdex/privacy",
  terms: "/apps/outdex/terms",
  deleteData: "/apps/outdex/delete-data",
} as const;

export const outdexLastUpdated: Record<LegalLocale, string> = {
  en: "December 28, 2026",
  tr: "28 Aralık 2026",
};

export const outdexUi = {
  en: { backToApp: "Back to Outdex", privacy: "Privacy Policy", terms: "Terms of Use", deleteData: "Delete your data" },
  tr: { backToApp: "Outdex sayfasına dön", privacy: "Gizlilik Politikası", terms: "Kullanım Koşulları", deleteData: "Verilerinizi silin" },
} as const;

export function outdexLegalLinks(locale: LegalLocale) {
  const labels = outdexUi[locale];
  return [
    { href: outdexLegalPaths.privacy, label: labels.privacy },
    { href: outdexLegalPaths.terms, label: labels.terms },
    { href: outdexLegalPaths.deleteData, label: labels.deleteData },
  ];
}

export const outdexPrivacySections: Record<LegalLocale, LegalBlock[]> = {
  "en": [
    {
      "heading": "Who is responsible",
      "paragraphs": [
        "The data controller for Outdex (package / bundle ID com.boaapps.outdex) is Boa Apps Studio. This policy applies to the Android and iPhone apps and to these app pages. For any privacy question or request, write to support@boaappstudio.com."
      ]
    },
    {
      "heading": "What the app does",
      "paragraphs": [
        "Outdex makes you do a small quest before an app you chose opens. You find a real thing, take a photo of it, and it becomes a sticker in your album. There is no account, no sign-in, and no Boa Apps Studio server that receives your data."
      ]
    },
    {
      "heading": "Camera and photos",
      "paragraphs": [
        "The camera is used only while you do a quest. Photos are analysed on your phone to check the quest and to cut out the thing you found. The original photo is deleted right after that, and only the sticker is kept, on your phone. Photos and stickers are never sent to us or to anyone else. A picture leaves the phone only if you share it yourself."
      ]
    },
    {
      "heading": "Usage access and display over other apps (Android)",
      "paragraphs": [
        "To lock an app, Outdex needs to know when that app is on screen. With your permission, it uses Android usage access to check which app is open, and shows the lock screen on top of the apps you chose. While the lock is on, a small service keeps running and shows a notification.",
        "The names of your apps and how you use them stay on your phone. They are not sent to us, to analytics, or to anyone else. You can turn off either permission in Android settings at any time."
      ]
    },
    {
      "heading": "The break on iPhone (Shortcuts)",
      "paragraphs": [
        "On iPhone, Outdex does not see which apps you use. You set up an automation in Apple’s Shortcuts app, and Shortcuts opens Outdex when you open the app you chose. Outdex stores only the app you picked and whether its automation has run, on your phone. Objects in photos are recognized on the phone with Apple’s Vision framework."
      ]
    },
    {
      "heading": "Data stored only on your phone",
      "paragraphs": [
        "Your stickers, chosen apps, lock hours, quest history and settings are stored on your phone. They are excluded from Android cloud backup. “Delete all my data” in Settings or uninstalling the app removes them."
      ]
    },
    {
      "heading": "Machine learning on the phone",
      "paragraphs": [
        "On Android, Outdex uses Google ML Kit to recognise things and cut out stickers. Images are processed on the phone and are not sent to Google. ML Kit may send Google technical data about its own performance and use, such as device and app information, an installation identifier, and error codes. The part that cuts out stickers is provided through Google Play services."
      ]
    },
    {
      "heading": "Usage statistics and crash logs",
      "paragraphs": [
        "Google Firebase Analytics processes which screens and features are used, technical details such as device type and country, and a random ID of the app installation. Photos, stickers and the names of your apps are never included. In the European Economic Area, the United Kingdom, and Switzerland it stays off until you agree. Everywhere, you can turn it off in Settings.",
        "Google Firebase Crashlytics processes the crash log, device state, and a random installation ID if the app crashes, so we can fix the problem. From version 1.0.1, crash reports follow the same choice as usage statistics: in the European Economic Area, the United Kingdom, and Switzerland, Firebase does not start and does not contact Google until you agree. In other countries, Firebase starts with the app unless you have turned this off in Settings. When it starts, it creates the installation ID, loads the settings for crash reports, and may send technical data about the start, such as app version and device type. Version 1.0.0 contacted Google at every start, in every country and before you answered. To change that, please update the app."
      ]
    },
    {
      "heading": "No ads",
      "paragraphs": [
        "Outdex shows no ads and does not use the advertising ID."
      ]
    },
    {
      "heading": "Optional Outdex Plus",
      "paragraphs": [
        "Plus is sold through Google Play or the Apple App Store as a monthly or yearly subscription or a one-time purchase. The store processes the payment, and your card details never reach us. RevenueCat validates purchases with an anonymous app user ID. The app contacts RevenueCat when it starts, to load the offers and check for Plus. RevenueCat does not receive your stickers or the names of your apps."
      ]
    },
    {
      "heading": "Support email",
      "paragraphs": [
        "If you write to us, we process your email address and your message in order to reply. We do not use support mail for advertising."
      ]
    }
  ],
  "tr": [
    {
      "heading": "Sorumlu kim",
      "paragraphs": [
        "Outdex (paket / bundle kimliği com.boaapps.outdex) için veri sorumlusu Boa Apps Studio’dur. Bu politika Android ve iPhone uygulamaları ile bu uygulama sayfaları için geçerlidir. Gizlilikle ilgili her soru veya talep için support@boaappstudio.com adresine yazabilirsiniz."
      ]
    },
    {
      "heading": "Uygulama ne yapar",
      "paragraphs": [
        "Outdex, seçtiğiniz bir uygulama açılmadan önce sizden küçük bir görev yapmanızı ister. Gerçek bir şey bulur, fotoğrafını çekersiniz ve o şey albümünüzde bir çıkartmaya dönüşür. Hesap, giriş ve verilerinizi alan bir Boa Apps Studio sunucusu yoktur."
      ]
    },
    {
      "heading": "Kamera ve fotoğraflar",
      "paragraphs": [
        "Kamera yalnızca görev yaparken kullanılır. Fotoğraflar, görevi kontrol etmek ve bulduğunuz şeyi kesip çıkarmak için telefonunuzda incelenir. Özgün fotoğraf hemen ardından silinir; yalnızca çıkartma, telefonunuzda saklanır. Fotoğraflar ve çıkartmalar bize veya başka birine gönderilmez. Bir görsel, ancak siz paylaşırsanız telefondan çıkar."
      ]
    },
    {
      "heading": "Kullanım erişimi ve diğer uygulamaların üzerinde gösterme (Android)",
      "paragraphs": [
        "Outdex’in bir uygulamayı kilitleyebilmesi için o uygulamanın ekranda olduğunu bilmesi gerekir. İzninizle, hangi uygulamanın açık olduğunu Android kullanım erişimiyle kontrol eder ve kilit ekranını seçtiğiniz uygulamaların üzerinde gösterir. Kilit açıkken küçük bir hizmet çalışmaya devam eder ve bir bildirim gösterir.",
        "Uygulamalarınızın adları ve onları nasıl kullandığınız telefonunuzda kalır. Bize, analitiğe veya başka birine gönderilmez. İki izni de Android ayarlarından istediğiniz zaman kapatabilirsiniz."
      ]
    },
    {
      "heading": "iPhone’da mola (Kestirmeler)",
      "paragraphs": [
        "iPhone’da Outdex hangi uygulamaları kullandığınızı görmez. Apple’ın Kestirmeler uygulamasında bir otomasyon kurarsınız ve seçtiğiniz uygulamayı açtığınızda Kestirmeler Outdex’i açar. Outdex yalnızca seçtiğiniz uygulamayı ve otomasyonunun çalışıp çalışmadığını telefonunuzda saklar. Fotoğraflardaki nesneler telefonda Apple’ın Vision altyapısıyla tanınır."
      ]
    },
    {
      "heading": "Yalnızca telefonunuzda saklanan veriler",
      "paragraphs": [
        "Çıkartmalarınız, seçtiğiniz uygulamalar, kilit saatleri, görev geçmişi ve ayarlar telefonunuzda saklanır. Android bulut yedeğine dahil edilmez. Ayarlar’daki “Tüm verilerimi sil” seçeneği veya uygulamayı kaldırmak bu verileri siler."
      ]
    },
    {
      "heading": "Telefonda makine öğrenimi",
      "paragraphs": [
        "Android’de Outdex, nesneleri tanımak ve çıkartmaları kesmek için Google ML Kit kullanır. Görseller telefonda işlenir ve Google’a gönderilmez. ML Kit; cihaz ve uygulama bilgisi, kurulum kimliği ve hata kodları gibi kendi performansına ve kullanımına ait teknik verileri Google’a gönderebilir. Çıkartmaları kesen bölüm Google Play hizmetleri üzerinden sağlanır."
      ]
    },
    {
      "heading": "Kullanım istatistikleri ve çökme kayıtları",
      "paragraphs": [
        "Google Firebase Analytics; hangi ekranların ve özelliklerin kullanıldığını, cihaz türü ve ülke gibi teknik bilgileri ve uygulama kurulumuna ait rastgele bir kimliği işler. Fotoğraflar, çıkartmalar ve uygulamalarınızın adları hiçbir zaman dahil edilmez. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’de siz kabul edene kadar kapalı kalır. Her yerde Ayarlar’dan kapatabilirsiniz.",
        "Uygulama çökerse Google Firebase Crashlytics, sorunu düzeltebilmemiz için çökme kaydını, cihaz durumunu ve rastgele bir kurulum kimliğini işler. 1.0.1 sürümünden itibaren çökme kayıtları kullanım istatistikleriyle aynı tercihe bağlıdır: Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’de siz kabul edene kadar Firebase başlamaz ve Google’a bağlanmaz. Diğer ülkelerde, Ayarlar’dan kapatmadıysanız Firebase uygulamayla birlikte başlar. Başladığında kurulum kimliğini oluşturur, çökme kaydı ayarlarını alır ve uygulama sürümü ile cihaz türü gibi açılışa ait teknik verileri gönderebilir. 1.0.0 sürümü ise her açılışta, bütün ülkelerde ve siz soruyu yanıtlamadan önce Google’a bağlanıyordu. Bunu değiştirmek için lütfen uygulamayı güncelleyin."
      ]
    },
    {
      "heading": "Reklam yok",
      "paragraphs": [
        "Outdex reklam göstermez ve reklam kimliğini kullanmaz."
      ]
    },
    {
      "heading": "İsteğe bağlı Outdex Plus",
      "paragraphs": [
        "Plus; Google Play veya Apple App Store üzerinden aylık ya da yıllık abonelik veya tek seferlik satın alma olarak satılır. Ödemeyi mağaza işler; kart bilgileriniz bize ulaşmaz. RevenueCat satın almaları anonim bir uygulama kullanıcı kimliğiyle doğrular. Uygulama, teklifleri yüklemek ve Plus’ı kontrol etmek için açılışta RevenueCat’e bağlanır. RevenueCat çıkartmalarınızı veya uygulamalarınızın adlarını almaz."
      ]
    },
    {
      "heading": "Destek e-postası",
      "paragraphs": [
        "Bize yazarsanız yanıt verebilmek için e-posta adresinizi ve mesajınızı işleriz. Destek e-postalarını reklam için kullanmayız."
      ]
    }
  ]
};

export const outdexTermsSections: Record<LegalLocale, LegalBlock[]> = {
  "en": [
    {
      "heading": "What the lock can and cannot do",
      "paragraphs": [
        "Outdex is a tool that helps you pause before you open an app. It is not parental control or a security product, and it cannot guarantee that an app stays closed. Your phone’s settings, battery saving, or a missing permission can stop the lock. The emergency pass is always free.",
        "On iPhone, Outdex is a pause, not a lock. It opens through an automation that you set up in Apple’s Shortcuts app and that you can turn off at any time."
      ]
    },
    {
      "heading": "Do quests safely",
      "paragraphs": [
        "Look around you while you search. Do not do quests while driving or cycling, do not enter private property, and do not photograph people without their permission."
      ]
    },
    {
      "heading": "Free version and Outdex Plus",
      "paragraphs": [
        "The free version locks one app and has no ads. Outdex Plus adds unlimited apps, special sets, album colors, and schedules. It is available as a monthly or yearly auto-renewing subscription or as a one-time purchase. The price, and any free trial, is shown before you confirm.",
        "Subscriptions renew automatically until you cancel. Cancel in your store account settings at least 24 hours before the period or trial ends to avoid the next charge. The one-time purchase does not renew.",
        "Purchases belong to your store account and can be brought back with “Restore purchases”. Google Play or Apple handles payments, cancellations, and refunds under its own terms. Nothing here limits your mandatory consumer rights."
      ]
    },
    {
      "heading": "Stickers and rarity",
      "paragraphs": [
        "How rare a sticker is, is decided by chance: 75% common, 20% rare, 5% legendary. Rarity is only for fun. It cannot be bought and has no money value."
      ]
    },
    {
      "heading": "Apple EULA",
      "paragraphs": [
        "On iPhone, the Apple Licensed Application End User License Agreement (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) also applies."
      ]
    }
  ],
  "tr": [
    {
      "heading": "Kilit neyi yapabilir, neyi yapamaz",
      "paragraphs": [
        "Outdex, bir uygulamayı açmadan önce durmanıza yardım eden bir araçtır. Ebeveyn denetimi veya güvenlik ürünü değildir ve bir uygulamanın kapalı kalacağını garanti edemez. Telefonunuzun ayarları, pil tasarrufu veya eksik bir izin kilidi durdurabilir. Acil geçiş her zaman ücretsizdir.",
        "iPhone’da Outdex bir kilit değil, moladır. Apple’ın Kestirmeler uygulamasında kurduğunuz ve istediğiniz zaman kapatabildiğiniz bir otomasyonla açılır."
      ]
    },
    {
      "heading": "Görevleri güvenle yapın",
      "paragraphs": [
        "Ararken çevrenize dikkat edin. Araç veya bisiklet kullanırken görev yapmayın, özel mülke girmeyin ve insanları izinleri olmadan fotoğraflamayın."
      ]
    },
    {
      "heading": "Ücretsiz sürüm ve Outdex Plus",
      "paragraphs": [
        "Ücretsiz sürüm bir uygulamayı kilitler ve reklam içermez. Outdex Plus; sınırsız uygulama, özel setler, albüm renkleri ve zaman planı ekler. Aylık veya yıllık otomatik yenilenen abonelik ya da tek seferlik satın alma olarak sunulur. Fiyat ve varsa ücretsiz deneme, onaylamadan önce gösterilir.",
        "Abonelikler siz iptal edene kadar otomatik yenilenir. Bir sonraki ödemeyi önlemek için dönem veya deneme bitmeden en az 24 saat önce mağaza hesabınızın ayarlarından iptal edin. Tek seferlik satın alma yenilenmez.",
        "Satın almalar mağaza hesabınıza aittir ve “Satın almaları geri yükle” ile geri getirilebilir. Ödeme, iptal ve iadeleri Google Play veya Apple kendi koşullarına göre yürütür. Buradaki hiçbir hüküm zorunlu tüketici haklarınızı sınırlamaz."
      ]
    },
    {
      "heading": "Çıkartmalar ve nadirlik",
      "paragraphs": [
        "Bir çıkartmanın ne kadar nadir olduğu şansa bağlıdır: %75 yaygın, %20 nadir, %5 efsanevi. Nadirlik yalnızca eğlence içindir. Satın alınamaz ve para değeri yoktur."
      ]
    },
    {
      "heading": "Apple EULA",
      "paragraphs": [
        "iPhone’da Apple Lisanslı Uygulama Son Kullanıcı Lisans Sözleşmesi (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) de geçerlidir."
      ]
    }
  ]
};

export const outdexTermsPrivacyNote: Record<LegalLocale, string> = {
  "en": "Outdex keeps your photos, stickers, and the names of your apps on your phone. There is no account and there are no ads. Optional Plus purchases are billed by Google Play or Apple and validated with RevenueCat. The data deletion page explains how to delete your data.",
  "tr": "Outdex fotoğraflarınızı, çıkartmalarınızı ve uygulamalarınızın adlarını telefonunuzda tutar. Hesap ve reklam yoktur. İsteğe bağlı Plus satın almaları Google Play veya Apple tarafından faturalandırılır ve RevenueCat ile doğrulanır. Veri silme sayfası verilerinizi nasıl sileceğinizi anlatır."
};

export const outdexDeleteDataDocs: Record<LegalLocale, LegalDoc> = {
  "en": {
    "title": "Delete your data: Outdex",
    "summary": "Outdex has no account and no cloud database. Your stickers and settings are only on your phone. This page explains how to delete them, and how to ask us to delete records held by our service providers.",
    "updatedLabel": "Last updated: December 28, 2026",
    "sections": [
      {
        "heading": "1. There is no account to delete",
        "paragraphs": [
          "You never sign up for Outdex, and Boa Apps Studio has no server that stores your stickers, photos, or apps. There is no online account to close."
        ]
      },
      {
        "heading": "2. Delete the data on your phone",
        "paragraphs": [
          "You can do this in either of these ways:"
        ],
        "bullets": [
          "Open Outdex, go to Settings, and choose “Delete all my data”. This removes every sticker, your chosen apps, and your history.",
          "Uninstall the app. Your phone then deletes its data."
        ]
      },
      {
        "heading": "3. Usage statistics and crash logs",
        "paragraphs": [
          "Turn off “Share anonymous usage data” in Settings to stop usage statistics and, from version 1.0.1, crash reports. These records are linked only to a random installation ID, not to your name. Uninstalling the app removes that ID from your phone. To ask about deleting existing records, use the email address below."
        ]
      },
      {
        "heading": "4. Purchase records",
        "bullets": [
          "Google Play or Apple manages your purchase history and refunds. Deleting app data does not cancel a subscription. Cancel it in your store account settings.",
          "If you bought Plus, RevenueCat keeps a purchase record linked to an anonymous ID. To delete it, email support@boaappstudio.com with the order number from your store receipt if you can."
        ]
      },
      {
        "heading": "5. How to contact us",
        "paragraphs": [
          "Email support@boaappstudio.com with the subject “Outdex data deletion”. Tell us whether you use Android or iPhone and what you want deleted. We aim to reply within 30 days."
        ]
      }
    ]
  },
  "tr": {
    "title": "Verilerinizi silin: Outdex",
    "summary": "Outdex’te hesap ve bulut veritabanı yoktur. Çıkartmalarınız ve ayarlarınız yalnızca telefonunuzdadır. Bu sayfa onları nasıl sileceğinizi ve hizmet sağlayıcılarımızdaki kayıtların silinmesini nasıl isteyeceğinizi anlatır.",
    "updatedLabel": "Son güncelleme: 28 Aralık 2026",
    "sections": [
      {
        "heading": "1. Silinecek bir hesap yok",
        "paragraphs": [
          "Outdex’e kayıt olmazsınız ve Boa Apps Studio’nun çıkartmalarınızı, fotoğraflarınızı veya uygulamalarınızı saklayan bir sunucusu yoktur. Kapatılacak çevrimiçi bir hesap bulunmaz."
        ]
      },
      {
        "heading": "2. Telefonunuzdaki verileri silin",
        "paragraphs": [
          "Bunu iki yoldan biriyle yapabilirsiniz:"
        ],
        "bullets": [
          "Outdex’i açın, Ayarlar’a gidin ve “Tüm verilerimi sil” seçeneğine dokunun. Bütün çıkartmalar, seçtiğiniz uygulamalar ve geçmişiniz silinir.",
          "Uygulamayı kaldırın. Telefonunuz uygulamanın verilerini siler."
        ]
      },
      {
        "heading": "3. Kullanım istatistikleri ve çökme kayıtları",
        "paragraphs": [
          "Kullanım istatistiklerini ve 1.0.1 sürümünden itibaren çökme kayıtlarını durdurmak için Ayarlar’da “Anonim kullanım verisi paylaş” seçeneğini kapatın. Bu kayıtlar adınıza değil, yalnızca rastgele bir kurulum kimliğine bağlıdır. Uygulamayı kaldırmak bu kimliği telefonunuzdan siler. Var olan kayıtların silinmesini sormak için aşağıdaki e-posta adresini kullanın."
        ]
      },
      {
        "heading": "4. Satın alma kayıtları",
        "bullets": [
          "Satın alma geçmişinizi ve iadeleri Google Play veya Apple yönetir. Uygulama verilerini silmek aboneliği iptal etmez. Aboneliği mağaza hesabınızın ayarlarından iptal edin.",
          "Plus satın aldıysanız RevenueCat, anonim bir kimliğe bağlı bir satın alma kaydı tutar. Silinmesi için, mümkünse mağaza makbuzunuzdaki sipariş numarasıyla support@boaappstudio.com adresine yazın."
        ]
      },
      {
        "heading": "5. Bize nasıl ulaşırsınız",
        "paragraphs": [
          "Konu satırına “Outdex veri silme” yazarak support@boaappstudio.com adresine e-posta gönderin. Android mi iPhone mu kullandığınızı ve neyin silinmesini istediğinizi belirtin. 30 gün içinde yanıt vermeyi amaçlarız."
        ]
      }
    ]
  }
};

export const outdexTr: Partial<AppData> = {
  "tagline": "Kaydırmayı bırak. Dışarıda ne var, git bak.",
  "description": "Outdex, zamanını yutan uygulamayı kilitler. Açmak için çevrende küçük bir şey bulup fotoğrafını çekersin. Bulduğun şey kesilir ve albümünde bir çıkartmaya dönüşür.",
  "screenshotAlts": [
    "Kilit ekranı: uygulama bir çıkartma uzakta.",
    "Görev: bir çiçek bul.",
    "Nadir bir çiçek çıkartması bulundu.",
    "Çıkartma albümünün doğa sayfası.",
    "Bugün bulunan çıkartmaların olduğu ekran."
  ],
  "monetization": "Ücretsiz • isteğe bağlı Plus",
  "monetizationNote": "Uygulama ücretsizdir, bir uygulamayı kilitler ve reklam içermez. İsteğe bağlı Outdex Plus; sınırsız uygulama, özel setler, albüm renkleri ve zaman planı ekler.",
  "features": [
    "Seçtiğin uygulamayı küçük bir görev bitene kadar kilitler",
    "Bulduğun her şey kesilip çıkartma olur",
    "Renkler, doğa, ev ve sokak setleri",
    "Evde de dışarıda da yapılabilen görevler",
    "Her zaman ücretsiz acil geçiş",
    "Kaç kez vazgeçtiğini gösteren haftalık özet",
    "İnternetsiz çalışır; fotoğrafların telefonundan çıkmaz",
    "Hesap ve reklam yok"
  ],
  "lastUpdated": "28 Aralık 2026",
  "collectionLimits": "Fotoğraflar, çıkartmalar, uygulamalarınızın adları ve ayarlar telefonunuzda kalır ve Boa Apps Studio’ya gönderilmez. Hesap ve sunucu yoktur. Uygulama konum, rehber, mikrofon veya fotoğraf arşivi erişimi istemez.",
  "dataUsageNote": "Fotoğrafların ve çıkartmaların telefonunda kalır; hesap yoktur. Kullanım istatistikleri ve çökme kayıtları için Google Firebase, nesneleri telefonda tanımak için Google ML Kit, Plus doğrulaması için RevenueCat kullanılır.",
  "advertisingIntro": "Outdex’te reklam yoktur. Uygulamayı geliştirmek ve nesneleri telefonda tanımak için aşağıdaki Google hizmetlerini kullanırız. Fotoğraflar ve uygulamalarınızın adları bu hizmetlere gönderilmez.",
  "advertisingServices": [],
  "analyticsServices": [
    {
      "name": "Google Firebase Analytics",
      "description": "Hangi ekranların ve özelliklerin kullanıldığını, cihaz türü ve ülke gibi teknik bilgileri ve rastgele bir kurulum kimliğini işler. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’de siz kabul etmeden çalışmaz."
    },
    {
      "name": "Google Firebase Crashlytics",
      "description": "Uygulama çökerse çökme kaydını, cihaz durumunu ve bir kurulum kimliğini işler. 1.0.1 sürümünden itibaren Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’de siz kabul etmeden çalışmaz."
    },
    {
      "name": "Google ML Kit (Android)",
      "description": "Nesneleri telefonda tanır. Görseller Google’a gönderilmez; ancak ML Kit kendi performansına ve kullanımına ait teknik veriler gönderebilir."
    }
  ],
  "childrenPrivacyNote": "Outdex 13 yaşından küçük çocuklara yönelik değildir ve onlardan bilerek kişisel veri toplamayız. Bir çocuğun bize kişisel veri verdiğini düşünüyorsanız yazın, silinmesine yardımcı olalım. Kişisel verileri satmayız.",
  "privacyHighlights": [
    {
      "icon": "Smartphone",
      "title": "Fotoğraflar telefonda kalır",
      "description": "Fotoğraflar telefonda incelenip kesilir. Yalnızca çıkartma saklanır.",
      "color": "emerald"
    },
    {
      "icon": "Shield",
      "title": "Hesap gerekmez",
      "description": "Kayıt olman gereken bir yer yok.",
      "color": "blue"
    },
    {
      "icon": "Lock",
      "title": "Uygulamaların gizli kalır",
      "description": "Hangi uygulamaları kullandığın ve kilitlediğin hiçbir yere gönderilmez.",
      "color": "purple"
    }
  ],
  "dataCollection": [
    {
      "icon": "Smartphone",
      "title": "Telefonunuzdaki veriler",
      "description": "Çıkartmalar, seçtiğiniz uygulamalar, kilit saatleri, geçmiş ve ayarlar yalnızca telefonunuzda saklanır."
    },
    {
      "icon": "BarChart",
      "title": "Kullanım istatistikleri",
      "description": "Google Firebase Analytics ekran ve özellik kullanımını ve bir kurulum kimliğini işler. Ayarlar’dan kapatabilirsiniz."
    },
    {
      "icon": "Bug",
      "title": "Çökme kayıtları ve tanılama",
      "description": "Google Firebase Crashlytics çökme kayıtlarını işler. Google ML Kit teknik performans verilerini işleyebilir."
    },
    {
      "icon": "Database",
      "title": "Satın almalar",
      "description": "Plus, Google Play veya Apple tarafından işlenir ve RevenueCat ile anonim bir kimlik üzerinden doğrulanır. Kart bilgileriniz bize ulaşmaz."
    }
  ],
  "ogImageAlt": "Renkli çıkartmalar ve Outdex tanıtım görseli.",
  "faqs": [
    {
      "question": "Uygulamaya hemen ihtiyacım olursa?",
      "answer": "Acil geçişi kullan. Uygulamayı üç dakikalığına açar ve her zaman ücretsizdir."
    },
    {
      "question": "Dışarı çıkmak zorunda mıyım?",
      "answer": "Hayır. Birçok görev evde yapılabilir, beğenmediğin görevi de değiştirebilirsin."
    },
    {
      "question": "Fotoğraflarım nereye gidiyor?",
      "answer": "Hiçbir yere. Telefonunda incelenir ve orada yalnızca çıkartma kalır."
    },
    {
      "question": "iPhone’da nasıl çalışır?",
      "answer": "iPhone’da Outdex kilitlemez, mola verdirir. Kestirmeler uygulamasında bir kez otomasyon kurarsın; seçtiğin uygulamayı açtığında önce Outdex gelir."
    },
    {
      "question": "Ücretsiz mi?",
      "answer": "Evet. Bir uygulamayı kilitlemek her zaman ücretsiz ve reklamsızdır. İsteğe bağlı Plus daha fazlasını açar."
    }
  ],
  "screenshots": [
    "/screenshots/outdex/tr/1.webp",
    "/screenshots/outdex/tr/2.webp",
    "/screenshots/outdex/tr/3.webp",
    "/screenshots/outdex/tr/4.webp",
    "/screenshots/outdex/tr/5.webp"
  ]
};
