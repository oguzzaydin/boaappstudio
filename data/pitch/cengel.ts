import type { AppPitch } from "@/data/app-pitch";
import type { LegalLocale } from "@/data/rollbye-legal";

export const cengelPitch: Record<LegalLocale, AppPitch> = {
  en: {
    headline: "The Turkish newspaper crossword, on your phone",
    lead: "Çengel Bulmaca is the crossword with the clues inside the grid, the kind Turkish newspapers print. There are 123 puzzles made by hand, and a puzzle of the day. The clues and the answers are in Turkish.",
    facts: [
      "Free",
      "123 puzzles",
      "No account",
      "Works offline"
    ],
    tryIt: "Try a small one on this phone. The clues are in Turkish.",
    why: "Why Çengel Bulmaca",
    reasons: [
      { title: "Real newspaper pages", text: "Easy, Medium, and Hard pages, as big as the ones in the paper." },
      { title: "You can read the clues", text: "Zoom in, and the clue is large. An arrow shows which way the word goes." },
      { title: "There is a new one every day", text: "Solve the puzzle of the day and keep your streak going." },
      { title: "It can look like pen on paper", text: "Choose the handwriting font, or the dark theme for the evening." }
    ],
    goodTitle: "Who it is for",
    good: [
      "You grew up with the crossword on the back page",
      "You are learning Turkish and want new words",
      "You want something calm for a coffee or a bus ride"
    ],
    notTitle: "Who it is not for",
    notFor: [
      "You do not read Turkish: there are no puzzles in other languages",
      "You want to play against other people",
      "You have an iPhone: that version is not out yet"
    ],
    questions: [
      {
        title: "Using it",
        known: [4, 0],
        more: [
          { question: "What if I get stuck?", answer: "Take a hint. You choose to watch a short ad for it, or you get hints without limit with Pro." }
        ]
      },
      {
        title: "Price",
        known: [1, 2],
        more: [
          { question: "How do I cancel Pro?", answer: "The yearly subscription ends when you cancel it in your store account, at least 24 hours before it renews. The lifetime unlock does not renew." }
        ]
      },
      {
        title: "Your data",
        known: [3],
        more: [
          { question: "What do you collect?", answer: "Your progress stays on your phone. Google AdMob is used for the hint ads, and RevenueCat validates Pro." },
          { question: "How do I delete everything?", answer: "Uninstall the game. Your progress is only on your phone, so it is deleted with it." }
        ]
      }
    ]
  },
  tr: {
    headline: "Gazetedeki çengel bulmaca, artık telefonunda",
    lead: "Soruları karelerin içinde olan, gazetelerin arka sayfasındaki o bulmaca. Elle hazırlanmış 123 bulmaca ve her gün bir günün bulmacası var.",
    facts: [
      "Ücretsiz",
      "123 bulmaca",
      "Hesap yok",
      "İnternetsiz çalışır"
    ],
    tryIt: "Bu telefonda küçük bir tanesini çöz.",
    why: "Neden Çengel Bulmaca?",
    reasons: [
      { title: "Gerçek gazete sayfaları", text: "Kolay, orta ve zor sayfalar, gazetedekiler kadar büyük." },
      { title: "Soruları rahat okursun", text: "Yakınlaşınca soru büyür. Ok, kelimenin yönünü gösterir." },
      { title: "Her gün yenisi var", text: "Günün bulmacasını çöz, serini sürdür." },
      { title: "Kâğıda yazılmış gibi olur", text: "İstersen el yazısını seç, akşamları koyu temaya geç." }
    ],
    goodTitle: "Kimler için?",
    good: [
      "Arka sayfadaki bulmacayla büyüyenler",
      "Yeni kelimeler öğrenmek isteyenler",
      "Kahve ya da otobüs yolu için sakin bir şey arayanlar"
    ],
    notTitle: "Kimler için değil?",
    notFor: [
      "Başka dilde bulmaca arayanlar: bütün bulmacalar Türkçe",
      "Başkalarına karşı yarışmak isteyenler",
      "iPhone kullananlar: o sürüm henüz çıkmadı"
    ],
    questions: [
      {
        title: "Kullanım",
        known: [4, 0],
        more: [
          { question: "Takılırsam ne olur?", answer: "İpucu alırsın. Bunun için kısa bir reklam izlemeyi seçersin, Pro’da ise ipucu sınırsızdır." }
        ]
      },
      {
        title: "Ücret",
        known: [1, 2],
        more: [
          { question: "Pro’yu nasıl iptal ederim?", answer: "Yıllık aboneliği mağaza hesabından, yenilenmeden en az 24 saat önce iptal edersin. Ömür boyu açma yenilenmez." }
        ]
      },
      {
        title: "Verilerin",
        known: [3],
        more: [
          { question: "Hangi verileri topluyorsunuz?", answer: "İlerlemen telefonunda kalır. İpucu reklamları için Google AdMob kullanılır, Pro’yu RevenueCat doğrular." },
          { question: "Her şeyi nasıl silerim?", answer: "Oyunu kaldır. İlerlemen yalnızca telefonunda durduğu için onunla birlikte silinir." }
        ]
      }
    ]
  }
};
