import type { AppPitch } from "@/data/app-pitch";
import type { LegalLocale } from "@/data/rollbye-legal";

export const ciltaraPitch: Record<LegalLocale, AppPitch> = {
  en: {
    headline: "Your bookshelf on your phone, from one photo",
    lead: "Take a photo of a shelf. Ciltara finds the books, cuts out each spine and lines them up on your phone. You see your own copies, with their own colors and wear.",
    facts: ["Free for up to 50 books", "No ads", "No account", "Photos stay on your phone"],
    tryIt: "Try it on this phone. No camera opens, the books are drawings.",
    why: "Why Ciltara",
    reasons: [
      { title: "You don’t type a list", text: "One photo adds a whole shelf. You check the names before the books are added." },
      { title: "You don’t buy a book twice", text: "In a bookshop, type a title or an author and see if it is already at home. It works without internet." },
      { title: "You know who has your book", text: "The gap on the shelf shows who has the book. You can set a reminder and send a kind message." },
      { title: "You see your year in books", text: "Time your reading, keep your page, and watch the books you finish grow into a stack." },
    ],
    goodTitle: "Who it is for",
    good: ["You have more books than you can remember", "You lend books and forget who has them", "You want to see your real shelf, not a list of covers"],
    notTitle: "Who it is not for",
    notFor: ["You want to read e-books: Ciltara keeps track of paper books", "You want the same shelf on two phones at once: it stays on one phone", "You want every name read without a mistake: worn or decorated spines may need typing"],
    questions: [
      {
        title: "Using it",
        known: [0, 1, 2],
        more: [
          { question: "Can I bring my list from Goodreads?", answer: "Yes. Export your list from Goodreads, choose the file in Ciltara, and pick the books that stand on your shelf. They come without a spine picture, in a cloth cover with their name on it." },
          { question: "Which permissions does it need?", answer: "None that you must give. On Android, your phone’s own camera app takes the photo. Notifications are only for reminders about lent books, and you can say no." },
        ],
      },
      {
        title: "Price",
        known: [3],
        more: [
          { question: "What does the package add?", answer: "No limit on books and bookcases, and all wall and shelf colors. It is one payment, not a subscription. The store shows the price before you confirm." },
        ],
      },
      {
        title: "Your data",
        known: [4],
        more: [
          { question: "What do you collect?", answer: "Your photos, books, notes, and the names of people you lend to stay on your phone. RevenueCat checks the package with an anonymous ID and gives us sales numbers by country." },
          { question: "How do I delete everything?", answer: "Uninstall the app. Backup files and pictures you saved somewhere else stay there." },
        ],
      },
    ],
  },
  tr: {
    headline: "Kitaplığın telefonunda, tek fotoğrafla",
    lead: "Rafının fotoğrafını çek. Ciltara kitapları bulur, her birinin sırtını keser ve telefonunda yan yana dizer. Rengiyle, yıpranmışlığıyla kendi kitaplarını görürsün.",
    facts: ["50 kitaba kadar ücretsiz", "Reklam yok", "Hesap yok", "Fotoğrafların telefonunda kalır"],
    tryIt: "Bu telefonda dene. Kamera açılmaz, kitaplar çizim.",
    why: "Neden Ciltara?",
    reasons: [
      { title: "Tek tek liste yazmazsın", text: "Bir fotoğraf bütün rafı ekler. Kitaplar eklenmeden önce adlarını sen kontrol edersin." },
      { title: "Aynı kitabı iki kez almazsın", text: "Kitapçıda kitabın ya da yazarın adını yaz, evde var mı gör. İnternetsiz çalışır." },
      { title: "Kitabın kimde, unutmazsın", text: "Raftaki boşlukta kitabın kimde olduğu yazar. Hatırlatma kurabilir, kibar bir mesaj gönderebilirsin." },
      { title: "Yılını kitap kitap görürsün", text: "Okuma süreni ölç, kaldığın sayfayı tut. Bitirdiğin kitaplar üst üste dizilir." },
    ],
    goodTitle: "Kimler için?",
    good: ["Hangi kitapları olduğunu aklında tutamayanlar", "Kitap ödünç verip kimde kaldığını unutanlar", "Kapak listesi değil, kendi rafını görmek isteyenler"],
    notTitle: "Kimler için değil?",
    notFor: ["E-kitap okumak isteyenler: Ciltara kâğıt kitapların kaydını tutar", "Aynı rafı iki telefonda birden isteyenler: rafın tek telefonda durur", "Her adın hatasız okunmasını bekleyenler: yıpranmış ya da süslü sırtlarda adı yazman gerekebilir"],
    questions: [
      {
        title: "Kullanım",
        known: [0, 1, 2],
        more: [
          { question: "Goodreads’teki listemi getirebilir miyim?", answer: "Evet. Listeni Goodreads’ten dışa aktar, dosyayı Ciltara’da seç ve rafında duran kitapları işaretle. Sırt fotoğrafı olmadan, adları yazılı bez ciltle gelirler." },
          { question: "Hangi izinleri ister?", answer: "Vermek zorunda olduğun bir izin yok. Android’de fotoğrafı telefonunun kendi kamera uygulaması çeker. Bildirim yalnızca ödünç kitap hatırlatması içindir, hayır diyebilirsin." },
        ],
      },
      {
        title: "Ücret",
        known: [3],
        more: [
          { question: "Paket ne ekler?", answer: "Kitap ve kitaplık sınırını kaldırır, bütün duvar ve raf renklerini açar. Tek ödemedir, abonelik değildir. Fiyatı onaylamadan önce mağazada görürsün." },
        ],
      },
      {
        title: "Verilerin",
        known: [4],
        more: [
          { question: "Hangi verileri topluyorsunuz?", answer: "Fotoğrafların, kitapların, notların ve ödünç verdiğin kişilerin adları telefonunda kalır. RevenueCat paketi anonim bir kimlikle doğrular ve bize ülkelere göre satış sayısını gösterir." },
          { question: "Her şeyi nasıl silerim?", answer: "Uygulamayı kaldır. Başka bir yere kaydettiğin yedek dosyaları ve resimler orada kalır." },
        ],
      },
    ],
  },
};
