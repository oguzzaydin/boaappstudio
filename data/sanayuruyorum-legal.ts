import type { AppData } from "./apps";
import type { LegalBlock, LegalDoc, LegalLocale } from "./rollbye-legal";

export const SY_APP_ID = "sanayuruyorum";
export const SY_UPDATED = "2026-12-26";

export const syLegalPaths = {
  app: "/apps/sanayuruyorum",
  privacy: "/apps/sanayuruyorum/privacy",
  terms: "/apps/sanayuruyorum/terms",
  deleteData: "/apps/sanayuruyorum/delete-data",
  support: "/apps/sanayuruyorum/support",
} as const;

export const syLastUpdated: Record<LegalLocale, string> = {
  en: "December 26, 2026",
  tr: "26 Aralık 2026",
};

export const syUi = {
  en: {
    backToApp: "Back to Walking to You",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    deleteData: "Delete your data",
    support: "Support",
  },
  tr: {
    backToApp: "Sana Yürüyorum sayfasına dön",
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Koşulları",
    deleteData: "Verilerinizi silin",
    support: "Destek",
  },
} as const;

export function syLegalLinks(locale: LegalLocale) {
  const labels = syUi[locale];
  return [
    { href: syLegalPaths.privacy, label: labels.privacy },
    { href: syLegalPaths.terms, label: labels.terms },
    { href: syLegalPaths.deleteData, label: labels.deleteData },
    { href: syLegalPaths.support, label: labels.support },
  ];
}

/* -------------------------------------------------------------------------- */
/* Privacy policy: app-specific sections shown inside AppPrivacyPolicy        */
/* -------------------------------------------------------------------------- */

export const syPrivacySections: Record<LegalLocale, LegalBlock[]> = {
  en: [
    {
      heading: "Who is responsible",
      paragraphs: [
        "The data controller for Walking to You (Turkish name: Sana Yürüyorum, package / bundle ID com.boaapps.sanayuruyorum) is Boa Apps Studio. This policy applies to the iOS and Android apps, to these app pages, and to the page that opens a letter link. For any privacy question or request, write to support@boaappstudio.com.",
      ],
    },
    {
      heading: "Data stored on your phone",
      paragraphs: [
        "There is no account, and Boa Apps Studio has no server that stores letters. The following is stored on your phone and is not sent to us, except for the optional live progress described below:",
      ],
      bullets: [
        "The letters you write, the names you enter, and the road and carrier you choose.",
        "Hourly step totals counted by your phone, and your daily goal.",
        "Your language, appearance, and reminder settings.",
      ],
    },
    {
      heading: "Device backups",
      paragraphs: [
        "On iPhone, if you use iCloud Backup or back up to a computer, the app’s data can be part of your own device backup. That backup is managed by you and Apple; we cannot access it. On Android, the app turns system backup off.",
      ],
    },
    {
      heading: "Step data and permissions",
      paragraphs: [
        "Steps are read only to move your letter and to show your statistics. The app asks for the motion and fitness permission on iPhone, or the physical activity permission on Android. You can take it back in your phone’s settings; you can still write and receive letters.",
        "Step counts are not sent to us or to analytics or advertising services, are not used for advertising, and are not sold. A link you share contains the length of the road and the steps walked so far, because you choose to send it.",
        "The optional evening reminder uses the notification permission. The app does not request your location, contacts, camera, microphone, or photos.",
      ],
    },
    {
      heading: "Letter links",
      paragraphs: [
        "When you share your progress, the link contains a random letter ID, your name, the recipient’s name, the carrier, the length of the road, and the steps walked. Only the final “at your door” link also contains the text of the letter.",
        "The letter in the link is not encrypted. Anyone who has the link can read it. We cannot take back or delete a link you have already sent. The app you use to send the link applies its own rules.",
        "The letter details are after the # sign in the link. Browsers do not send that part to our web server. If the sender shares live progress, the page reads one random ID from it and asks our server for the progress; the letter and the names are not sent. The page that opens the link has no analytics, advertising, or cookies. Like any website, our hosting provider receives technical request data such as the IP address and browser type.",
      ],
    },
    {
      heading: "Live progress (optional, from version 1.1)",
      paragraphs: [
        "The first time you share a letter that is on its way, the app asks whether the recipient may follow it live. Nothing is sent if you say no. If you agree, your phone sends the following to our server while you use the app, so that the page and the app of the person who has the link can show how far the letter is:",
      ],
      bullets: [
        "The percentage of the road that is behind you. Not the number of steps, not the length of the road, and never your location.",
        "The time of the update.",
        "A random ID made for this one letter. It is not linked to your name, your device, an account, or another letter.",
      ],
    },
    {
      heading: "How long live progress is kept",
      paragraphs: [
        "A record is deleted when you turn off “Share live progress” in Settings, cancel the letter, or delete your data in the app. For this the phone needs a connection. Otherwise the record deletes itself 30 days after its last update. Anyone who has the link can see the progress while the record exists. We use it only to show the progress: not for advertising, analytics, or profiles, and we do not sell it.",
        "Our website runs on Vercel and the records are kept in a database operated by Upstash. If you open somebody’s link, the page or the app asks our server for the progress of that letter with its random ID. The app remembers the letter on your phone until it arrives or has not moved for 30 days.",
      ],
    },
    {
      heading: "Optional ads and consent",
      paragraphs: [
        "There are no banner or automatic full-screen ads. After your first letter has arrived, you may choose to watch a rewarded ad to unlock one carrier or road look for a single letter. No ads are requested for Plus users.",
        "The ads are not personalised. The app does not use the Android advertising ID or the iOS IDFA, and does not track you across other companies’ apps and websites.",
      ],
      bullets: [
        "Google AdMob may process the IP address and the approximate location derived from it, interactions with ads and the app, device and performance information, and an identifier limited to apps from the same developer.",
        "Where required, Google’s consent form is shown before any ad is requested. You can change your choice later from the privacy options in Settings.",
      ],
    },
    {
      heading: "Plus and purchases",
      paragraphs: [
        "Plus is an optional subscription (plus_monthly or plus_yearly) sold through the Apple App Store or Google Play. Apple or Google processes the payment; we never receive your card details.",
        "RevenueCat validates the purchase and keeps the Plus status linked to an anonymous app user ID. If analytics is on, RevenueCat also reports the purchase to Google Analytics with a random ID of this installation. RevenueCat does not receive your letters, names, or steps.",
      ],
    },
    {
      heading: "International processing",
      paragraphs: [
        "Google, Apple, RevenueCat, Vercel, and Upstash may process data in countries other than your own, under their own privacy terms.",
      ],
    },
    {
      heading: "Support email",
      paragraphs: [
        "If you write to us, we process your email address and the content of your message in order to reply. Please do not send us letter links or letter text unless you want us to read them.",
      ],
    },
    {
      heading: "Your choices and changes to this policy",
      paragraphs: [
        "Depending on where you live, you may have the right to access, correct, or delete your data, to object to its use, to withdraw consent, and to complain to your data protection authority. If this policy changes, the new date is shown on this page.",
      ],
    },
  ],
  tr: [
    {
      heading: "Sorumlu kim",
      paragraphs: [
        "Sana Yürüyorum (İngilizce adı: Walking to You, paket / bundle kimliği com.boaapps.sanayuruyorum) için veri sorumlusu Boa Apps Studio’dur. Bu politika iOS ve Android uygulamaları, bu uygulama sayfaları ve mektup linkini açan sayfa için geçerlidir. Gizlilikle ilgili her soru veya talep için support@boaappstudio.com adresine yazabilirsiniz.",
      ],
    },
    {
      heading: "Telefonunuzda saklanan veriler",
      paragraphs: [
        "Hesap yoktur ve Boa Apps Studio’nun mektupları saklayan bir sunucusu yoktur. Aşağıdakiler telefonunuzda saklanır ve aşağıda anlatılan isteğe bağlı canlı ilerleyiş dışında bize gönderilmez:",
      ],
      bullets: [
        "Yazdığınız mektuplar, girdiğiniz isimler, seçtiğiniz yol ve taşıyıcı.",
        "Telefonunuzun saydığı saatlik adım toplamları ve günlük hedefiniz.",
        "Dil, görünüm ve hatırlatma ayarlarınız.",
      ],
    },
    {
      heading: "Cihaz yedekleri",
      paragraphs: [
        "iPhone’da iCloud Yedekleme kullanıyorsanız veya bilgisayara yedek alıyorsanız uygulamanın verileri kendi cihaz yedeğinizde yer alabilir. Bu yedeği siz ve Apple yönetir; biz erişemeyiz. Android’de uygulama sistem yedeklemesini kapatır.",
      ],
    },
    {
      heading: "Adım verisi ve izinler",
      paragraphs: [
        "Adımlar yalnızca mektubunuzu ilerletmek ve istatistiklerinizi göstermek için okunur. Uygulama iPhone’da hareket ve fitness, Android’de fiziksel aktivite iznini ister. İzni telefonunuzun ayarlarından geri alabilirsiniz; mektup yazmaya ve almaya devam edebilirsiniz.",
        "Adım sayıları bize, analitik veya reklam hizmetlerine gönderilmez, reklam için kullanılmaz ve satılmaz. Paylaştığınız linkte, göndermeyi siz seçtiğiniz için, yolun uzunluğu ve o ana kadar atılan adım yer alır.",
        "İsteğe bağlı akşam hatırlatması bildirim iznini kullanır. Uygulama konum, rehber, kamera, mikrofon veya fotoğraf izni istemez.",
      ],
    },
    {
      heading: "Mektup linkleri",
      paragraphs: [
        "İlerlemenizi paylaştığınızda linkte rastgele bir mektup kimliği, sizin adınız, alıcının adı, taşıyıcı, yolun uzunluğu ve atılan adım bulunur. Mektubun metni yalnızca son “kapındayım” linkinde yer alır.",
        "Linkteki mektup şifreli değildir. Linke sahip olan herkes mektubu okuyabilir. Gönderdiğiniz bir linki geri alamayız veya silemeyiz. Linki gönderdiğiniz uygulamanın kendi kuralları geçerlidir.",
        "Mektup bilgileri linkte # işaretinden sonra yer alır. Tarayıcılar bu bölümü web sunucumuza göndermez. Gönderen canlı ilerleyişi paylaşıyorsa sayfa buradan yalnızca rastgele bir kimlik okuyup ilerleyişi sunucumuza sorar; mektup ve isimler gönderilmez. Linki açan sayfada analitik, reklam veya çerez yoktur. Her web sitesinde olduğu gibi barındırma sağlayıcımız IP adresi ve tarayıcı türü gibi teknik istek verilerini alır.",
      ],
    },
    {
      heading: "Canlı ilerleyiş (isteğe bağlı, 1.1 sürümünden itibaren)",
      paragraphs: [
        "Yoldaki bir mektubu ilk paylaştığınızda uygulama, alıcının onu canlı izleyip izleyemeyeceğini sorar. Hayır derseniz hiçbir şey gönderilmez. Kabul ederseniz, linke sahip kişinin açtığı sayfa ve uygulama mektubun ne kadar yol aldığını gösterebilsin diye, siz uygulamayı kullanırken telefonunuz sunucumuza şunları gönderir:",
      ],
      bullets: [
        "Yolun yüzde kaçını yürüdüğünüz. Adım sayısı, yolun uzunluğu ve konumunuz gönderilmez.",
        "Güncelleme saati.",
        "Yalnızca bu mektup için üretilen rastgele bir kimlik. Adınıza, cihazınıza, bir hesaba veya başka bir mektuba bağlı değildir.",
      ],
    },
    {
      heading: "Canlı ilerleyiş ne kadar saklanır",
      paragraphs: [
        "Kayıt; Ayarlar içindeki “Canlı ilerleyişi paylaş” seçeneğini kapattığınızda, mektuptan vazgeçtiğinizde veya uygulamada verilerinizi sildiğinizde silinir. Bunun için telefonun bağlantısı olmalıdır. Aksi hâlde kayıt, son güncellemeden 30 gün sonra kendiliğinden silinir. Kayıt durdukça linke sahip olan herkes ilerleyişi görebilir. Bu veriyi yalnızca ilerleyişi göstermek için kullanırız; reklam, analiz veya profil çıkarmak için kullanmayız ve satmayız.",
        "Web sitemiz Vercel üzerinde çalışır, kayıtlar Upstash’in işlettiği bir veritabanında tutulur. Birinin linkini açtığınızda sayfa veya uygulama, o mektubun ilerleyişini rastgele kimliğiyle sunucumuza sorar. Uygulama mektubu, varana kadar veya 30 gün ilerlemeyene kadar telefonunuzda hatırlar.",
      ],
    },
    {
      heading: "İsteğe bağlı reklamlar ve onay",
      paragraphs: [
        "Banner veya kendiliğinden açılan tam ekran reklam yoktur. İlk mektubunuz vardıktan sonra, isterseniz ödüllü bir reklam izleyerek bir taşıyıcıyı veya yol görünümünü tek mektup için açabilirsiniz. Plus kullanıcıları için reklam istenmez.",
        "Reklamlar kişiselleştirilmez. Uygulama Android reklam kimliğini veya iOS IDFA’yı kullanmaz ve sizi başka şirketlerin uygulama ve sitelerinde izlemez.",
      ],
      bullets: [
        "Google AdMob; IP adresini ve ondan türetilen yaklaşık konumu, reklam ve uygulamayla etkileşimleri, cihaz ve performans bilgilerini ve aynı geliştiricinin uygulamalarıyla sınırlı bir kimliği işleyebilir.",
        "Gerekli yerlerde reklam istenmeden önce Google’ın onay formu gösterilir. Seçiminizi daha sonra Ayarlar içindeki gizlilik seçeneklerinden değiştirebilirsiniz.",
      ],
    },
    {
      heading: "Plus ve satın almalar",
      paragraphs: [
        "Plus, Apple App Store veya Google Play üzerinden satılan isteğe bağlı bir aboneliktir (plus_monthly veya plus_yearly). Ödemeyi Apple veya Google işler; kart bilgileriniz bize hiçbir zaman ulaşmaz.",
        "RevenueCat satın almayı doğrular ve Plus durumunu anonim bir uygulama kullanıcı kimliğine bağlı olarak tutar. Analitik açıksa RevenueCat satın almayı bu kuruluma ait rastgele bir kimlikle Google Analytics’e de bildirir. RevenueCat mektuplarınızı, isimleri veya adımlarınızı almaz.",
      ],
    },
    {
      heading: "Verilerin başka ülkelerde işlenmesi",
      paragraphs: [
        "Google, Apple, RevenueCat, Vercel ve Upstash verileri kendi gizlilik koşullarına göre sizin ülkenizden başka ülkelerde işleyebilir.",
      ],
    },
    {
      heading: "Destek e-postası",
      paragraphs: [
        "Bize yazarsanız yanıt verebilmek için e-posta adresinizi ve mesajınızın içeriğini işleriz. Okumamızı istemiyorsanız lütfen mektup linki veya mektup metni göndermeyin.",
      ],
    },
    {
      heading: "Haklarınız ve bu politikadaki değişiklikler",
      paragraphs: [
        "Yaşadığınız yere göre verilerinize erişme, düzeltme veya sildirme, kullanımına itiraz etme, onayınızı geri çekme ve veri koruma kurumuna şikâyette bulunma hakkınız olabilir. Bu politika değişirse yeni tarih bu sayfada görünür.",
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Terms: app-specific sections                                               */
/* -------------------------------------------------------------------------- */

export const syTermsSections: Record<LegalLocale, LegalBlock[]> = {
  en: [
    {
      heading: "What the app does",
      paragraphs: [
        "Walking to You lets you write a letter that moves towards its recipient as you walk. It is not a health or medical app. Step counts come from your phone’s sensor and may differ from the steps you actually take. Watch your surroundings while you walk.",
      ],
    },
    {
      heading: "Your letters",
      paragraphs: [
        "What you write belongs to you, and you are responsible for it. Do not use the app to threaten, harass, or follow anyone against their will. You can report abuse to support@boaappstudio.com.",
        "The final link contains the letter and is not encrypted; anyone who has the link can read it. Letters are not stored on our servers, so we cannot delete or take back a link that has been sent.",
      ],
    },
    {
      heading: "Optional ads",
      paragraphs: [
        "You may choose to watch a rewarded ad to unlock one carrier or road look for a single letter. An ad may not always be available. Ads never move a letter and never give steps.",
      ],
    },
    {
      heading: "Plus subscription",
      paragraphs: [
        "Plus is an optional auto-renewing subscription, offered monthly or yearly. It includes up to 5 letters waiting in line, 10,000 and 20,000 step roads, all eight carriers, all four road themes, and no ads. The price and period are shown in the store before you confirm.",
        "Payment is charged to your Apple Account or Google Play account at confirmation of purchase. The subscription renews automatically unless you cancel at least 24 hours before the end of the current period. You can manage or cancel it in your store account settings. Deleting the app does not cancel the subscription.",
        "If Plus ends, your existing letters stay; you cannot add new ones to the queue. You can restore an active subscription with “Restore purchases”. Refunds are handled by Apple or Google Play under their terms. Nothing in these terms limits mandatory consumer rights under the law of your country.",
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
      heading: "Uygulama ne yapar",
      paragraphs: [
        "Sana Yürüyorum, siz yürüdükçe alıcısına doğru ilerleyen bir mektup yazmanızı sağlar. Sağlık veya tıp uygulaması değildir. Adım sayısı telefonunuzun sensöründen gelir ve gerçekten attığınız adımdan farklı olabilir. Yürürken çevrenize dikkat edin.",
      ],
    },
    {
      heading: "Mektuplarınız",
      paragraphs: [
        "Yazdıklarınız size aittir ve sorumluluğu sizdedir. Uygulamayı kimseyi tehdit etmek, rahatsız etmek veya istemediği hâlde takip etmek için kullanmayın. Kötüye kullanımı support@boaappstudio.com adresine bildirebilirsiniz.",
        "Son link mektubu içerir ve şifreli değildir; linke sahip olan herkes mektubu okuyabilir. Mektuplar sunucularımızda saklanmadığı için gönderilmiş bir linki silemeyiz veya geri alamayız.",
      ],
    },
    {
      heading: "İsteğe bağlı reklamlar",
      paragraphs: [
        "İsterseniz ödüllü bir reklam izleyerek bir taşıyıcıyı veya yol görünümünü tek mektup için açabilirsiniz. Reklam her zaman hazır olmayabilir. Reklamlar mektubu ilerletmez ve adım kazandırmaz.",
      ],
    },
    {
      heading: "Plus aboneliği",
      paragraphs: [
        "Plus, aylık veya yıllık sunulan, otomatik yenilenen isteğe bağlı bir aboneliktir. Sırada bekleyen en çok 5 mektup, 10.000 ve 20.000 adımlık yollar, sekiz taşıyıcının ve dört yol temasının tümü ile reklamsız kullanım içerir. Fiyat ve dönem, onaylamadan önce mağazada gösterilir.",
        "Ödeme, satın alma onayında Apple Hesabınızdan veya Google Play hesabınızdan tahsil edilir. Abonelik, mevcut dönemin bitiminden en az 24 saat önce iptal edilmedikçe otomatik olarak yenilenir. Aboneliği mağaza hesabınızın ayarlarından yönetebilir veya iptal edebilirsiniz. Uygulamayı silmek aboneliği iptal etmez.",
        "Plus biterse mevcut mektuplarınız durur; sıraya yenisini ekleyemezsiniz. Etkin bir aboneliği “Satın almaları geri yükle” ile geri yükleyebilirsiniz. İadeler kendi koşullarına göre Apple veya Google Play tarafından yürütülür. Bu koşulların hiçbir hükmü, ülkenizin hukukundan doğan zorunlu tüketici haklarınızı sınırlamaz.",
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

export const syTermsPrivacyNote: Record<LegalLocale, string> = {
  en: "For Walking to You, your letters and steps stay on your phone and there is no account. A letter leaves your phone only inside a link you choose to send. If you allow live progress, only a percentage, a time, and a random ID are sent to our server. Optional rewarded ads are provided by Google AdMob, and Plus purchases are billed by Apple or Google Play and validated with RevenueCat.",
  tr: "Sana Yürüyorum’da mektuplarınız ve adımlarınız telefonunuzda kalır ve hesap yoktur. Mektup, telefonunuzdan yalnızca göndermeyi seçtiğiniz linkin içinde çıkar. Canlı ilerleyişe izin verirseniz sunucumuza yalnızca bir yüzde, bir saat ve rastgele bir kimlik gider. İsteğe bağlı ödüllü reklamlar Google AdMob tarafından sunulur; Plus satın almaları Apple veya Google Play tarafından faturalandırılır ve RevenueCat ile doğrulanır.",
};

/* -------------------------------------------------------------------------- */
/* Delete-data page                                                           */
/* -------------------------------------------------------------------------- */

export const syDeleteDataDocs: Record<LegalLocale, LegalDoc> = {
  en: {
    title: "Delete your data — Walking to You",
    summary:
      "Walking to You (Sana Yürüyorum) by Boa Apps Studio has no account and no letter server. This page explains how to delete the data on your phone, and how to ask us to delete records held by our service providers.",
    updatedLabel: `Last updated: ${syLastUpdated.en}`,
    sections: [
      {
        heading: "1. Delete everything on your phone",
        paragraphs: [
          "In the app, open Settings > Delete my data > Delete everything. Letters, names, steps, and settings on this phone are deleted immediately. This cannot be undone. If you shared live progress, the app also deletes those records from our server; without a connection they delete themselves 30 days after their last update.",
          "Uninstalling the app also deletes its data from the phone. If you use iPhone backups, an older backup can still contain a copy; you can manage backups in your Apple settings.",
        ],
      },
      {
        heading: "2. Links you have sent",
        paragraphs: [
          "A letter link stays in the chat where you sent it and keeps working. Letters are not on our server, so we cannot delete a link. You can delete the message in the chat app, if that app allows it.",
        ],
      },
      {
        heading: "3. Analytics, crash, and advertising records",
        paragraphs: [
          "These records do not contain your name, letters, or step counts. You can ask us to delete them by email. Because they are not linked to an account, we may not be able to identify which records are yours.",
        ],
      },
      {
        heading: "4. Purchase records",
        bullets: [
          "Deleting your data or the app does not cancel a subscription. Cancel Plus in your App Store or Google Play account.",
          "If you bought Plus, RevenueCat keeps a purchase record linked to an anonymous app user ID. To ask for its deletion, email us and include the order number from your store receipt if possible.",
          "Apple and Google keep your store purchase history under their own rules.",
        ],
      },
      {
        heading: "5. How to contact us",
        paragraphs: [
          "Email support@boaappstudio.com with the subject “Walking to You data deletion”. Tell us your platform (iOS or Android) and what you want deleted. We aim to respond within 30 days.",
        ],
      },
    ],
  },
  tr: {
    title: "Verilerinizi silin — Sana Yürüyorum",
    summary:
      "Boa Apps Studio’nun Sana Yürüyorum (Walking to You) uygulamasında hesap ve mektup sunucusu yoktur. Bu sayfa telefonunuzdaki verileri nasıl sileceğinizi ve hizmet sağlayıcılarımızdaki kayıtların silinmesini nasıl isteyeceğinizi açıklar.",
    updatedLabel: `Son güncelleme: ${syLastUpdated.tr}`,
    sections: [
      {
        heading: "1. Telefonunuzdaki her şeyi silin",
        paragraphs: [
          "Uygulamada Ayarlar > Verilerimi sil > Her şeyi sil yolunu izleyin. Bu telefondaki mektuplar, isimler, adımlar ve ayarlar hemen silinir. Bu işlem geri alınamaz. Canlı ilerleyiş paylaştıysanız uygulama bu kayıtları sunucumuzdan da siler; bağlantı yoksa kayıtlar son güncellemeden 30 gün sonra kendiliğinden silinir.",
          "Uygulamayı kaldırmak da telefondaki verilerini siler. iPhone yedeği kullanıyorsanız eski bir yedekte kopya kalabilir; yedekleri Apple ayarlarınızdan yönetebilirsiniz.",
        ],
      },
      {
        heading: "2. Gönderdiğiniz linkler",
        paragraphs: [
          "Mektup linki, gönderdiğiniz sohbette durur ve çalışmaya devam eder. Mektuplar sunucumuzda olmadığı için linki biz silemeyiz. Sohbet uygulaması izin veriyorsa mesajı oradan silebilirsiniz.",
        ],
      },
      {
        heading: "3. Analitik, çökme ve reklam kayıtları",
        paragraphs: [
          "Bu kayıtlarda adınız, mektuplarınız veya adım sayılarınız yoktur. Silinmelerini e-posta ile isteyebilirsiniz. Bir hesaba bağlı olmadıkları için hangi kayıtların size ait olduğunu belirleyemeyebiliriz.",
        ],
      },
      {
        heading: "4. Satın alma kayıtları",
        bullets: [
          "Verilerinizi veya uygulamayı silmek aboneliği iptal etmez. Plus’ı App Store veya Google Play hesabınızdan iptal edin.",
          "Plus satın aldıysanız RevenueCat, anonim bir uygulama kullanıcı kimliğine bağlı bir satın alma kaydı tutar. Silinmesini istemek için mümkünse mağaza makbuzunuzdaki sipariş numarasını ekleyerek bize yazın.",
          "Apple ve Google, mağaza satın alma geçmişinizi kendi kurallarına göre saklar.",
        ],
      },
      {
        heading: "5. Bize nasıl ulaşırsınız",
        paragraphs: [
          "Konu satırına «Sana Yürüyorum veri silme» yazarak support@boaappstudio.com adresine e-posta gönderin. Platformunuzu (iOS veya Android) ve silinmesini istediğiniz veriyi belirtin. 30 gün içinde yanıt vermeyi amaçlarız.",
        ],
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/* Support page                                                               */
/* -------------------------------------------------------------------------- */

export const sySupportDocs: Record<LegalLocale, LegalDoc> = {
  en: {
    title: "Walking to You support",
    summary:
      "Help with letters, step counting, links, and Plus in Walking to You (Sana Yürüyorum). There is no in-app account; email is the support channel.",
    updatedLabel: `Last updated: ${syLastUpdated.en}`,
    sections: [
      {
        heading: "How to reach us",
        paragraphs: [
          "Email support@boaappstudio.com with the subject “Walking to You support”. We aim to reply within 24–48 hours on business days. Please include your phone model, iOS or Android version, and a short description of the problem.",
        ],
      },
      {
        heading: "My steps are not moving the letter",
        bullets: [
          "Check that the app has the motion and fitness permission (iPhone) or the physical activity permission (Android) in your phone’s settings.",
          "Open the app after your walk. Progress is updated when the app is open.",
          "Only the steps counted by this phone are used. Steps from a watch are not included.",
          "Phones keep step history for a limited time, so open the app at least once a week while a letter is on the road.",
        ],
      },
      {
        heading: "A letter link does not open",
        paragraphs: [
          "Links open in a normal browser and the recipient does not need the app. If the page says that the link cannot be read, part of it was probably cut off. Ask the sender to share it again and copy the whole link.",
        ],
      },
      {
        heading: "Plus and purchases",
        paragraphs: [
          "If Plus does not appear after a purchase or a new installation, use “Restore purchases” on the Plus screen. Cancel the subscription or request a refund in your App Store or Google Play account.",
        ],
      },
      {
        heading: "Report abuse",
        paragraphs: [
          "If you received a letter that threatens or harasses you, email support@boaappstudio.com. We do not store letters, so please tell us what happened. If you are in danger, contact your local emergency services.",
        ],
      },
    ],
  },
  tr: {
    title: "Sana Yürüyorum destek",
    summary:
      "Sana Yürüyorum (Walking to You) uygulamasında mektuplar, adım sayımı, linkler ve Plus için yardım. Uygulama içi hesap yoktur; destek kanalı e-postadır.",
    updatedLabel: `Son güncelleme: ${syLastUpdated.tr}`,
    sections: [
      {
        heading: "Bize nasıl ulaşabilirsiniz",
        paragraphs: [
          "Konu satırına «Sana Yürüyorum destek» yazarak support@boaappstudio.com adresine e-posta gönderin. İş günlerinde 24–48 saat içinde yanıtlamayı amaçlarız. Lütfen telefon modelinizi, iOS veya Android sürümünüzü ve sorunun kısa bir açıklamasını ekleyin.",
        ],
      },
      {
        heading: "Adımlarım mektubu ilerletmiyor",
        bullets: [
          "Telefonunuzun ayarlarında uygulamanın hareket ve fitness (iPhone) veya fiziksel aktivite (Android) izninin açık olduğunu kontrol edin.",
          "Yürüyüşten sonra uygulamayı açın. İlerleme, uygulama açıkken güncellenir.",
          "Yalnızca bu telefonun saydığı adımlar kullanılır. Saatteki adımlar dahil değildir.",
          "Telefonlar adım geçmişini sınırlı süre saklar. Yolda mektup varken uygulamayı haftada en az bir kez açın.",
        ],
      },
      {
        heading: "Mektup linki açılmıyor",
        paragraphs: [
          "Linkler normal bir tarayıcıda açılır ve alıcının uygulamayı kurması gerekmez. Sayfa linkin okunamadığını söylüyorsa linkin bir bölümü büyük olasılıkla kesilmiştir. Gönderenden yeniden paylaşmasını isteyin ve linkin tamamını kopyalayın.",
        ],
      },
      {
        heading: "Plus ve satın almalar",
        paragraphs: [
          "Satın alma veya yeni kurulumdan sonra Plus görünmezse Plus ekranındaki “Satın almaları geri yükle” seçeneğini kullanın. Aboneliği iptal etmek veya iade istemek için App Store veya Google Play hesabınızı kullanın.",
        ],
      },
      {
        heading: "Kötüye kullanım bildirme",
        paragraphs: [
          "Sizi tehdit eden veya rahatsız eden bir mektup aldıysanız support@boaappstudio.com adresine yazın. Mektupları saklamadığımız için lütfen ne olduğunu anlatın. Tehlikedeyseniz bulunduğunuz yerin acil yardım hattını arayın.",
        ],
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/* Turkish landing page overrides                                             */
/* -------------------------------------------------------------------------- */

export const syTr: Partial<AppData> = {
  name: "Sana Yürüyorum",
  tagline: "Mektubunu ona yürüyerek götür.",
  description:
    "Sevdiğin birine kısa bir mektup yaz. Mektubun, sen yürüdükçe onun kapısına doğru ilerler. Varınca bir link gönderirsin; o da kapıyı tarayıcısında açıp mektubunu okur. Uygulama kurması gerekmez.",
  screenshots: [
    "/screenshots/sanayuruyorum/tr/1.webp",
    "/screenshots/sanayuruyorum/tr/2.webp",
    "/screenshots/sanayuruyorum/tr/3.webp",
  ],
  screenshotAlts: [
    "Yol ekranı: Zeynep’in kapısına 1.200 adım kaldı, mektup yolda.",
    "Alıcının tarayıcısındaki sayfa: Ali kapında, Kapıyı aç düğmesi.",
    "Alıcının tarayıcısındaki sayfa: kapı açıldı ve mektup okunuyor.",
  ],
  monetization: "Ücretsiz • isteğe bağlı Plus",
  monetizationNote:
    "Uygulama ücretsizdir. İsteğe bağlı Plus aboneliği uzun yolları, bütün taşıyıcıları, bütün yol temalarını ve mektup sırasını açar. Banner veya kendiliğinden açılan reklam yoktur.",
  adNote:
    "İstersen ödüllü bir reklam izleyip bir taşıyıcıyı veya yol görünümünü tek mektup için açabilirsin. Reklamlar kişiselleştirilmez, adım kazandırmaz ve Plus kullanıcılarına gösterilmez.",
  features: [
    "Sen yürüdükçe ilerleyen mektuplar",
    "2.000 veya 5.000 adımlık yollar",
    "Yola çıkınca, yarı yolda ve varınca paylaşılan linkler",
    "Alıcı mektubu tarayıcısında açar, uygulama gerekmez",
    "Haftalık ve aylık adım istatistikleri, günlük hedef",
    "Ana ekran widget’ı ve isteğe bağlı akşam hatırlatması",
    "Hesap yok; mektuplar ve adımlar telefonunda kalır",
    "İsteğe bağlı Plus: 10.000 ve 20.000 adımlık yollar, sekiz taşıyıcı, dört yol teması, sırada 5 mektup",
  ],
  lastUpdated: syLastUpdated.tr,
  collectionLimits:
    "Mektuplarınız, isimler, adımlarınız ve ayarlarınız telefonunuzda saklanır ve Boa Apps Studio’ya gönderilmez. Canlı ilerleyişe izin verirseniz yalnızca bir yüzde, bir saat ve rastgele bir kimlik gönderilir. Hesap ve mektup sunucusu yoktur. Uygulama konum, rehber, kamera, mikrofon veya fotoğraf erişimi istemez.",
  dataUsageNote:
    "Mektupların ve adımların telefonunda kalır; hesap yoktur. Mektup yalnızca senin gönderdiğin linkin içinde paylaşılır. Kullanım istatistikleri ve çökme kayıtları için Google Firebase, isteğe bağlı reklamlar için Google AdMob, Plus için RevenueCat kullanılır.",
  advertisingIntro:
    "Reklam yalnızca siz izlemeyi seçerseniz gösterilir ve kişiselleştirilmez. Uygulamayı geliştirmek için Google analitik ve çökme kaydı hizmetlerini kullanırız. İsimler, mektuplar, linkler ve adım sayıları bu hizmetlere gönderilmez.",
  advertisingServices: [
    {
      name: "Google AdMob",
      description:
        "Yalnızca izlemeyi seçtiğinizde ödüllü reklam göstermek için kullanılır. AdMob; IP adresini ve ondan türetilen yaklaşık konumu, reklam ve uygulamayla etkileşimleri, cihaz ve performans bilgilerini ve aynı geliştiricinin uygulamalarıyla sınırlı bir kimliği reklam, analiz ve sahteciliği önleme amacıyla işleyebilir. Reklam kimliği ve IDFA kullanılmaz.",
    },
  ],
  analyticsServices: [
    {
      name: "Google Firebase Analytics",
      description:
        "Hangi ekran ve özelliklerin kullanıldığını, cihaz türü ve ülke gibi teknik bilgileri ve uygulama kurulumuna ait rastgele bir kimliği işler. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’de siz onay vermeden çalışmaz.",
    },
    {
      name: "Google Firebase Crashlytics",
      description:
        "Uygulama çökerse hatayı bulup düzeltebilmemiz için çökme kaydını, cihaz durumunu ve bir kurulum kimliğini işler.",
    },
  ],
  childrenPrivacyNote:
    "Sana Yürüyorum 13 yaşından küçük çocuklara yönelik değildir. 13 yaşından küçük çocuklardan bilerek kişisel veri toplamayız. Bir çocuğun uygulama üzerinden kişisel veri paylaştığını düşünüyorsanız bize ulaşın; verinin silinmesine yardımcı oluruz.",
  privacyHighlights: [
    {
      icon: "Smartphone",
      title: "Mektuplar telefonda kalır",
      description:
        "Mektuplarınız ve adımlarınız telefonunuzda saklanır. Mektup yalnızca sizin gönderdiğiniz linkle paylaşılır.",
      color: "emerald",
    },
    {
      icon: "Shield",
      title: "Hesap gerekmez",
      description: "Uygulama hesap oluşturmanızı veya giriş yapmanızı istemez.",
      color: "blue",
    },
    {
      icon: "CheckCircle",
      title: "Adımlar reklam için kullanılmaz",
      description:
        "Adım sayıları reklam veya analitik hizmetlerine gönderilmez ve satılmaz.",
      color: "purple",
    },
  ],
  dataCollection: [
    {
      icon: "Smartphone",
      title: "Telefonunuzdaki veriler",
      description:
        "Mektuplar, isimler, saatlik adım toplamları, günlük hedef ve ayarlar yalnızca telefonunuzda saklanır ve bize gönderilmez.",
    },
    {
      icon: "BarChart",
      title: "Kullanım istatistikleri",
      description:
        "Google Firebase Analytics ekran ve özellik kullanımını ve bir kurulum kimliğini işler. İsim, mektup, link ve adım sayısı gönderilmez.",
    },
    {
      icon: "Bug",
      title: "Çökme kayıtları",
      description:
        "Google Firebase Crashlytics çökme kayıtlarını ve cihaz durumunu işler.",
    },
    {
      icon: "Eye",
      title: "Reklam verileri",
      description:
        "Google AdMob, isteğe bağlı ödüllü reklamlar için teknik verileri ve IP adresinden türetilen yaklaşık konumu işler. Reklam kimliği kullanılmaz.",
    },
    {
      icon: "Database",
      title: "Satın almalar",
      description:
        "Plus aboneliğini Apple veya Google Play işler, RevenueCat anonim bir uygulama kullanıcı kimliğiyle doğrular. Kart bilgileriniz bize ulaşmaz.",
    },
  ],
  ogImage: "/og/sanayuruyorum-tr.jpg",
  ogImageAlt: "Ayakları olan mühürlü bir zarf ve Mektubunu yürüyerek götür yazısı.",
  faqs: [
    {
      question: "Alıcının uygulamayı kurması gerekir mi?",
      answer:
        "Hayır. Gönderdiğin link tarayıcıda açılır. Alıcı kapıyı açar ve mektubunu okur.",
    },
    {
      question: "Mektubumu başka biri okuyabilir mi?",
      answer:
        "Mektup, son linkin içinde yazılıdır ve şifreli değildir. O linke sahip olan herkes okuyabilir, bu yüzden linki yalnızca mektubu yazdığın kişiye gönder.",
    },
    {
      question: "Uygulama ücretsiz mi?",
      answer:
        "Evet. 2.000 ve 5.000 adımlık yollar ve üç taşıyıcı ücretsizdir. İsteğe bağlı Plus aboneliği uzun yolları, bütün taşıyıcıları ve temaları ve mektup sırasını açar.",
    },
    {
      question: "Reklam var mı?",
      answer:
        "Yalnızca sen izlemeyi seçersen. Ödüllü bir reklam bir taşıyıcıyı veya yol görünümünü tek mektup için açar. Kendiliğinden reklam çıkmaz.",
    },
    {
      question: "Akıllı saatimdeki adımlar sayılır mı?",
      answer: "Hayır. Yalnızca telefonunun saydığı adımlar kullanılır.",
    },
  ],
};
