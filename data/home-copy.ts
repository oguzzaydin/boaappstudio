import type { LegalLocale } from "./rollbye-legal";

/** What a visitor may be looking for, and the app that does it. An app that is not here is not on the home page list. */
export const needs: { id: string; en: string; tr: string }[] = [
  { id: "fakeincomingcall", en: "I want to get out of here", tr: "Buradan kalkmam lazım" },
  { id: "outdex", en: "I scroll too much", tr: "Telefonda çok kaydırıyorum" },
  { id: "rollbye", en: "My photos are a mess", tr: "Fotoğraflarım çok karışık" },
  { id: "lumpalarm", en: "I can’t get up in the morning", tr: "Sabah kalkamıyorum" },
  { id: "sanayuruyorum", en: "I miss someone", tr: "Birini özledim" },
  { id: "cengel-bulmaca", en: "I want a real Turkish crossword", tr: "Gazete bulmacası çözmek istiyorum" },
  { id: "kasetro", en: "My home screen is boring", tr: "Ana ekranım çok sıkıcı" },
];

export const homeCopy: Record<
  LegalLocale,
  {
    title: string;
    description: string;
    headline: string;
    lead: string;
    hungry: string;
    full: string;
    close: string;
    phone: string;
    board: string;
    more: string;
    coming: string;
    needsTitle: string;
    questionsTitle: string;
    about: (count: number, live: number) => string;
  }
> = {
  en: {
    title: "Boa Apps Studio – Small Android Apps with Character",
    description:
      "Boa Apps Studio makes small mobile apps: Fake Call, Rollbye, Çengel Bulmaca, Walking to You, Outdex, Dozelump and Kasetro. Free to download, no account needed.",
    headline: "Feed the boa an app and try it",
    lead: "Boa Apps Studio makes small apps for your phone. Tap one: the boa swallows it, and it opens on the phone.",
    hungry: "I am hungry. Tap an app.",
    full: "I ate them all. Tap one to play again.",
    close: "Close",
    phone: "Try the app",
    board: "Our apps",
    more: "See the app page",
    coming: "Coming to Google Play",
    needsTitle: "What do you need today?",
    questionsTitle: "Questions people ask",
    about: (count, live) => `Boa Apps Studio is a mobile app studio with ${count} apps. ${live} of them are on Google Play today.`,
  },
  tr: {
    title: "Boa Apps Studio – Karakteri Olan Küçük Android Uygulamaları",
    description:
      "Boa Apps Studio küçük mobil uygulamalar yapar: Sahte Arama, Rollbye, Çengel Bulmaca, Sana Yürüyorum, Outdex, Dozelump ve Kasetro. İndirmesi ücretsiz, hesap gerekmez.",
    headline: "Boaya bir uygulama yedir, hemen dene",
    lead: "Boa Apps Studio telefonun için küçük uygulamalar yapar. Birine dokun: boa onu yutar, uygulama telefonda açılır.",
    hungry: "Acıktım. Bir uygulamaya dokun.",
    full: "Hepsini yedim. Yine denemek için birine dokun.",
    close: "Kapat",
    phone: "Uygulamayı dene",
    board: "Uygulamalarımız",
    more: "Uygulamanın sayfası",
    coming: "Yakında Google Play’de",
    needsTitle: "Bugün neye ihtiyacın var?",
    questionsTitle: "Merak edilenler",
    about: (count, live) => `Boa Apps Studio, ${count} uygulaması olan bir mobil uygulama stüdyosudur. Bugün ${live} uygulama Google Play’de.`,
  },
};
