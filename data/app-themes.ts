import type { LegalLocale } from "./rollbye-legal";

type Step = { title: string; text: string };

export interface AppTheme {
  /** Short name for the boa, the tiles and the footer. */
  shortName: string;
  /** One sentence for the tile on the home page. */
  line: string;
  /** Tile and app page hero. */
  bg: string;
  fg: string;
  /** Text on white. */
  ink: string;
  /** Band behind the screenshots. */
  band: string;
  /** Screenshot on the tile. */
  tileShot: string;
  steps: Record<LegalLocale, [Step, Step, Step]>;
}

const fallback: AppTheme = {
  shortName: "",
  line: "",
  bg: "#e3f5ea",
  fg: "#0a2b21",
  ink: "#0a2b21",
  band: "#0b5d43",
  tileShot: "",
  steps: undefined as never,
};

export const appThemes: Record<string, AppTheme> = {
  fakeincomingcall: {
    shortName: "Fake Call",
    line: "Pick a caller, set the time, and let your phone ring. Then get up and leave.",
    bg: "#bff0d6",
    fg: "#0c1340",
    ink: "#0c1340",
    band: "#0c1340",
    tileShot: "/screenshots/fake-incoming-call/1.webp",
    steps: {
      en: [
        { title: "Pick a caller", text: "Mom, Boss, Courier, or any name you type." },
        { title: "Set the time", text: "Ring now, in a few seconds, or at the time you choose." },
        { title: "Answer and leave", text: "A voice speaks when you answer. No real call is placed." },
      ],
      tr: [
        { title: "Arayanı seç", text: "Anne, patron, kurye veya kendi yazdığın bir ad." },
        { title: "Zamanı ayarla", text: "Hemen, birkaç saniye sonra veya seçtiğin saatte çalsın." },
        { title: "Aç ve kalk", text: "Açtığında bir ses konuşur. Gerçek bir arama yapılmaz." },
      ],
    },
  },
  rollbye: {
    shortName: "Rollbye",
    line: "Clean up your photos month by month. Swipe right to keep, left for the Delete Box.",
    bg: "#3d5afe",
    fg: "#ffffff",
    ink: "#101a5c",
    band: "#dde3ff",
    tileShot: "/screenshots/rollbye/2.webp",
    steps: {
      en: [
        { title: "Open a month", text: "Your photos and videos come up one month at a time." },
        { title: "Swipe", text: "Right to keep, left to add to the Delete Box." },
        { title: "Check and confirm", text: "Look through the Delete Box first. Nothing goes until you say OK." },
      ],
      tr: [
        { title: "Bir ay aç", text: "Fotoğraf ve videoların ay ay karşına gelir." },
        { title: "Kaydır", text: "Sağa kaydırınca kalır, sola kaydırınca Silme Kutusu’na girer." },
        { title: "Bak ve onayla", text: "Önce Silme Kutusu’na göz at. Sen onaylamadan hiçbir şey silinmez." },
      ],
    },
  },
  "cengel-bulmaca": {
    shortName: "Çengel Bulmaca",
    line: "The Turkish newspaper crossword on your phone. 123 puzzles made by hand.",
    bg: "#0f6b5c",
    fg: "#ffffff",
    ink: "#0b3a33",
    band: "#f5d76e",
    tileShot: "/screenshots/cengel-bulmaca/tr/2.webp",
    steps: {
      en: [
        { title: "Pick a page", text: "Easy, Medium, or Hard, at newspaper size." },
        { title: "Zoom in and solve", text: "Read the clue up close. Arrows show which way the word goes." },
        { title: "Come back tomorrow", text: "There is a puzzle of the day, and a streak to keep." },
      ],
      tr: [
        { title: "Bir sayfa seç", text: "Kolay, orta veya zor; hepsi gazete boyunda." },
        { title: "Yakınlaş ve çöz", text: "İpucunu yakından oku. Oklar kelimenin yönünü gösterir." },
        { title: "Yarın yine gel", text: "Her gün bir günün bulmacası ve sürdüreceğin bir seri var." },
      ],
    },
  },
  sanayuruyorum: {
    shortName: "Walking to You",
    line: "Write a short letter to someone you love. It moves towards their door as you walk.",
    bg: "#1d5663",
    fg: "#ffffff",
    ink: "#12343d",
    band: "#f7a877",
    tileShot: "/screenshots/sanayuruyorum/en/1.webp",
    steps: {
      en: [
        { title: "Write a letter", text: "Keep it short, and choose a road of 2,000 or 5,000 steps." },
        { title: "Walk", text: "Every step you take moves the letter towards their door." },
        { title: "Send the link", text: "They open the door in their browser and read it. No app needed." },
      ],
      tr: [
        { title: "Mektup yaz", text: "Kısa olsun. 2.000 veya 5.000 adımlık bir yol seç." },
        { title: "Yürü", text: "Attığın her adım mektubu onun kapısına yaklaştırır." },
        { title: "Bağlantıyı gönder", text: "Kapıyı tarayıcısında açıp mektubu okur. Uygulama gerekmez." },
      ],
    },
  },
  kasetro: {
    shortName: "Kasetro",
    line: "Turns your Android home screen into a cassette player. Your apps become small tapes.",
    bg: "#ce3427",
    fg: "#ffffff",
    ink: "#3a0f0a",
    band: "#fbe0b8",
    tileShot: "/screenshots/kasetro/en/1.webp",
    steps: {
      en: [
        { title: "Make it your home screen", text: "Your apps line up as small tapes." },
        { title: "Press play", text: "The radio starts, and six keys save your stations." },
        { title: "Change the look", text: "Switch colors and cassettes. One button brings your old home screen back." },
      ],
      tr: [
        { title: "Ana ekranın yap", text: "Uygulamaların küçük kasetler olarak dizilir." },
        { title: "Oynat tuşuna bas", text: "Radyo başlar, altı tuş istasyonlarını saklar." },
        { title: "Görünümü değiştir", text: "Rengi ve kaseti değiştir. Tek tuşla eski ana ekranına dönersin." },
      ],
    },
  },
  outdex: {
    shortName: "Outdex",
    line: "Locks the app that swallows your time. To open it, find something small around you and snap it.",
    bg: "#ffc21a",
    fg: "#16164a",
    ink: "#16164a",
    band: "#2b39e0",
    tileShot: "/screenshots/outdex/en/1.webp",
    steps: {
      en: [
        { title: "Lock an app", text: "Choose the app you open without thinking. Outdex comes up first." },
        { title: "Find something", text: "Do a small quest, at home or outside, and take a photo." },
        { title: "Keep the sticker", text: "Your find is cut out on the phone and goes in your album." },
      ],
      tr: [
        { title: "Bir uygulama kilitle", text: "Düşünmeden açtığın uygulamayı seç. Önce Outdex çıkar." },
        { title: "Bir şey bul", text: "Evde veya dışarıda küçük bir görev yap ve fotoğrafını çek." },
        { title: "Çıkartması kalsın", text: "Bulduğun şey telefonda kesilir ve albümüne girer." },
      ],
    },
  },
  lumpalarm: {
    shortName: "Dozelump",
    line: "An alarm clock with a sleepy creature in it. Wake it in the morning and it tells you what it dreamed.",
    bg: "#ffdf80",
    fg: "#33224f",
    ink: "#33224f",
    band: "#46367f",
    tileShot: "/screenshots/lumpalarm/en/2.webp",
    steps: {
      en: [
        { title: "Set an alarm", text: "As many as you like. They ring when the phone is on silent too." },
        { title: "Wake the creature", text: "Call it, tickle it, shake the phone, or walk. A button to just turn it off is always there." },
        { title: "Keep the dream", text: "It tells you what it dreamed. There are 60 short dreams to collect." },
      ],
      tr: [
        { title: "Alarm kur", text: "İstediğin kadar. Telefon sessizdeyken de çalar." },
        { title: "Yaratığı uyandır", text: "Seslen, gıdıkla, telefonu salla veya yürü. Alarmı doğrudan kapatan düğme hep orada." },
        { title: "Rüyası senin olsun", text: "Ne gördüğünü anlatır. Toplanacak 60 kısa rüya var." },
      ],
    },
  },
};

export function appTheme(id: string): AppTheme {
  return appThemes[id] ?? fallback;
}

/** "Free • optional Plus" reads as "Free, optional Plus". */
export function priceLine(monetization: string): string {
  return monetization.replace(/\s*•\s*/g, ", ").replace(", Ad-", ", ad-");
}

export function hasLink(url?: string): url is string {
  return Boolean(url && url !== "#");
}
