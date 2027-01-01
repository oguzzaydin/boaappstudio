import type { AppData } from "./apps";
import type { LegalBlock, LegalDoc, LegalLocale } from "./rollbye-legal";

export const KASETRO_APP_ID = "kasetro";
export const KASETRO_UPDATED = "2027-01-01";

export const kasetroLegalPaths = {
  app: "/apps/kasetro",
  privacy: "/apps/kasetro/privacy",
  terms: "/apps/kasetro/terms",
  deleteData: "/apps/kasetro/delete-data",
} as const;

export const kasetroLastUpdated: Record<LegalLocale, string> = {
  en: "December 28, 2026",
  tr: "28 Aralık 2026",
};

export const kasetroUi = {
  en: { backToApp: "Back to Kasetro", privacy: "Privacy Policy", terms: "Terms of Use", deleteData: "Delete your data" },
  tr: { backToApp: "Kasetro sayfasına dön", privacy: "Gizlilik Politikası", terms: "Kullanım Koşulları", deleteData: "Verilerinizi silin" },
} as const;

export function kasetroLegalLinks(locale: LegalLocale) {
  const labels = kasetroUi[locale];
  return [
    { href: kasetroLegalPaths.privacy, label: labels.privacy },
    { href: kasetroLegalPaths.terms, label: labels.terms },
    { href: kasetroLegalPaths.deleteData, label: labels.deleteData },
  ];
}

export const kasetroPrivacySections: Record<LegalLocale, LegalBlock[]> = {
  en: [
    {
      heading: "Who is responsible",
      paragraphs: [
        "The data controller for Kasetro (package com.boaapps.kasetro) is Boa Apps Studio. This policy applies to the Android app and to these app pages. For any privacy question or request, write to support@boaappstudio.com.",
      ],
    },
    {
      heading: "What the app does",
      paragraphs: [
        "Kasetro is a home screen for Android phones that looks like a cassette player. There is no account, no sign-in, and no Boa Apps Studio server that receives your data.",
      ],
    },
    {
      heading: "The apps on your phone",
      paragraphs: [
        "A home screen has to show your apps, so Kasetro reads the list of apps that can be opened on your phone, with their names and icons. This list, the apps you choose, the names you give them, and your searches stay on your phone. They are not sent to us, to analytics, or to anyone else.",
      ],
    },
    {
      heading: "Notification access (optional)",
      paragraphs: [
        "Kasetro asks for notification access the first time you open it and tells you why. You can refuse and allow it later. Kasetro uses it to count waiting notifications for the notification lamp, and to show the name of the song on the cassette label and control it. Kasetro does not read what your notifications say. The count and the song title are shown on the phone and are not sent anywhere. You can turn the access off in Android settings at any time.",
      ],
    },
    {
      heading: "Calendar (optional)",
      paragraphs: [
        "Kasetro asks for calendar access the first time you open it and tells you why. If you allow it, the B side of the big cassette shows today’s events. Kasetro reads them on the phone to show them. It does not change your calendar and does not send its entries anywhere. You can refuse and still use the app, or allow it later.",
      ],
    },
    {
      heading: "Data stored only on your phone",
      paragraphs: [
        "Your colors, tapes, mixtapes, label text, hidden apps, and settings are stored on your phone and are excluded from Android cloud backup. If you save a backup file, you choose where it goes, and we do not receive it. Uninstalling the app removes the data stored in it, but not backup files you saved elsewhere.",
      ],
    },
    {
      heading: "Usage statistics and crash reports, only if you say yes",
      paragraphs: [
        "Kasetro asks whether it may count how it is used and report crashes. It stays off until you say yes, in every country. If you agree, Google Firebase Analytics processes which features are used, technical details such as device type and country, and a random ID of the app installation. The names of your apps, your searches, notifications, songs, calendar, and label text are never included. You can turn it off in Settings at any time.",
        "With the same permission, if Kasetro crashes, Google Firebase Crashlytics receives the kind of the error, its place in the code, the phone's model and Android version, the phone's state at that moment (such as free memory), and a random installation ID. The text of error messages is removed before sending, because it can contain the name of an app. Crash reports start with version 1.0.2.",
      ],
    },
    {
      heading: "Ads you choose to watch",
      paragraphs: [
        "Kasetro shows no banners and no ads that appear by themselves. If you want to try a paid color or cassette for 24 hours, you can choose to watch a video ad from Google AdMob. When you do, Google may process your IP address, approximate location, device information, how you interact with the ad, and the advertising ID, to show and measure ads and prevent fraud. Where the law requires it, you are asked for your ad privacy choices first. If you never watch an ad, the app does not load one.",
      ],
    },
    {
      heading: "Optional Kasetro Pack",
      paragraphs: [
        "The pack is a one-time purchase sold through Google Play. Google processes the payment, and your card details never reach us. The app contacts RevenueCat when you open the color or pack screen, to load the price and check for the pack. RevenueCat uses an anonymous app user ID and receives the purchase record and technical details such as the app version and country. It does not receive the names of your apps or anything you write in Kasetro.",
      ],
    },
    {
      heading: "Support email",
      paragraphs: [
        "If you write to us, we process your email address and your message in order to reply. We do not use support mail for advertising.",
      ],
    },
  ],
  tr: [
    {
      heading: "Sorumlu kim",
      paragraphs: [
        "Kasetro (paket com.boaapps.kasetro) için veri sorumlusu Boa Apps Studio’dur. Bu politika Android uygulaması ve bu uygulama sayfaları için geçerlidir. Gizlilikle ilgili her soru veya talep için support@boaappstudio.com adresine yazabilirsiniz.",
      ],
    },
    {
      heading: "Uygulama ne yapar",
      paragraphs: [
        "Kasetro, Android telefonlar için kasetçalar görünümünde bir ana ekrandır. Hesap, giriş ve verilerinizi alan bir Boa Apps Studio sunucusu yoktur.",
      ],
    },
    {
      heading: "Telefonunuzdaki uygulamalar",
      paragraphs: [
        "Bir ana ekranın uygulamalarınızı göstermesi gerekir. Bu yüzden Kasetro, telefonunuzda açılabilen uygulamaların listesini, adlarını ve ikonlarını okur. Bu liste, seçtiğiniz uygulamalar, onlara verdiğiniz adlar ve aramalarınız telefonunuzda kalır. Bize, analitiğe veya başka birine gönderilmez.",
      ],
    },
    {
      heading: "Bildirim erişimi (isteğe bağlı)",
      paragraphs: [
        "Kasetro, uygulamayı ilk açtığınızda nedenini söyleyerek bildirim erişimi ister. İzin vermeyebilir, daha sonra da verebilirsiniz. Kasetro bu izni bildirim lambası için bekleyen bildirimleri saymak, çalan şarkının adını kasetin etiketinde göstermek ve şarkıyı yönetmek için kullanır. Bildirimlerinizde ne yazdığını okumaz. Sayı ve şarkı adı telefonda gösterilir, hiçbir yere gönderilmez. İzni Android ayarlarından istediğiniz zaman kapatabilirsiniz.",
      ],
    },
    {
      heading: "Takvim (isteğe bağlı)",
      paragraphs: [
        "Kasetro, uygulamayı ilk açtığınızda nedenini söyleyerek takvim izni ister. İzin verirseniz büyük kasetin B yüzünde bugünkü etkinlikleriniz görünür. Kasetro onları göstermek için telefonda okur. Takviminizi değiştirmez ve kayıtlarını hiçbir yere göndermez. İzin vermeden de uygulamayı kullanabilir, izni daha sonra verebilirsiniz.",
      ],
    },
    {
      heading: "Yalnızca telefonunuzda saklanan veriler",
      paragraphs: [
        "Renkleriniz, kasetleriniz, karma kasetleriniz, etiket yazınız, gizlediğiniz uygulamalar ve ayarlarınız telefonunuzda saklanır ve Android bulut yedeğine dahil edilmez. Yedek dosyası kaydederseniz nereye konacağını siz seçersiniz, dosya bize gelmez. Uygulamayı kaldırmak içindeki verileri siler, ancak başka yere kaydettiğiniz yedek dosyalarını silmez.",
      ],
    },
    {
      heading: "Kullanım sayıları ve çökme raporları, yalnızca evet derseniz",
      paragraphs: [
        "Kasetro, nasıl kullanıldığını sayıp sayamayacağını ve çökmeleri bildirip bildiremeyeceğini size sorar. Hangi ülkede olursanız olun, siz evet diyene kadar kapalı kalır. Kabul ederseniz Google Firebase Analytics; hangi özelliklerin kullanıldığını, cihaz türü ve ülke gibi teknik bilgileri ve uygulama kurulumuna ait rastgele bir kimliği işler. Uygulamalarınızın adları, aramalarınız, bildirimleriniz, şarkılarınız, takviminiz ve etiket yazınız hiçbir zaman dahil edilmez. Ayarlar’dan istediğiniz zaman kapatabilirsiniz.",
        "Aynı izinle, Kasetro çökerse Google Firebase Crashlytics hatanın türünü, koddaki yerini, telefonun modelini ve Android sürümünü, telefonun o anki durumunu (boş bellek gibi) ve rastgele bir kurulum kimliğini alır. Hata mesajlarının metni gönderilmeden önce silinir, çünkü içinde bir uygulamanın adı geçebilir. Çökme raporları 1.0.2 sürümüyle başlar.",
      ],
    },
    {
      heading: "Sizin seçtiğiniz reklamlar",
      paragraphs: [
        "Kasetro’da reklam şeridi veya kendiliğinden çıkan reklam yoktur. Paketteki bir rengi ya da kaseti 24 saat denemek isterseniz Google AdMob’dan bir video reklam izlemeyi seçebilirsiniz. İzlediğinizde Google; reklamı göstermek, ölçmek ve sahteciliği önlemek için IP adresinizi, yaklaşık konumunuzu, cihaz bilgilerinizi, reklamla etkileşiminizi ve reklam kimliğini işleyebilir. Yasanın gerektirdiği yerlerde önce reklam gizliliği tercihiniz sorulur. Hiç reklam izlemezseniz uygulama reklam yüklemez.",
      ],
    },
    {
      heading: "İsteğe bağlı Kasetro Paketi",
      paragraphs: [
        "Paket, Google Play üzerinden satılan tek seferlik bir satın almadır. Ödemeyi Google işler; kart bilgileriniz bize ulaşmaz. Uygulama, fiyatı yüklemek ve paketi kontrol etmek için renk veya paket ekranını açtığınızda RevenueCat’e bağlanır. RevenueCat anonim bir uygulama kullanıcı kimliği kullanır; satın alma kaydını ve uygulama sürümü ile ülke gibi teknik bilgileri alır. Uygulamalarınızın adlarını veya Kasetro’ya yazdıklarınızı almaz.",
      ],
    },
    {
      heading: "Destek e-postası",
      paragraphs: [
        "Bize yazarsanız yanıt verebilmek için e-posta adresinizi ve mesajınızı işleriz. Destek e-postalarını reklam için kullanmayız.",
      ],
    },
  ],
};

export const kasetroTermsSections: Record<LegalLocale, LegalBlock[]> = {
  en: [
    {
      heading: "Your home screen, your choice",
      paragraphs: [
        "Kasetro becomes your home screen only if you choose it in the question that Android asks. You can go back to your old home screen at any time: open Settings in Kasetro and use the button at the top, or change the default home app in Android settings. Making Kasetro your home screen does not delete or change your other apps.",
      ],
    },
    {
      heading: "The music keys",
      paragraphs: [
        "The three music keys control the music app on your phone, such as Spotify: play, pause, previous, and next. Kasetro has no music of its own. If nothing starts when you press Play, it opens your music app. That app works under its own terms, and it may use the internet.",
      ],
    },
    {
      heading: "Free version and Kasetro Pack",
      paragraphs: [
        "The free version includes the home screen, the music keys, and some colors and cassettes. The Kasetro Pack is a one-time purchase that opens the other colors and cassettes and lets you make your own color. It is not a subscription and does not renew. The price is shown before you confirm.",
        "The purchase belongs to your Google Play account and can be brought back with “Restore my purchase”. Google Play handles payments and refunds under its own terms. Nothing here limits your mandatory consumer rights.",
      ],
    },
    {
      heading: "Trying a color with an ad",
      paragraphs: [
        "You can choose to watch a video ad to use a paid color or cassette for 24 hours. This is always optional. An ad may not be available at every moment. The trial has no money value.",
      ],
    },
    {
      heading: "Other products",
      paragraphs: [
        "Kasetro is not made by, or connected to, the music apps it can control, such as Spotify. Their names belong to their owners.",
      ],
    },
  ],
  tr: [
    {
      heading: "Ana ekranınız, sizin seçiminiz",
      paragraphs: [
        "Kasetro yalnızca Android’in sorduğu soruda onu seçerseniz ana ekranınız olur. Eski ana ekranınıza istediğiniz zaman dönebilirsiniz: Kasetro’da Ayarlar’ı açıp en üstteki düğmeyi kullanın ya da Android ayarlarından varsayılan ana ekran uygulamasını değiştirin. Kasetro’yu ana ekran yapmak diğer uygulamalarınızı silmez ve değiştirmez.",
      ],
    },
    {
      heading: "Müzik tuşları",
      paragraphs: [
        "Üç müzik tuşu, telefonunuzdaki müzik uygulamasını (örneğin Spotify) yönetir: çal, duraklat, önceki, sonraki. Kasetro’nun kendi müziği yoktur. Çal tuşuna bastığınızda bir şey başlamazsa müzik uygulamanızı açar. O uygulama kendi koşullarına göre çalışır ve internet kullanabilir.",
      ],
    },
    {
      heading: "Ücretsiz sürüm ve Kasetro Paketi",
      paragraphs: [
        "Ücretsiz sürümde ana ekran, müzik tuşları ve bazı renkler ile kasetler bulunur. Kasetro Paketi, diğer renkleri ve kasetleri açan ve kendi renginizi yapmanızı sağlayan tek seferlik bir satın almadır. Abonelik değildir ve yenilenmez. Fiyat, onaylamadan önce gösterilir.",
        "Satın alma Google Play hesabınıza aittir ve “Satın almayı geri yükle” ile geri getirilebilir. Ödeme ve iadeleri Google Play kendi koşullarına göre yürütür. Buradaki hiçbir hüküm zorunlu tüketici haklarınızı sınırlamaz.",
      ],
    },
    {
      heading: "Reklam izleyerek renk denemek",
      paragraphs: [
        "Paketteki bir rengi ya da kaseti 24 saat kullanmak için bir video reklam izlemeyi seçebilirsiniz. Bu her zaman isteğe bağlıdır. Her an gösterilecek bir reklam bulunmayabilir. Denemenin para değeri yoktur.",
      ],
    },
    {
      heading: "Başka ürünler",
      paragraphs: [
        "Kasetro, yönetebildiği müzik uygulamalarının (örneğin Spotify) ürünü değildir ve onlarla bağlantılı değildir. Adları sahiplerine aittir.",
      ],
    },
  ],
};

export const kasetroTermsPrivacyNote: Record<LegalLocale, string> = {
  en: "Kasetro keeps the names of your apps, your searches, and everything you write on your phone. There is no account. Ads appear only when you choose to watch one. The optional pack is billed by Google Play and validated with RevenueCat. The data deletion page explains how to delete your data.",
  tr: "Kasetro uygulamalarınızın adlarını, aramalarınızı ve yazdığınız her şeyi telefonunuzda tutar. Hesap yoktur. Reklam yalnızca siz izlemeyi seçerseniz çıkar. İsteğe bağlı paket Google Play tarafından faturalandırılır ve RevenueCat ile doğrulanır. Veri silme sayfası verilerinizi nasıl sileceğinizi anlatır.",
};

export const kasetroDeleteDataDocs: Record<LegalLocale, LegalDoc> = {
  en: {
    title: "Delete your data: Kasetro",
    summary:
      "Kasetro has no account and no cloud database. Your settings are only on your phone. This page explains how to delete them, and how to ask us to delete records held by our service providers.",
    updatedLabel: "Last updated: December 28, 2026",
    sections: [
      {
        heading: "1. There is no account to delete",
        paragraphs: [
          "You never sign up for Kasetro, and Boa Apps Studio has no server that stores your apps, colors, or settings. There is no online account to close.",
        ],
      },
      {
        heading: "2. Delete the data on your phone",
        paragraphs: ["You can do this in either of these ways:"],
        bullets: [
          "In Android settings, open Apps, then Kasetro, then Storage, and choose to clear its storage. Kasetro then starts as new.",
          "Uninstall the app. Your phone then deletes its data and goes back to another home screen.",
        ],
      },
      {
        heading: "3. Backup files",
        paragraphs: [
          "If you saved a Kasetro backup, it is a file in the folder you chose. Delete it there. We do not have a copy.",
        ],
      },
      {
        heading: "4. Usage statistics and crash reports",
        paragraphs: [
          "Usage statistics and crash reports are collected only if you said yes. Turn off “Counts and crash reports” in Settings (“Usage counts” before version 1.0.2) to stop them. Crash reports that are still on your phone are deleted then. This also resets the random installation ID on your phone. The records are linked only to that ID, not to your name. To ask about deleting existing records, use the email address below.",
        ],
      },
      {
        heading: "5. Ads",
        paragraphs: [
          "If you chose to watch an ad, Google processed data for it. You can delete or reset the advertising ID in Android settings, under Privacy and then Ads.",
        ],
      },
      {
        heading: "6. Purchase records",
        bullets: [
          "Google Play manages your purchase history and refunds. Deleting app data does not cancel the purchase. You can bring it back with “Restore my purchase”.",
          "If you bought the Kasetro Pack, RevenueCat keeps a purchase record linked to an anonymous ID. To delete it, email support@boaappstudio.com with the order number from your Google Play receipt if you can.",
        ],
      },
      {
        heading: "7. How to contact us",
        paragraphs: [
          "Email support@boaappstudio.com with the subject “Kasetro data deletion” and tell us what you want deleted. We aim to reply within 30 days.",
        ],
      },
    ],
  },
  tr: {
    title: "Verilerinizi silin: Kasetro",
    summary:
      "Kasetro’da hesap ve bulut veritabanı yoktur. Ayarlarınız yalnızca telefonunuzdadır. Bu sayfa onları nasıl sileceğinizi ve hizmet sağlayıcılarımızdaki kayıtların silinmesini nasıl isteyeceğinizi anlatır.",
    updatedLabel: "Son güncelleme: 28 Aralık 2026",
    sections: [
      {
        heading: "1. Silinecek bir hesap yok",
        paragraphs: [
          "Kasetro’ya kayıt olmazsınız ve Boa Apps Studio’nun uygulamalarınızı, renklerinizi veya ayarlarınızı saklayan bir sunucusu yoktur. Kapatılacak çevrimiçi bir hesap bulunmaz.",
        ],
      },
      {
        heading: "2. Telefonunuzdaki verileri silin",
        paragraphs: ["Bunu iki yoldan biriyle yapabilirsiniz:"],
        bullets: [
          "Android ayarlarında Uygulamalar, Kasetro ve Depolama’yı açıp depolama alanını temizleyin. Kasetro yeni kurulmuş gibi başlar.",
          "Uygulamayı kaldırın. Telefonunuz uygulamanın verilerini siler ve başka bir ana ekrana döner.",
        ],
      },
      {
        heading: "3. Yedek dosyaları",
        paragraphs: [
          "Kasetro yedeği kaydettiyseniz bu, seçtiğiniz klasörde duran bir dosyadır. Oradan silin. Bizde bir kopyası yoktur.",
        ],
      },
      {
        heading: "4. Kullanım sayıları ve çökme raporları",
        paragraphs: [
          "Kullanım sayıları ve çökme raporları yalnızca evet dediyseniz toplanır. Durdurmak için Ayarlar’da “Kullanım sayıları ve çökme raporları” seçeneğini (1.0.2 öncesinde “Kullanım sayıları”) kapatın. Telefonda bekleyen çökme raporları da o zaman silinir. Bu, telefonunuzdaki rastgele kurulum kimliğini de sıfırlar. Kayıtlar adınıza değil, yalnızca bu kimliğe bağlıdır. Var olan kayıtların silinmesini sormak için aşağıdaki e-posta adresini kullanın.",
        ],
      },
      {
        heading: "5. Reklamlar",
        paragraphs: [
          "Reklam izlemeyi seçtiyseniz Google bunun için veri işlemiştir. Reklam kimliğini Android ayarlarında Gizlilik ve ardından Reklamlar bölümünden silebilir veya sıfırlayabilirsiniz.",
        ],
      },
      {
        heading: "6. Satın alma kayıtları",
        bullets: [
          "Satın alma geçmişinizi ve iadeleri Google Play yönetir. Uygulama verilerini silmek satın almayı iptal etmez. “Satın almayı geri yükle” ile geri getirebilirsiniz.",
          "Kasetro Paketi satın aldıysanız RevenueCat, anonim bir kimliğe bağlı bir satın alma kaydı tutar. Silinmesi için, mümkünse Google Play makbuzunuzdaki sipariş numarasıyla support@boaappstudio.com adresine yazın.",
        ],
      },
      {
        heading: "7. Bize nasıl ulaşırsınız",
        paragraphs: [
          "Konu satırına “Kasetro veri silme” yazarak support@boaappstudio.com adresine e-posta gönderin ve neyin silinmesini istediğinizi belirtin. 30 gün içinde yanıt vermeyi amaçlarız.",
        ],
      },
    ],
  },
};

export const kasetroTr: Partial<AppData> = {
  name: "Kasetro: Kasetçalar Ana Ekran",
  tagline: "Telefonunun ana ekranı bir kasetçalar olsun.",
  description:
    "Kasetro, Android telefonunun ana ekranını bir kasetçalara çevirir. Uygulamaların küçük kasetler olur, çal tuşu müzik uygulamanı yönetir, büyük kasetin etiketinde günün yazar.",
  screenshots: [1, "shelf", 3, 4, 5, 6, "permissions"].map((n) => `/screenshots/kasetro/tr/${n}.webp`),
  screenshotAlts: [
    "Kırmızı kasetçalar ana ekranı: çevirmeli saat, büyük kaset ve uygulama kasetleri.",
    "Raf: telefondaki bütün uygulamalar A’dan Z’ye kaset olarak dizili, altta arama kutusu.",
    "Altı kaset tasarımının olduğu görünüm ekranı.",
    "Uygulamaların A ve B yüzünde durduğu karma kaset.",
    "Gece başucu saati: büyük rakamlar ve sönük kaset.",
    "Gece rengindeki ana ekran.",
    "İlk açılış: isteğe bağlı takvim ve bildirim izinleri, nedenleriyle.",
  ],
  monetization: "Ücretsiz • isteğe bağlı paket",
  monetizationNote:
    "Uygulama ücretsizdir. İsteğe bağlı Kasetro Paketi tek ödemedir, abonelik değildir; diğer renkleri ve kasetleri açar, kendi rengini yapmanı sağlar.",
  adNote: "Reklam kendiliğinden çıkmaz. Yalnızca bir rengi ya da kaseti 24 saat denemek için kendin seçersen izlersin.",
  features: [
    "Uygulamaların küçük kasetler olarak ana ekranında durur",
    "Müzik uygulaman çalarken kasetçaların tuşları onu yönetir",
    "Büyük kasetin etiketinde gün, alarm ya da kendi yazın",
    "Uygulamaları karma kasetlerde toplarsın",
    "Farklı renkler, kasetler ve gece için başucu saati",
    "Widget sayfası, yedekleme ve uygulama gizleme",
    "Ayarlar’ın en üstünden tek tuşla eski ana ekranına dönersin",
  ],
  lastUpdated: "28 Aralık 2026",
  collectionLimits:
    "Uygulamalarınızın adları, aramalarınız, etiket yazınız ve ayarlarınız telefonunuzda kalır ve Boa Apps Studio’ya gönderilmez. Hesap ve sunucu yoktur. Uygulama konum, rehber, mikrofon, kamera veya fotoğraf erişimi istemez. Bildirim erişimi ve takvim isteğe bağlıdır.",
  dataUsageNote:
    "Uygulamalarının adları ve yazdıkların telefonunda kalır; hesap yoktur. İzlemeyi seçtiğin reklamlar için Google AdMob, evet dersen kullanım sayıları ve çökme raporları için Google Firebase, paket doğrulaması için RevenueCat kullanılır.",
  advertisingIntro:
    "Reklam yalnızca siz bir video izlemeyi seçerseniz, kullanım sayıları ve çökme raporları ise yalnızca evet derseniz çalışır. Uygulamalarınızın adları ve yazdıklarınız bu hizmetlere gönderilmez.",
  advertisingServices: [
    {
      name: "Google AdMob",
      description:
        "Bir rengi ya da kaseti denemek için seçtiğiniz video reklamları gösterir. IP adresinizi, yaklaşık konumunuzu, cihaz bilgilerinizi ve reklam kimliğini işleyebilir. Siz reklam izlemeyi seçmeden başlamaz.",
    },
  ],
  analyticsServices: [
    {
      name: "Google Firebase Analytics",
      description:
        "Hangi özelliklerin kullanıldığını, cihaz türü ve ülke gibi teknik bilgileri ve rastgele bir kurulum kimliğini işler. Siz evet demeden hiçbir ülkede çalışmaz.",
    },
    {
      name: "Google Firebase Crashlytics",
      description:
        "Kasetro çökerse hatanın türünü, koddaki yerini, telefonun modelini, Android sürümünü ve rastgele bir kurulum kimliğini işler. Hata mesajlarının metni gönderilmez. Siz evet demeden çalışmaz.",
    },
  ],
  childrenPrivacyNote:
    "Kasetro 13 yaşından küçük çocuklara yönelik değildir ve onlardan bilerek kişisel veri toplamayız. Bir çocuğun bize kişisel veri verdiğini düşünüyorsanız yazın, silinmesine yardımcı olalım. Kişisel verileri satmayız.",
  privacyHighlights: [
    {
      icon: "Smartphone",
      title: "Uygulamaların telefonda kalır",
      description: "Hangi uygulamaları kullandığın ve ne aradığın hiçbir yere gönderilmez.",
      color: "emerald",
    },
    { icon: "Shield", title: "Hesap gerekmez", description: "Kayıt olman gereken bir yer yok.", color: "blue" },
    {
      icon: "Lock",
      title: "Önce sana sorulur",
      description: "Kullanım sayıları ve çökme raporları sen evet diyene kadar kapalıdır. Reklamı ancak kendin seçersen izlersin.",
      color: "purple",
    },
  ],
  dataCollection: [
    {
      icon: "Smartphone",
      title: "Telefonunuzdaki veriler",
      description:
        "Uygulama listeniz, renkleriniz, kasetleriniz, etiket yazınız ve ayarlarınız yalnızca telefonunuzda saklanır.",
    },
    {
      icon: "BarChart",
      title: "Kullanım sayıları ve çökme raporları",
      description:
        "Evet derseniz Google Firebase Analytics özellik kullanımını ve bir kurulum kimliğini, Crashlytics ise çökme raporlarını işler. Ayarlar’dan kapatabilirsiniz.",
    },
    {
      icon: "Eye",
      title: "Reklamlar",
      description: "Bir video reklam izlemeyi seçerseniz Google AdMob cihaz bilgilerini ve reklam kimliğini işleyebilir.",
    },
    {
      icon: "Database",
      title: "Satın almalar",
      description:
        "Paket Google Play tarafından işlenir ve RevenueCat ile anonim bir kimlik üzerinden doğrulanır. Kart bilgileriniz bize ulaşmaz.",
    },
  ],
  ogImageAlt: "Kasetro: kasetçalar görünümünde Android ana ekranı.",
  faqs: [
    {
      question: "Eski ana ekranıma nasıl dönerim?",
      answer: "Renk düğmesine dokun, Ayarlar’ı aç. En üstte “Eski ana ekranıma dön” düğmesi var. Uygulamaların yerinde durur.",
    },
    {
      question: "Müzik çalar mı?",
      answer: "Müziği kendi müzik uygulaman çalar, örneğin Spotify. Kasetçaların üç tuşu çal ve duraklat, önceki ve sonraki tuşlarıdır. Çal’a bastığında bir şey başlamazsa Kasetro müzik uygulamanı açar. Hangi uygulama olacağını seçmek için Çal tuşuna basılı tut.",
    },
    {
      question: "Ana ekranımda reklam çıkar mı?",
      answer: "Hayır. Yalnızca bir rengi ya da kaseti 24 saat denemek için kendin seçersen bir video izlersin.",
    },
    {
      question: "Ücretsiz mi?",
      answer: "Evet. Ana ekran, iki renk ve iki kaset ücretsizdir. İsteğe bağlı paket tek ödemedir, abonelik yoktur.",
    },
    {
      question: "iPhone’da var mı?",
      answer: "Hayır. iPhone başka bir ana ekrana izin vermez. Kasetro, Android 8 ve üstü telefonlar içindir.",
    },
  ],
};
