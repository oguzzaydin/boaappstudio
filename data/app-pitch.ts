import type { LegalLocale } from "./rollbye-legal";
import { cengelPitch } from "./pitch/cengel.ts";
import { ciltaraPitch } from "./pitch/ciltara.ts";
import { dozelumpPitch } from "./pitch/dozelump.ts";
import { fakeCallPitch } from "./pitch/fake-call.ts";
import { glowcrewPitch } from "./pitch/glowcrew.ts";
import { kasetroPitch } from "./pitch/kasetro.ts";
import { rollbyePitch } from "./pitch/rollbye.ts";
import { walkingPitch } from "./pitch/walking.ts";

type QA = { question: string; answer: string };

export interface AppPitch {
  /** What the app is, in one line. The first thing on the page. */
  headline: string;
  lead: string;
  facts: string[];
  tryIt: string;
  why: string;
  reasons: { title: string; text: string }[];
  goodTitle: string;
  good: string[];
  notTitle: string;
  notFor: string[];
  /** `known` are positions in the app's own `faqs`, so those answers live in one place. */
  questions: { title: string; known: number[]; more: QA[] }[];
}

/**
 * Landing page copy. Every sentence comes from the app's description, terms, or privacy policy:
 * when one of those changes, check this file too. An app without an entry gets the older page.
 */
export const appPitch: Record<string, Record<LegalLocale, AppPitch>> = {
  fakeincomingcall: fakeCallPitch,
  rollbye: rollbyePitch,
  "cengel-bulmaca": cengelPitch,
  sanayuruyorum: walkingPitch,
  kasetro: kasetroPitch,
  lumpalarm: dozelumpPitch,
  ciltara: ciltaraPitch,
  glowcrew: glowcrewPitch,
  outdex: {
    en: {
      headline: "The app lock you open by finding things",
      lead: "Lock the app that eats your time. To open it, find something small around you, like a flower, and snap it. It opens for 10 minutes. If you change your mind and walk away, that counts too.",
      facts: ["Free to lock one app", "No ads", "No account", "Photos stay on your phone"],
      tryIt: "Try it on this phone. Nothing is recorded, and no camera opens.",
      why: "Why Outdex",
      reasons: [
        { title: "It gives you a moment to think", text: "The app does not open by itself any more. A small quest comes first, and that is time to ask if you still want to scroll." },
        { title: "You never get stuck", text: "The emergency pass opens the app for three minutes. It is always free." },
        { title: "You keep what you find", text: "Your find is cut out and becomes a sticker. There are album pages for colors, nature, home, and street." },
        { title: "You see how it is going", text: "Once a week, Outdex shows how often you walked away." },
      ],
      goodTitle: "Who it is for",
      good: ["You open the same app without thinking", "You want to scroll less, but not delete the app", "You like collecting small things"],
      notTitle: "Who it is not for",
      notFor: ["You need parental control", "You want a lock that nobody can get around", "You have an iPhone: that version is not out yet"],
      questions: [
        {
          title: "Using it",
          known: [0, 1, 3],
          more: [
            { question: "Can I get around the lock?", answer: "Yes. Outdex helps you pause. It is not parental control or a security product, and you can turn its permissions off in Android settings at any time." },
            { question: "Which permissions does it need on Android?", answer: "Usage access, to see when the app you locked is open. Display over other apps, to show the lock screen. The camera, only while you do a quest." },
            { question: "Does it work without internet?", answer: "Yes. Quests, stickers, and the album work offline." },
          ],
        },
        {
          title: "Price",
          known: [4],
          more: [
            { question: "What does Outdex Plus add?", answer: "Unlimited apps, special sets, album colors, and schedules. You can pay monthly, yearly, or once. The app shows the price before you confirm." },
            { question: "How do I cancel Plus?", answer: "In your store account, at least 24 hours before it renews. The one-time purchase does not renew." },
          ],
        },
        {
          title: "Your data",
          known: [2],
          more: [
            { question: "What do you collect?", answer: "Your photos and stickers stay on your phone. Google Firebase is used for usage statistics and crash logs, Google ML Kit recognises things on the phone, and RevenueCat validates Plus. You can turn usage statistics off in Settings." },
            { question: "How do I delete everything?", answer: "Tap “Delete all my data” in Settings, or uninstall the app." },
          ],
        },
      ],
    },
    tr: {
      headline: "Bir şey bulunca açılan uygulama kilidi",
      lead: "Zamanını yiyen uygulamayı kilitle. Açmak için çevrende küçük bir şey, mesela bir çiçek bul ve fotoğrafını çek. Uygulama 10 dakika açılır. Vazgeçip bırakırsan o da sayılır.",
      facts: ["Bir uygulamayı kilitlemek ücretsiz", "Reklam yok", "Hesap yok", "Fotoğrafların telefonunda kalır"],
      tryIt: "Bu telefonda dene. Hiçbir şey kaydedilmez, kamera açılmaz.",
      why: "Neden Outdex?",
      reasons: [
        { title: "Sana düşünecek bir an verir", text: "Uygulama artık kendiliğinden açılmaz. Önce küçük bir görev gelir, sen de gerçekten kaydırmak isteyip istemediğini düşünürsün." },
        { title: "Asla mahsur kalmazsın", text: "Acil geçiş uygulamayı üç dakikalığına açar. Her zaman ücretsizdir." },
        { title: "Bulduğun sende kalır", text: "Bulduğun şey kesilir ve çıkartma olur. Renkler, doğa, ev ve sokak için albüm sayfaları var." },
        { title: "Nasıl gittiğini görürsün", text: "Outdex haftada bir, kaç kez vazgeçtiğini gösterir." },
      ],
      goodTitle: "Kimler için?",
      good: ["Aynı uygulamayı düşünmeden açanlar", "Daha az kaydırmak isteyen ama uygulamayı silmek istemeyenler", "Küçük şeyler biriktirmeyi sevenler"],
      notTitle: "Kimler için değil?",
      notFor: ["Ebeveyn denetimi arayanlar", "Kimsenin aşamayacağı bir kilit isteyenler", "iPhone kullananlar: o sürüm henüz çıkmadı"],
      questions: [
        {
          title: "Kullanım",
          known: [0, 1, 3],
          more: [
            { question: "Kilidi aşabilir miyim?", answer: "Evet. Outdex durup düşünmene yardım eder. Ebeveyn denetimi veya güvenlik ürünü değildir; izinlerini Android ayarlarından istediğin an kapatabilirsin." },
            { question: "Android’de hangi izinleri ister?", answer: "Kilitlediğin uygulamanın açıldığını görmek için kullanım erişimi, kilit ekranını göstermek için diğer uygulamaların üzerinde görünme, bir de yalnızca görev sırasında kamera." },
            { question: "İnternetsiz çalışır mı?", answer: "Evet. Görevler, çıkartmalar ve albüm internetsiz çalışır." },
          ],
        },
        {
          title: "Ücret",
          known: [4],
          more: [
            { question: "Outdex Plus ne ekler?", answer: "Sınırsız uygulama, özel setler, albüm renkleri ve zamanlama. Aylık, yıllık veya tek seferlik ödeyebilirsin. Fiyatı onaylamadan önce uygulamada görürsün." },
            { question: "Plus’ı nasıl iptal ederim?", answer: "Mağaza hesabından, yenilenmeden en az 24 saat önce. Tek seferlik satın alma yenilenmez." },
          ],
        },
        {
          title: "Verilerin",
          known: [2],
          more: [
            { question: "Hangi verileri topluyorsunuz?", answer: "Fotoğrafların ve çıkartmaların telefonunda kalır. Google Firebase kullanım istatistikleri ve çökme kayıtları için, Google ML Kit nesneleri telefonda tanımak için, RevenueCat ise Plus doğrulaması için kullanılır. Kullanım istatistiklerini Ayarlar’dan kapatabilirsin." },
            { question: "Her şeyi nasıl silerim?", answer: "Ayarlar’da “Tüm verilerimi sil” seçeneğine dokun veya uygulamayı kaldır." },
          ],
        },
      ],
    },
  },
};
