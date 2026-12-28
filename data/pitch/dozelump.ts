import type { AppPitch } from "@/data/app-pitch";
import type { LegalLocale } from "@/data/rollbye-legal";

export const dozelumpPitch: Record<LegalLocale, AppPitch> = {
  en: {
    headline: "Don’t get up for an alarm. Get up for Lump.",
    lead: "Dozelump is an alarm clock with a sleepy creature in it. In the morning you wake it up, and it tells you what it dreamed. The dream is yours to keep.",
    facts: [
      "Free, with unlimited alarms",
      "No ads",
      "No account",
      "Rings on silent"
    ],
    tryIt: "Wake Lump on this phone. The microphone stays off.",
    why: "Why Dozelump",
    reasons: [
      { title: "You are awake before you know it", text: "Call out, tickle, shake the phone, or walk. By the time Lump is up, so are you." },
      { title: "There is something to get up for", text: "Every morning brings a short, strange dream. There are 60 to collect." },
      { title: "Snoozing costs a little", text: "The dream fades if you snooze. You can finish it the next morning." },
      { title: "It never holds you hostage", text: "The button that just turns the alarm off is always there, and always free." }
    ],
    goodTitle: "Who it is for",
    good: [
      "You turn the alarm off and fall asleep again",
      "Loud alarms put you in a bad mood",
      "You like small, soft creatures"
    ],
    notTitle: "Who it is not for",
    notFor: [
      "You need an alarm that cannot be turned off",
      "You need a medical or safety alarm: keep a second one for those",
      "You have an iPhone: that version is not out yet"
    ],
    questions: [
      {
        title: "Using it",
        known: [0, 1],
        more: [
          { question: "Which permissions does it need?", answer: "Alarms and notifications, so it can ring on time. The microphone, camera, and motion sensors are used only while you wake Lump, and you can refuse each one." },
          { question: "Which phones does it run on?", answer: "Phones with Android 8 or newer. The iPhone version is not out yet." }
        ]
      },
      {
        title: "Price",
        known: [4],
        more: [
          { question: "What does Plus add?", answer: "Four creatures, four room themes, and the choice of how to wake them. You can pay monthly, yearly, or once. The store shows the price before you confirm." },
          { question: "How do I cancel Plus?", answer: "In your store account, at least 24 hours before it renews. The one-time purchase does not renew." }
        ]
      },
      {
        title: "Your data",
        known: [2],
        more: [
          { question: "What do you collect?", answer: "Your alarms, wake-up times, and dreams stay on your phone. Usage statistics and crash reports are off until you agree. RevenueCat validates Plus with a random ID." },
          { question: "How do I delete everything?", answer: "Tap “Delete all my data” in Settings, or uninstall the app." }
        ]
      }
    ]
  },
  tr: {
    headline: "Alarm için değil, Lump için kalk.",
    lead: "Dozelump, içinde uykucu bir yaratık yaşayan çalar saat. Sabah onu uyandırırsın, o da sana rüyasını anlatır. Rüya senin olur.",
    facts: [
      "Ücretsiz, sınırsız alarm",
      "Reklam yok",
      "Hesap yok",
      "Sessizdeyken de çalar"
    ],
    tryIt: "Lump’ı bu telefonda uyandır. Mikrofon açılmaz.",
    why: "Neden Dozelump?",
    reasons: [
      { title: "Farkına varmadan uyanırsın", text: "Seslen, gıdıkla, telefonu salla ya da yürü. Lump kalkana kadar sen de kalkmış olursun." },
      { title: "Kalkmak için bir sebebin olur", text: "Her sabah kısa ve tuhaf bir rüya gelir. Toplanacak 60 rüya var." },
      { title: "Ertelemenin küçük bir bedeli var", text: "Ertelersen rüya solar. Ertesi sabah tamamlayabilirsin." },
      { title: "Seni rehin almaz", text: "Alarmı doğrudan kapatan düğme hep orada ve her zaman ücretsiz." }
    ],
    goodTitle: "Kimler için?",
    good: [
      "Alarmı kapatıp yeniden uyuyanlar",
      "Gürültülü alarmla güne kötü başlayanlar",
      "Küçük, yumuşak yaratıkları sevenler"
    ],
    notTitle: "Kimler için değil?",
    notFor: [
      "Kapatılamayan bir alarm arayanlar",
      "Sağlık veya güvenlik için alarm kuranlar: onlar için ikinci bir alarm da kur",
      "iPhone kullananlar: o sürüm henüz çıkmadı"
    ],
    questions: [
      {
        title: "Kullanım",
        known: [0, 1],
        more: [
          { question: "Hangi izinleri ister?", answer: "Zamanında çalabilmek için alarm ve bildirim izni. Mikrofon, kamera ve hareket sensörleri yalnızca Lump’ı uyandırırken kullanılır, her birine hayır diyebilirsin." },
          { question: "Hangi telefonlarda çalışır?", answer: "Android 8 ve üstü telefonlarda. iPhone sürümü henüz çıkmadı." }
        ]
      },
      {
        title: "Ücret",
        known: [4],
        more: [
          { question: "Plus ne ekler?", answer: "Dört yaratık, dört oda teması ve onları nasıl uyandıracağını seçme. Aylık, yıllık veya tek seferlik ödeyebilirsin. Fiyatı onaylamadan önce mağazada görürsün." },
          { question: "Plus’ı nasıl iptal ederim?", answer: "Mağaza hesabından, yenilenmeden en az 24 saat önce. Tek seferlik satın alma yenilenmez." }
        ]
      },
      {
        title: "Verilerin",
        known: [2],
        more: [
          { question: "Hangi verileri topluyorsunuz?", answer: "Alarmların, kalkış saatlerin ve rüyaların telefonunda kalır. Kullanım istatistikleri ve çökme raporları sen kabul edene kadar kapalıdır. Plus’ı RevenueCat rastgele bir kimlikle doğrular." },
          { question: "Her şeyi nasıl silerim?", answer: "Ayarlar’da “Tüm verilerimi sil” seçeneğine dokun veya uygulamayı kaldır." }
        ]
      }
    ]
  }
};
