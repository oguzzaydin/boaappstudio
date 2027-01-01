import type { LegalLocale } from "./rollbye-legal";

/** What a visitor may be looking for, by app id. An app without a line shows its name instead. */
export const needs: Record<string, Record<LegalLocale, string>> = {
  fakeincomingcall: { en: "I want to get out of here", tr: "Buradan kalkmam lazım" },
  outdex: { en: "I scroll too much", tr: "Telefonda çok kaydırıyorum" },
  rollbye: { en: "My photos are a mess", tr: "Fotoğraflarım çok karışık" },
  lumpalarm: { en: "I can’t get up in the morning", tr: "Sabah kalkamıyorum" },
  sanayuruyorum: { en: "I miss someone", tr: "Birini özledim" },
  "cengel-bulmaca": { en: "I want a real Turkish crossword", tr: "Gazete bulmacası çözmek istiyorum" },
  kasetro: { en: "My home screen is boring", tr: "Ana ekranım çok sıkıcı" },
  glowcrew: { en: "I want a game that plays on without me", tr: "Ben yokken de süren bir oyun istiyorum" },
  ciltara: { en: "Do I already have this book?", tr: "Bu kitap bende var mıydı?" },
};

const words: Record<LegalLocale, string[]> = {
  en: "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" "),
  tr: ["sıfır", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz", "on", "on bir", "on iki", "on üç", "on dört", "on beş", "on altı", "on yedi", "on sekiz", "on dokuz", "yirmi"],
};

export function countWord(count: number, locale: LegalLocale): string {
  // "on iki" stays on one line.
  return (words[locale][count] ?? String(count)).replace(" ", "\u00a0");
}

const capital = (text: string, locale: LegalLocale) => text.charAt(0).toLocaleUpperCase(locale) + text.slice(1);

/** Every number and app name in these texts comes from the app list, so a new app changes them too. */
export function homeCopy(locale: LegalLocale, names: string[], live: number) {
  const count = names.length;
  const word = countWord(count, locale);
  const list = new Intl.ListFormat(locale).format(names);
  return {
    en: {
      title: "Boa Apps Studio – Small Android Apps with Character",
      description: `Boa Apps Studio makes small mobile apps: ${list}. Free to download, no account needed.`,
      headline: `${capital(word, locale)} little shops on Boa Street.`,
      lead: "Each shop is an app from Boa Apps Studio. Look in the window, then step inside.",
      back: "Walk left",
      forward: "Walk right",
      pause: "Pause the windows",
      play: "Play the windows",
      soon: "Coming soon",
      coming: "Coming to Google Play",
      appsTitle: "What do you need today?",
      lotTitle: "Room for the next shop",
      lotText: "Is there an app you wish you had?",
      lotLink: "Tell us",
      questionsTitle: "Questions people ask",
      about: `Boa Apps Studio is a mobile app studio with ${count} apps. ${live} of them are on Google Play today.`,
    },
    tr: {
      title: "Boa Apps Studio – Karakteri Olan Küçük Android Uygulamaları",
      description: `Boa Apps Studio küçük mobil uygulamalar yapar: ${list}. İndirmesi ücretsiz, hesap gerekmez.`,
      headline: `Boa Sokağı’nda ${word} küçük dükkân var.`,
      lead: "Her dükkân bir Boa Apps Studio uygulaması. Vitrine bak, beğendiğine gir.",
      back: "Sola yürü",
      forward: "Sağa yürü",
      pause: "Vitrinleri durdur",
      play: "Vitrinleri oynat",
      soon: "Yakında",
      coming: "Yakında Google Play’de",
      appsTitle: "Bugün neye ihtiyacın var?",
      lotTitle: "Sıradaki dükkâna yer var",
      lotText: "Keşke olsa dediğin bir uygulama var mı?",
      lotLink: "Bize yaz",
      questionsTitle: "Merak edilenler",
      about: `Boa Apps Studio, ${count} uygulaması olan bir mobil uygulama stüdyosudur. Bugün ${live} uygulama Google Play’de.`,
    },
  }[locale];
}
