import type { AppPitch } from "@/data/app-pitch";
import type { LegalLocale } from "@/data/rollbye-legal";

export const glowcrewPitch: Record<LegalLocale, AppPitch> = {
  en: {
    headline: "The neon you draw fights the ghosts",
    lead: "Ghosts stole the lights of the city, and the night shift wants them back. Draw a loop around the ghosts and they burst. Draw your own neon sign and it fights for you, even while you sleep.",
    facts: ["Free to play", "No ads during a fight", "No account", "Works without internet"],
    tryIt: "Try it on this phone. Draw with your finger or your mouse.",
    why: "Why Glowcrew",
    reasons: [
      { title: "You play by drawing", text: "Most idle games ask you to tap. Here your line is the weapon: the more ghosts you trap in one loop, the bigger the burst." },
      { title: "Your sign is your own", text: "Draw a star, your initial, or your cat. Short lines burn harder, long lines cover more of the street." },
      { title: "It fits a busy day", text: "Play for a minute and close it. Your crew keeps working for up to 8 hours and hands you the tips when you return." },
      { title: "There is a story to solve", text: "Someone in a tall hat walks from city to city with an old lantern. Every boss you beat gives you one more clue." },
    ],
    goodTitle: "Who it is for",
    good: ["You like games you can play with one finger", "You want to see progress even on days you barely play", "You enjoy a small mystery with your upgrades"],
    notTitle: "Who it is not for",
    notFor: ["You want to play against real people: the rivals are computers", "You want your progress on two devices at once: it stays on one phone", "You want a story without an end: this version has 15 chapters, then the streets come back harder"],
    questions: [
      {
        title: "Playing",
        known: [0, 1, 3],
        more: [
          { question: "How long is it?", answer: "The first version has 15 chapters in three cities: Mexico City, Tokyo, and Istanbul. After that the streets return, harder than before." },
          { question: "Which permissions does it need?", answer: "None that you have to give. It does not ask for your camera, location, contacts, or photos." },
        ],
      },
      {
        title: "Price",
        known: [2],
        more: [
          { question: "What can I buy?", answer: "Packs of tips, a starter pack, a longer shift while you are away (16 hours instead of 8), neon colors, a Night Ticket with a second row of rewards, and Remove ads. None of them is a subscription." },
          { question: "Are there ads?", answer: "Yes, but never in the middle of a fight. A full-screen ad can appear now and then after a boss, and one payment removes those. You can also watch a video for a reward if you want to." },
          { question: "Are there loot boxes?", answer: "Not for money. Chests are earned by playing, and no purchase contains one." },
        ],
      },
      {
        title: "Your data",
        known: [4],
        more: [
          { question: "What do you collect?", answer: "Your progress and your sign stay on your phone. Google Firebase is used for usage statistics and crash reports, RevenueCat checks purchases, and Google AdMob shows the ads. You can turn the statistics and crash reports off in the game’s settings. On iPhone, and on Android in Europe, they stay off until you agree. In Europe you are asked about ads too." },
          { question: "How do I delete everything?", answer: "Uninstall the game to delete what is on your phone. The data deletion page explains how to ask for the rest." },
        ],
      },
    ],
  },
  tr: {
    headline: "Çizdiğin neon hayaletlerle savaşır",
    lead: "Hayaletler şehrin ışıklarını çaldı, geri almak gece vardiyasının işi. Hayaletlerin çevresine bir çember çiz, patlasınlar. Kendi neon tabelanı çiz, sen uyurken bile senin için savaşsın.",
    facts: ["Ücretsiz oynanır", "Savaşın ortasında reklam yok", "Hesap yok", "İnternetsiz çalışır"],
    tryIt: "Bu telefonda dene. Parmağınla ya da farenle çiz.",
    why: "Neden Glowcrew?",
    reasons: [
      { title: "Çizerek oynarsın", text: "Bu türdeki oyunların çoğunda ekrana dokunursun. Burada silahın kendi çizgin: tek çembere ne kadar çok hayalet alırsan o kadar büyük patlar." },
      { title: "Tabelan sana özel", text: "Bir yıldız, adının baş harfi ya da kedin. Kısa çizgi daha sert yakar, uzun çizgi sokağın daha çoğunu kaplar." },
      { title: "Yoğun güne sığar", text: "Bir dakika oyna, kapat. Ekibin 8 saate kadar çalışmaya devam eder, döndüğünde bahşişleri sana verir." },
      { title: "Çözülecek bir hikâye var", text: "Uzun şapkalı biri, elinde eski bir fenerle şehir şehir geziyor. Yendiğin her patron sana bir ipucu daha verir." },
    ],
    goodTitle: "Kimler için?",
    good: ["Tek parmakla oynanan oyunları sevenler", "Az oynadığı günlerde de ilerlemek isteyenler", "Güçlenirken küçük bir gizem çözmek isteyenler"],
    notTitle: "Kimler için değil?",
    notFor: ["Gerçek kişilere karşı oynamak isteyenler: rakipler bilgisayar", "İki cihazda aynı anda ilerlemek isteyenler: ilerlemen tek telefonda durur", "Hiç bitmeyen bir hikâye arayanlar: bu sürümde 15 bölüm var, sonra sokaklar zorlaşarak geri gelir"],
    questions: [
      {
        title: "Oyun",
        known: [0, 1, 3],
        more: [
          { question: "Ne kadar uzun?", answer: "İlk sürümde üç şehirde 15 bölüm var: Meksiko, Tokyo ve İstanbul. Sonrasında sokaklar daha zor hâliyle geri gelir." },
          { question: "Hangi izinleri ister?", answer: "Vermek zorunda olduğun bir izin yok. Kameranı, konumunu, kişilerini ve fotoğraflarını istemez." },
        ],
      },
      {
        title: "Ücret",
        known: [2],
        more: [
          { question: "Neler satın alabilirim?", answer: "Bahşiş paketleri, başlangıç paketi, sen yokken daha uzun vardiya (8 yerine 16 saat), neon renkleri, ikinci bir ödül sırası açan Gece Bileti ve Reklamları kaldır. Hiçbiri abonelik değil." },
          { question: "Reklam var mı?", answer: "Var, ama savaşın ortasında çıkmaz. Patron savaşından sonra arada bir tam ekran reklam çıkabilir, tek bir ödemeyle bunları kaldırırsın. İstersen ödül için video da izleyebilirsin." },
          { question: "Şans kutusu var mı?", answer: "Parayla satılan yok. Sandıkları oynayarak kazanırsın, hiçbir satın almanın içinden sandık çıkmaz." },
        ],
      },
      {
        title: "Verilerin",
        known: [4],
        more: [
          { question: "Hangi verileri topluyorsunuz?", answer: "İlerlemen ve tabelan telefonunda kalır. Kullanım istatistikleri ve çökme raporları için Google Firebase, satın alma doğrulaması için RevenueCat, reklamlar için Google AdMob kullanılır. İstatistik ve çökme raporlarını oyunun ayarlarından kapatabilirsin. iPhone’da her yerde, Android’de ise Avrupa’da sen kabul edene kadar kapalıdır. Avrupa’da reklamlar için de önce sana sorulur." },
          { question: "Her şeyi nasıl silerim?", answer: "Telefonundakileri silmek için oyunu kaldır. Kalanların silinmesini nasıl isteyeceğin veri silme sayfasında yazar." },
        ],
      },
    ],
  },
};
