import type { AppPitch } from "@/data/app-pitch";
import type { LegalLocale } from "@/data/rollbye-legal";

export const walkingPitch: Record<LegalLocale, AppPitch> = {
  en: {
    headline: "Walk your letter to their door",
    lead: "Write a short letter to someone you love. It moves towards their door as you walk. When you arrive, you send a link, and they open the door in their browser.",
    facts: [
      "Free",
      "They need no app",
      "No account",
      "No ads on their own"
    ],
    tryIt: "Try it on this phone. Nothing is sent.",
    why: "Why Walking to You",
    reasons: [
      { title: "It says more than a message", text: "You walked 2,000 steps to bring it, and they can see that." },
      { title: "Your walk has somewhere to go", text: "The way home becomes the way to their door." },
      { title: "They have something to look forward to", text: "Send a link when you set off, halfway, and when you arrive." },
      { title: "You see how much you walk", text: "There are weekly and monthly step statistics, a daily goal, and a widget." }
    ],
    goodTitle: "Who it is for",
    good: [
      "You love someone who lives far away",
      "You want a reason to walk a little more",
      "You want to say something small in a special way"
    ],
    notTitle: "Who it is not for",
    notFor: [
      "You are in a hurry: the letter arrives when you do",
      "You need secrecy: anyone with the link can read the letter",
      "You have an iPhone: that version is not out yet"
    ],
    questions: [
      {
        title: "Using it",
        known: [0, 4],
        more: [
          { question: "Which permission does it need?", answer: "Physical activity, so the phone can count your steps. Notifications are optional, for an evening reminder. It never asks for your location." },
          { question: "What if I refuse the step permission?", answer: "You can still write and receive letters. Your letter just does not move by itself." }
        ]
      },
      {
        title: "Price",
        known: [2, 3],
        more: [
          { question: "How do I cancel Plus?", answer: "In your store account, at least 24 hours before it renews. Deleting the app does not cancel it." }
        ]
      },
      {
        title: "Your data",
        known: [1],
        more: [
          { question: "What do you collect?", answer: "Your letters, names, and steps stay on your phone. If you share live progress, our server keeps only how far along the road you are, and deletes it 30 days after the last update at the latest. Google Firebase and RevenueCat never receive your letters or names." },
          { question: "How do I delete everything?", answer: "In Settings, choose “Delete my data”, then “Delete everything”. A link you already sent cannot be taken back." }
        ]
      }
    ]
  },
  tr: {
    headline: "Mektubunu kapısına kadar yürüyerek götür",
    lead: "Sevdiğin birine kısa bir mektup yaz. Sen yürüdükçe mektup onun kapısına yaklaşır. Varınca bir link gönderirsin, o da kapıyı tarayıcısında açar.",
    facts: [
      "Ücretsiz",
      "Alıcıya uygulama gerekmez",
      "Hesap yok",
      "Kendiliğinden reklam çıkmaz"
    ],
    tryIt: "Bu telefonda dene. Hiçbir şey gönderilmez.",
    why: "Neden Sana Yürüyorum?",
    reasons: [
      { title: "Bir mesajdan fazlasını söyler", text: "Onu getirmek için 2.000 adım yürüdün ve o bunu görür." },
      { title: "Yürüyüşünün bir yönü olur", text: "Eve giden yol, onun kapısına giden yol olur." },
      { title: "Bekleyecek bir şeyi olur", text: "Yola çıkınca, yarı yolda ve varınca bir link gönderirsin." },
      { title: "Ne kadar yürüdüğünü görürsün", text: "Haftalık ve aylık adım istatistikleri, günlük hedef ve widget var." }
    ],
    goodTitle: "Kimler için?",
    good: [
      "Sevdiği uzakta olanlar",
      "Biraz daha yürümek için bir sebep arayanlar",
      "Küçük bir şeyi özel bir yoldan söylemek isteyenler"
    ],
    notTitle: "Kimler için değil?",
    notFor: [
      "Acelesi olanlar: mektup sen varınca varır",
      "Gizlilik arayanlar: linke sahip olan herkes mektubu okuyabilir",
      "iPhone kullananlar: o sürüm henüz çıkmadı"
    ],
    questions: [
      {
        title: "Kullanım",
        known: [0, 4],
        more: [
          { question: "Hangi izni ister?", answer: "Telefon adımlarını sayabilsin diye fiziksel aktivite izni. Bildirim isteğe bağlıdır, akşam hatırlatması içindir. Konumunu hiç istemez." },
          { question: "Adım iznini vermezsem ne olur?", answer: "Yine mektup yazıp alabilirsin. Mektubun yalnızca kendiliğinden ilerlemez." }
        ]
      },
      {
        title: "Ücret",
        known: [2, 3],
        more: [
          { question: "Plus’ı nasıl iptal ederim?", answer: "Mağaza hesabından, yenilenmeden en az 24 saat önce. Uygulamayı silmek aboneliği iptal etmez." }
        ]
      },
      {
        title: "Verilerin",
        known: [1],
        more: [
          { question: "Hangi verileri topluyorsunuz?", answer: "Mektupların, isimler ve adımların telefonunda kalır. Canlı ilerlemeyi paylaşırsan sunucumuzda yalnızca yolun ne kadarını aldığın durur ve en geç son güncellemeden 30 gün sonra silinir. Google Firebase ve RevenueCat mektuplarını ve isimleri hiç almaz." },
          { question: "Her şeyi nasıl silerim?", answer: "Ayarlar’da “Verilerimi sil”, sonra “Her şeyi sil” seçeneğine dokun. Daha önce gönderdiğin bir link geri alınamaz." }
        ]
      }
    ]
  }
};
