import type { AppPitch } from "@/data/app-pitch";
import type { LegalLocale } from "@/data/rollbye-legal";

export const kasetroPitch: Record<LegalLocale, AppPitch> = {
  en: {
    headline: "Your home screen, now a cassette player",
    lead: "Kasetro replaces the home screen of your Android phone. Your apps become small tapes, the play key controls your music app, and the label on the big cassette shows your day.",
    facts: [
      "Free",
      "No ads on their own",
      "No account",
      "One tap back to your old screen"
    ],
    tryIt: "Try the keys on this phone.",
    why: "Why Kasetro",
    reasons: [
      { title: "You smile when you unlock your phone", text: "A cassette player instead of rows of icons." },
      { title: "The keys really work", text: "Play, pause, previous, and next control your own music app." },
      { title: "You can make it yours", text: "Change the color and the cassette, write your own label, and keep apps together on a mixtape." },
      { title: "You can always go back", text: "The first button in Settings brings your old home screen back. Your apps stay where they are." }
    ],
    goodTitle: "Who it is for",
    good: [
      "You are bored with your home screen",
      "You miss tapes, or never had one",
      "You want your music keys always at hand"
    ],
    notTitle: "Who it is not for",
    notFor: [
      "You want a music player: your own music app plays the songs",
      "You have an iPhone: it does not allow another home screen",
      "You need Android 7 or older: Kasetro runs on Android 8 and newer"
    ],
    questions: [
      {
        title: "Using it",
        known: [0, 1, 4],
        more: [
          { question: "Which permissions does it need?", answer: "None that you must give. Notification access shows the song name and counts waiting notifications. Calendar access shows today’s events on the B side. You can say no, and allow either one later." },
          { question: "Will my apps be deleted?", answer: "No. Kasetro only shows them in another way." }
        ]
      },
      {
        title: "Price",
        known: [3, 2],
        more: [
          { question: "What does the Kasetro Pack add?", answer: "The other colors and cassettes, and your own color. It is one payment, not a subscription. Google Play shows the price before you confirm." }
        ]
      },
      {
        title: "Your data",
        known: [],
        more: [
          { question: "What do you collect?", answer: "The list of your apps, your searches, song names, calendar, and label text stay on your phone. Usage statistics stay off until you say yes. Google AdMob is used only if you choose to watch a video, and RevenueCat checks for the pack." },
          { question: "How do I delete everything?", answer: "Uninstall the app. Your phone goes back to another home screen. A backup file you saved somewhere else stays there." }
        ]
      }
    ]
  },
  tr: {
    headline: "Ana ekranın artık bir kasetçalar",
    lead: "Kasetro, Android telefonunun ana ekranının yerine geçer. Uygulamaların küçük kasetler olur, çal tuşu müzik uygulamanı yönetir, büyük kasetin etiketinde günün yazar.",
    facts: [
      "Ücretsiz",
      "Kendiliğinden reklam çıkmaz",
      "Hesap yok",
      "Tek tuşla eski ekranına dönersin"
    ],
    tryIt: "Tuşları bu telefonda dene.",
    why: "Neden Kasetro?",
    reasons: [
      { title: "Telefonunu açınca gülümsersin", text: "Sıra sıra ikon yerine bir kasetçalar görürsün." },
      { title: "Tuşları gerçekten çalışır", text: "Çal, duraklat, önceki ve sonraki tuşları kendi müzik uygulamanı yönetir." },
      { title: "Kendine göre değiştirirsin", text: "Rengi ve kaseti değiştir, etikete kendi yazını yaz, uygulamalarını karma kasette topla." },
      { title: "Her zaman geri dönersin", text: "Ayarlar’daki ilk düğme eski ana ekranını getirir. Uygulamaların yerinde durur." }
    ],
    goodTitle: "Kimler için?",
    good: [
      "Ana ekranından sıkılanlar",
      "Kasetleri özleyenler ya da hiç kaseti olmayanlar",
      "Müzik tuşları hep elinin altında olsun isteyenler"
    ],
    notTitle: "Kimler için değil?",
    notFor: [
      "Müzik çalar arayanlar: şarkıyı kendi müzik uygulaman çalar",
      "iPhone kullananlar: iPhone başka bir ana ekrana izin vermez",
      "Android 7 ve altını kullananlar: Kasetro, Android 8 ve üstünde çalışır"
    ],
    questions: [
      {
        title: "Kullanım",
        known: [0, 1, 4],
        more: [
          { question: "Hangi izinleri ister?", answer: "Vermek zorunda olduğun bir izin yok. Bildirim erişimi şarkının adını gösterir ve bekleyen bildirimleri sayar. Takvim izni bugünkü etkinliklerini B yüzünde gösterir. Hayır diyebilir, sonradan izin verebilirsin." },
          { question: "Uygulamalarım silinir mi?", answer: "Hayır. Kasetro onları yalnızca başka türlü gösterir." }
        ]
      },
      {
        title: "Ücret",
        known: [3, 2],
        more: [
          { question: "Kasetro Paketi ne ekler?", answer: "Diğer renkleri, diğer kasetleri ve kendi rengini yapmayı. Tek ödemedir, abonelik değildir. Fiyatı onaylamadan önce Google Play’de görürsün." }
        ]
      },
      {
        title: "Verilerin",
        known: [],
        more: [
          { question: "Hangi verileri topluyorsunuz?", answer: "Uygulamalarının listesi, aramaların, şarkı adları, takvimin ve etiket yazın telefonunda kalır. Kullanım istatistikleri sen evet diyene kadar kapalıdır. Google AdMob yalnızca video izlemeyi seçersen kullanılır, paketi RevenueCat doğrular." },
          { question: "Her şeyi nasıl silerim?", answer: "Uygulamayı kaldır. Telefonun başka bir ana ekrana döner. Başka bir yere kaydettiğin yedek dosyası orada kalır." }
        ]
      }
    ]
  }
};
