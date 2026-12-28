import type { AppData } from "./apps";
import type { LegalBlock, LegalDoc, LegalLocale } from "./rollbye-legal";

export const DOZELUMP_APP_ID = "lumpalarm";
export const DOZELUMP_UPDATED = "2026-12-27";

export const dozelumpLegalPaths = {
  app: "/apps/lumpalarm",
  privacy: "/apps/lumpalarm/privacy",
  terms: "/apps/lumpalarm/terms",
  deleteData: "/apps/lumpalarm/delete-data",
} as const;

export const dozelumpLastUpdated: Record<LegalLocale, string> = {
  en: "December 27, 2026",
  tr: "27 Aralık 2026",
};

export const dozelumpUi = {
  en: { backToApp: "Back to Dozelump", privacy: "Privacy Policy", terms: "Terms of Use", deleteData: "Delete your data" },
  tr: { backToApp: "Dozelump sayfasına dön", privacy: "Gizlilik Politikası", terms: "Kullanım Koşulları", deleteData: "Verilerinizi silin" },
} as const;

export function dozelumpLegalLinks(locale: LegalLocale) {
  const labels = dozelumpUi[locale];
  return [
    { href: dozelumpLegalPaths.privacy, label: labels.privacy },
    { href: dozelumpLegalPaths.terms, label: labels.terms },
    { href: dozelumpLegalPaths.deleteData, label: labels.deleteData },
  ];
}

export const dozelumpPrivacySections: Record<LegalLocale, LegalBlock[]> = {
  "en": [
    {
      "heading": "Who is responsible",
      "paragraphs": [
        "The data controller for Dozelump (package / bundle ID com.boaapps.lumpalarm) is Boa Apps Studio. This policy applies to the Android and iPhone apps and to these app pages. For any privacy question or request, write to support@boaappstudio.com."
      ]
    },
    {
      "heading": "What the app does",
      "paragraphs": [
        "Dozelump is an alarm clock. In the morning you wake a sleepy creature, and it tells you a dream that you keep as a card. There is no account, no sign-in, and no Boa Apps Studio server that receives your data."
      ]
    },
    {
      "heading": "Microphone, camera, and motion",
      "paragraphs": [
        "Some ways of waking the creature use a sensor: the microphone hears how loud it is, the camera sees how bright it is, and the motion sensors notice shaking and steps. They run only while you are waking the creature, and only on your phone. No sound, picture, or video is recorded, saved, or sent. You can refuse each permission. The alarm still rings, and you can wake the creature by touch."
      ]
    },
    {
      "heading": "Alarms and notifications",
      "paragraphs": [
        "The alarm permission lets Dozelump ring on time. Notifications show a ringing alarm and quiet reminders: that part of a dream is waiting, that no alarm is set for tomorrow, that a free trial is about to end, and, if you turn it on, bedtime. You can turn the evening reminders off in Settings. All of them are created on your phone and are not sent through a server."
      ]
    },
    {
      "heading": "Data stored only on your phone",
      "paragraphs": [
        "Your alarms, wake-up times, dreams, and settings are stored on your phone. On Android they are excluded from cloud backup. On iPhone they may be part of your own iCloud or computer backup, which we cannot see. “Delete all my data” in Settings or uninstalling the app removes them from the phone. A dream picture or the summary of your week, which contains no times, leaves the app only if you share or save it yourself."
      ]
    },
    {
      "heading": "Usage statistics and crash reports, only if you agree",
      "paragraphs": [
        "Dozelump asks whether you want to share anonymous usage data and crash reports. Both are off until you say yes, in every country, and you can turn them off again in Settings with “Share anonymous usage data”.",
        "If you agree, Google Firebase Analytics processes which features are used, technical details such as device type and country, and a random ID of the app installation. Google Firebase Crashlytics processes crash logs, device state, and an installation ID so that we can fix problems. Your alarm times, sound, and camera are never included."
      ]
    },
    {
      "heading": "No ads",
      "paragraphs": [
        "Dozelump shows no ads and does not use the advertising ID."
      ]
    },
    {
      "heading": "Optional Dozelump Plus",
      "paragraphs": [
        "Plus is sold through Google Play or the Apple App Store as a monthly or yearly subscription or a one-time purchase. The store processes the payment, and your card details never reach us. RevenueCat checks what you bought with a random app user ID. To do this, the app contacts RevenueCat when it starts, even if you have not bought anything, and RevenueCat processes that ID together with technical details such as app version, platform, and country. It does not receive your alarms, wake-up times, or dreams. On Android, Google Play’s own payment library also sends technical records about how the payment connection works to Google. Neither depends on your answer about usage data."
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
        "Dozelump (paket / bundle kimliği com.boaapps.lumpalarm) için veri sorumlusu Boa Apps Studio’dur. Bu politika Android ve iPhone uygulamaları ile bu uygulama sayfaları için geçerlidir. Gizlilikle ilgili her soru veya talep için support@boaappstudio.com adresine yazabilirsiniz."
      ]
    },
    {
      "heading": "Uygulama ne yapar",
      "paragraphs": [
        "Dozelump bir çalar saattir. Sabahları uykucu bir yaratığı uyandırırsınız, o da size bir rüya anlatır ve rüya kart olarak sizde kalır. Hesap, giriş ve verilerinizi alan bir Boa Apps Studio sunucusu yoktur."
      ]
    },
    {
      "heading": "Mikrofon, kamera ve hareket",
      "paragraphs": [
        "Yaratığı uyandırmanın bazı yolları bir sensör kullanır: mikrofon ortamın ne kadar gürültülü olduğunu duyar, kamera ne kadar aydınlık olduğunu görür, hareket sensörleri sallamayı ve adımları fark eder. Yalnızca siz yaratığı uyandırırken ve yalnızca telefonunuzda çalışırlar. Hiçbir ses, fotoğraf veya video kaydedilmez, saklanmaz ya da gönderilmez. Her izni reddedebilirsiniz. Alarm yine çalar ve yaratığı dokunarak uyandırabilirsiniz."
      ]
    },
    {
      "heading": "Alarmlar ve bildirimler",
      "paragraphs": [
        "Alarm izni, Dozelump’ın zamanında çalmasını sağlar. Bildirimler çalan alarmı ve sessiz hatırlatmaları gösterir: yarım kalan bir rüya olduğu, yarın için alarm kurulu olmadığı, ücretsiz denemenin bitmek üzere olduğu ve açarsanız yatma vakti. Akşam hatırlatmalarını Ayarlar’dan kapatabilirsiniz. Hepsi telefonunuzda oluşturulur, bir sunucudan gönderilmez."
      ]
    },
    {
      "heading": "Yalnızca telefonunuzda saklanan veriler",
      "paragraphs": [
        "Alarmlarınız, kalkış saatleriniz, rüyalarınız ve ayarlarınız telefonunuzda saklanır. Android’de bulut yedeğine dahil edilmez. iPhone’da, bizim göremediğimiz kendi iCloud veya bilgisayar yedeğinizin parçası olabilir. Ayarlar’daki “Tüm verilerimi sil” seçeneği veya uygulamayı kaldırmak bu verileri telefondan siler. Bir rüya resmi veya içinde saat bulunmayan hafta özetiniz, ancak siz paylaşır veya kaydederseniz uygulamadan çıkar."
      ]
    },
    {
      "heading": "Kullanım istatistikleri ve çökme raporları, yalnızca kabul ederseniz",
      "paragraphs": [
        "Dozelump, anonim kullanım verilerini ve çökme raporlarını paylaşmak isteyip istemediğinizi sorar. İkisi de her ülkede, siz evet diyene kadar kapalıdır ve Ayarlar’daki “Anonim kullanım verisi paylaş” seçeneğinden yeniden kapatılabilir.",
        "Kabul ederseniz Google Firebase Analytics; hangi özelliklerin kullanıldığını, cihaz türü ve ülke gibi teknik bilgileri ve uygulama kurulumuna ait rastgele bir kimliği işler. Google Firebase Crashlytics, sorunları düzeltebilmemiz için çökme kayıtlarını, cihaz durumunu ve bir kurulum kimliğini işler. Alarm saatleriniz, sesiniz ve kameranız hiçbir zaman dahil edilmez."
      ]
    },
    {
      "heading": "Reklam yok",
      "paragraphs": [
        "Dozelump reklam göstermez ve reklam kimliğini kullanmaz."
      ]
    },
    {
      "heading": "İsteğe bağlı Dozelump Plus",
      "paragraphs": [
        "Plus; Google Play veya Apple App Store üzerinden aylık ya da yıllık abonelik veya tek seferlik satın alma olarak satılır. Ödemeyi mağaza işler; kart bilgileriniz bize ulaşmaz. RevenueCat, ne satın aldığınızı rastgele bir uygulama kullanıcı kimliğiyle kontrol eder. Bunun için uygulama, hiçbir şey satın almamış olsanız bile açılırken RevenueCat’e bağlanır; RevenueCat bu kimliği uygulama sürümü, platform ve ülke gibi teknik bilgilerle birlikte işler. Alarmlarınızı, kalkış saatlerinizi veya rüyalarınızı almaz. Android’de Google Play’in kendi ödeme kütüphanesi de ödeme bağlantısının nasıl çalıştığına dair teknik kayıtları Google’a gönderir. İkisi de kullanım verisi sorusuna verdiğiniz yanıta bağlı değildir."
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

export const dozelumpTermsSections: Record<LegalLocale, LegalBlock[]> = {
  "en": [
    {
      "heading": "What the alarm can and cannot do",
      "paragraphs": [
        "Dozelump rings at the time you set, but no app can guarantee it. A phone that is switched off, has an empty battery, a missing permission, a silenced alarm volume, or a battery saver that stops apps can prevent an alarm. Use “Test the alarm now” in Settings, and keep a second alarm for anything you must not miss.",
        "You can always turn a ringing alarm off, free of charge, without waking the creature."
      ]
    },
    {
      "heading": "Not a medical product",
      "paragraphs": [
        "Dozelump is for fun and does not diagnose or treat sleep problems. If sleep troubles you, talk to a doctor."
      ]
    },
    {
      "heading": "Wake up safely",
      "paragraphs": [
        "Look where you are going when you take steps or shake the phone, and hold it firmly. Do not use the app while driving."
      ]
    },
    {
      "heading": "Free version and Dozelump Plus",
      "paragraphs": [
        "The free version has unlimited alarms, all dreams, and no ads. Dozelump Plus adds four creatures, four room themes, and the choice of how to wake them. It is available as a monthly or yearly auto-renewing subscription or as a one-time purchase. The price, and any free trial, is shown before you confirm.",
        "Subscriptions renew automatically until you cancel. Cancel in your store account settings at least 24 hours before the period or trial ends to avoid the next charge. The one-time purchase does not renew.",
        "Purchases belong to your store account and can be brought back with “Restore purchase”. Google Play or Apple handles payments, cancellations, and refunds under its own terms. Nothing here limits your mandatory consumer rights."
      ]
    },
    {
      "heading": "Dreams and rarity",
      "paragraphs": [
        "How rare a dream is, is decided by chance: 75% common, 20% rare, 5% legendary. Dreams are earned by getting up. They cannot be bought and have no money value."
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
      "heading": "Alarm neyi yapabilir, neyi yapamaz",
      "paragraphs": [
        "Dozelump kurduğunuz saatte çalar, ancak hiçbir uygulama bunu garanti edemez. Kapalı bir telefon, biten pil, eksik bir izin, kısılmış alarm sesi veya uygulamaları durduran pil tasarrufu alarmı engelleyebilir. Ayarlar’daki “Alarmı şimdi dene” seçeneğini kullanın ve kaçırmamanız gereken işler için ikinci bir alarm kurun.",
        "Çalan alarmı, yaratığı uyandırmadan, her zaman ücretsiz olarak kapatabilirsiniz."
      ]
    },
    {
      "heading": "Tıbbi bir ürün değildir",
      "paragraphs": [
        "Dozelump eğlence içindir; uyku sorunlarını teşhis veya tedavi etmez. Uykunuz sizi endişelendiriyorsa bir doktora danışın."
      ]
    },
    {
      "heading": "Güvenle uyanın",
      "paragraphs": [
        "Adım atarken veya telefonu sallarken çevrenize dikkat edin ve telefonu sıkı tutun. Uygulamayı araç kullanırken kullanmayın."
      ]
    },
    {
      "heading": "Ücretsiz sürüm ve Dozelump Plus",
      "paragraphs": [
        "Ücretsiz sürümde sınırsız alarm ve bütün rüyalar vardır, reklam yoktur. Dozelump Plus; dört yaratık, dört oda teması ve uyandırma yolunu seçme olanağı ekler. Aylık veya yıllık otomatik yenilenen abonelik ya da tek seferlik satın alma olarak sunulur. Fiyat ve varsa ücretsiz deneme, onaylamadan önce gösterilir.",
        "Abonelikler siz iptal edene kadar otomatik yenilenir. Bir sonraki ödemeyi önlemek için dönem veya deneme bitmeden en az 24 saat önce mağaza hesabınızın ayarlarından iptal edin. Tek seferlik satın alma yenilenmez.",
        "Satın almalar mağaza hesabınıza aittir ve “Satın alımı geri yükle” ile geri getirilebilir. Ödeme, iptal ve iadeleri Google Play veya Apple kendi koşullarına göre yürütür. Buradaki hiçbir hüküm zorunlu tüketici haklarınızı sınırlamaz."
      ]
    },
    {
      "heading": "Rüyalar ve nadirlik",
      "paragraphs": [
        "Bir rüyanın ne kadar nadir olduğu şansa bağlıdır: %75 yaygın, %20 nadir, %5 efsane. Rüyalar yalnızca kalkarak kazanılır. Satın alınamaz ve para değeri yoktur."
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

export const dozelumpTermsPrivacyNote: Record<LegalLocale, string> = {
  "en": "Dozelump keeps your alarms, wake-up times, and dreams on your phone. There is no account and there are no ads. Usage statistics and crash reports are off until you agree. Optional Plus purchases are billed by Google Play or Apple and validated with RevenueCat. The data deletion page explains how to delete your data.",
  "tr": "Dozelump alarmlarınızı, kalkış saatlerinizi ve rüyalarınızı telefonunuzda tutar. Hesap ve reklam yoktur. Kullanım istatistikleri ve çökme raporları siz kabul edene kadar kapalıdır. İsteğe bağlı Plus satın almaları Google Play veya Apple tarafından faturalandırılır ve RevenueCat ile doğrulanır. Veri silme sayfası verilerinizi nasıl sileceğinizi anlatır."
};

export const dozelumpDeleteDataDocs: Record<LegalLocale, LegalDoc> = {
  "en": {
    "title": "Delete your data: Dozelump",
    "summary": "Dozelump has no account and no cloud database. Your alarms and dreams are only on your phone. This page explains how to delete them, and how to ask us to delete records held by our service providers.",
    "updatedLabel": "Last updated: December 27, 2026",
    "sections": [
      {
        "heading": "1. There is no account to delete",
        "paragraphs": [
          "You never sign up for Dozelump, and Boa Apps Studio has no server that stores your alarms, wake-up times, or dreams. There is no online account to close."
        ]
      },
      {
        "heading": "2. Delete the data on your phone",
        "paragraphs": [
          "You can do this in either of these ways:"
        ],
        "bullets": [
          "Open Dozelump, go to Settings, and choose “Delete all my data”. This removes your alarms, dreams, and history.",
          "Uninstall the app. Your phone then deletes its data."
        ]
      },
      {
        "heading": "3. Usage statistics and crash reports",
        "paragraphs": [
          "These exist only if you agreed to share them. Turn off “Share anonymous usage data” in Settings to stop them. The records are linked only to a random installation ID, not to your name. Uninstalling the app removes that ID from your phone. To ask about deleting existing records, use the email address below."
        ]
      },
      {
        "heading": "4. Purchase records",
        "bullets": [
          "Google Play or Apple manages your purchase history and refunds. Deleting app data does not cancel a subscription. Cancel it in your store account settings.",
          "RevenueCat keeps a record linked to a random ID, including any Plus purchase. To delete it, email support@boaappstudio.com with the order number from your store receipt if you have one."
        ]
      },
      {
        "heading": "5. How to contact us",
        "paragraphs": [
          "Email support@boaappstudio.com with the subject “Dozelump data deletion”. Tell us whether you use Android or iPhone and what you want deleted. We aim to reply within 30 days."
        ]
      }
    ]
  },
  "tr": {
    "title": "Verilerinizi silin: Dozelump",
    "summary": "Dozelump’ta hesap ve bulut veritabanı yoktur. Alarmlarınız ve rüyalarınız yalnızca telefonunuzdadır. Bu sayfa onları nasıl sileceğinizi ve hizmet sağlayıcılarımızdaki kayıtların silinmesini nasıl isteyeceğinizi anlatır.",
    "updatedLabel": "Son güncelleme: 27 Aralık 2026",
    "sections": [
      {
        "heading": "1. Silinecek bir hesap yok",
        "paragraphs": [
          "Dozelump’a kayıt olmazsınız ve Boa Apps Studio’nun alarmlarınızı, kalkış saatlerinizi veya rüyalarınızı saklayan bir sunucusu yoktur. Kapatılacak çevrimiçi bir hesap bulunmaz."
        ]
      },
      {
        "heading": "2. Telefonunuzdaki verileri silin",
        "paragraphs": [
          "Bunu iki yoldan biriyle yapabilirsiniz:"
        ],
        "bullets": [
          "Dozelump’ı açın, Ayarlar’a gidin ve “Tüm verilerimi sil” seçeneğine dokunun. Alarmlarınız, rüyalarınız ve geçmişiniz silinir.",
          "Uygulamayı kaldırın. Telefonunuz uygulamanın verilerini siler."
        ]
      },
      {
        "heading": "3. Kullanım istatistikleri ve çökme raporları",
        "paragraphs": [
          "Bunlar yalnızca paylaşmayı kabul ettiyseniz vardır. Durdurmak için Ayarlar’da “Anonim kullanım verisi paylaş” seçeneğini kapatın. Kayıtlar adınıza değil, yalnızca rastgele bir kurulum kimliğine bağlıdır. Uygulamayı kaldırmak bu kimliği telefonunuzdan siler. Var olan kayıtların silinmesini sormak için aşağıdaki e-posta adresini kullanın."
        ]
      },
      {
        "heading": "4. Satın alma kayıtları",
        "bullets": [
          "Satın alma geçmişinizi ve iadeleri Google Play veya Apple yönetir. Uygulama verilerini silmek aboneliği iptal etmez. Aboneliği mağaza hesabınızın ayarlarından iptal edin.",
          "RevenueCat, varsa Plus satın alımınız dahil, rastgele bir kimliğe bağlı bir kayıt tutar. Silinmesi için, varsa mağaza makbuzunuzdaki sipariş numarasıyla support@boaappstudio.com adresine yazın."
        ]
      },
      {
        "heading": "5. Bize nasıl ulaşırsınız",
        "paragraphs": [
          "Konu satırına “Dozelump veri silme” yazarak support@boaappstudio.com adresine e-posta gönderin. Android mi iPhone mu kullandığınızı ve neyin silinmesini istediğinizi belirtin. 30 gün içinde yanıt vermeyi amaçlarız."
        ]
      }
    ]
  }
};

export const dozelumpTr: Partial<AppData> = {
  "tagline": "Alarm için değil, Lump için kalk.",
  "description": "Dozelump, içinde uykucu bir yaratık yaşayan çalar saattir. Sabah onu uyandırırsın, o da sana rüyasını anlatır. Rüya senin olur.",
  "screenshotAlts": [
    "Alarm çalıyor, yaratık hâlâ uyuyor.",
    "Yaratığı uyandırmak için seslenme ekranı.",
    "Yaratık uyandı ve rüyasını anlatıyor.",
    "Toplanan rüyaların albümü.",
    "Alarma ne kadar kaldığını gösteren iyi geceler ekranı."
  ],
  "monetization": "Ücretsiz • isteğe bağlı Plus",
  "monetizationNote": "Uygulama ücretsizdir; sınırsız alarm ve bütün rüyalar vardır, reklam yoktur. İsteğe bağlı Dozelump Plus dört yaratık, dört oda teması ve uyandırma yolunu seçme olanağı ekler.",
  "features": [
    "İstediğin kadar alarm",
    "Telefon sessizdeyken de çalar",
    "Yaratığı seslenerek, gıdıklayarak, sallayarak, yürüyerek veya sabah ışığıyla uyandır",
    "Toplanacak 60 kısa ve tuhaf rüya",
    "Ertelersen rüya solar; ertesi sabah tamamlarsın",
    "Her zaman görünen, ücretsiz “kapat” düğmesi",
    "Haftalık kalkış saatlerin",
    "Hesap ve reklam yok"
  ],
  "lastUpdated": "27 Aralık 2026",
  "collectionLimits": "Alarmlar, kalkış saatleri, rüyalar ve ayarlar telefonunuzda kalır ve Boa Apps Studio’ya gönderilmez. Hesap ve sunucu yoktur. Ses ve kamera yalnızca yaratığı uyandırırken kullanılır ve kaydedilmez. Uygulama konum veya rehber erişimi istemez.",
  "dataUsageNote": "Alarmların ve rüyaların telefonunda kalır; hesap yoktur. Google Firebase yalnızca kabul edersen kullanım istatistikleri ve çökme raporları için, RevenueCat ise Plus doğrulaması için kullanılır.",
  "advertisingIntro": "Dozelump’ta reklam yoktur. Kabul ederseniz uygulamayı geliştirmek için aşağıdaki Google hizmetlerini kullanırız. Alarm saatleriniz, sesiniz ve kameranız bu hizmetlere gönderilmez.",
  "advertisingServices": [],
  "analyticsServices": [
    {
      "name": "Google Firebase Analytics",
      "description": "Siz kabul edene kadar kapalıdır. Hangi özelliklerin kullanıldığını, cihaz türü ve ülke gibi teknik bilgileri ve rastgele bir kurulum kimliğini işler."
    },
    {
      "name": "Google Firebase Crashlytics",
      "description": "Siz kabul edene kadar kapalıdır. Uygulama çökerse çökme kaydını, cihaz durumunu ve bir kurulum kimliğini işler."
    }
  ],
  "childrenPrivacyNote": "Dozelump 13 yaşından küçük çocuklara yönelik değildir ve onlardan bilerek kişisel veri toplamayız. Bir çocuğun bize kişisel veri verdiğini düşünüyorsanız yazın, silinmesine yardımcı olalım. Kişisel verileri satmayız.",
  "privacyHighlights": [
    {
      "icon": "Smartphone",
      "title": "Hiçbir Şey Kaydedilmez",
      "description": "Ses, kamera ve hareket telefonda ve yalnızca yaratığı uyandırırken kullanılır.",
      "color": "emerald"
    },
    {
      "icon": "Shield",
      "title": "Hesap Gerekmez",
      "description": "Kayıt olman gereken bir yer yok.",
      "color": "blue"
    },
    {
      "icon": "Lock",
      "title": "Evet Diyene Kadar Kapalı",
      "description": "Kullanım istatistikleri ve çökme raporları ancak kabul edersen başlar.",
      "color": "purple"
    }
  ],
  "dataCollection": [
    {
      "icon": "Smartphone",
      "title": "Telefonunuzdaki veriler",
      "description": "Alarmlar, kalkış saatleri, rüyalar ve ayarlar yalnızca telefonunuzda saklanır."
    },
    {
      "icon": "BarChart",
      "title": "Kullanım istatistikleri",
      "description": "Yalnızca kabul ederseniz Google Firebase Analytics özellik kullanımını ve bir kurulum kimliğini işler. Ayarlar’dan kapatabilirsiniz."
    },
    {
      "icon": "Bug",
      "title": "Çökme raporları",
      "description": "Yalnızca kabul ederseniz Google Firebase Crashlytics çökme kayıtlarını işler."
    },
    {
      "icon": "Database",
      "title": "Satın almalar",
      "description": "Plus, Google Play veya Apple tarafından işlenir ve RevenueCat ile rastgele bir kimlik üzerinden doğrulanır. Kart bilgileriniz bize ulaşmaz."
    }
  ],
  "ogImageAlt": "Battaniyesinin altında uyuyan yeşil yaratık ve Dozelump tanıtım görseli.",
  "faqs": [
    {
      "question": "Yaratığı o an uyandıramazsam?",
      "answer": "“Şimdi yapamıyorum, kapat” düğmesine dokun. Alarm hemen susar, her zaman ücretsizdir."
    },
    {
      "question": "Sessizdeyken çalar mı?",
      "answer": "Evet, alarm izni varsa çalar. Ayarlar’daki “Alarmı şimdi dene” ile kendi telefonunda duyabilirsin."
    },
    {
      "question": "Sesim kaydediliyor mu?",
      "answer": "Hayır. Telefon yalnızca sen seslenirken ortamın ne kadar gürültülü olduğunu ölçer. Hiçbir şey saklanmaz veya gönderilmez."
    },
    {
      "question": "Hangi telefonlarda çalışır?",
      "answer": "Android 8 ve üstü ile iOS 26 ve üstü iPhone’lar."
    },
    {
      "question": "Ücretsiz mi?",
      "answer": "Evet. Sınırsız alarm ve 60 rüyanın tamamı ücretsiz ve reklamsızdır. İsteğe bağlı Plus yeni yaratıklar ve temalar ekler."
    }
  ],
  "screenshots": [
    "/screenshots/lumpalarm/tr/1.webp",
    "/screenshots/lumpalarm/tr/2.webp",
    "/screenshots/lumpalarm/tr/3.webp",
    "/screenshots/lumpalarm/tr/4.webp",
    "/screenshots/lumpalarm/tr/5.webp"
  ]
};
