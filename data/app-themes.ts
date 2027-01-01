import type { LegalLocale } from "./rollbye-legal";

type Step = { title: string; text: string };

export interface AppTheme {
  /** Short name for the boa, the tiles and the footer. */
  shortName: string;
  /** One sentence for the tile on the home page. */
  line: string;
  /** The same two in Turkish. */
  tr: { shortName: string; line: string };
  /** Tile and app page hero. */
  bg: string;
  fg: string;
  /** Text on white. */
  ink: string;
  /** Band behind the screenshots. */
  band: string;
  /** Real screens for the loop at the top of the app page. */
  loop?: {
    /** Folder of loop-1.webp, loop-2.webp and so on. `{locale}` becomes "en" or "tr". */
    folder: string;
    size: [width: number, height: number];
    /** Three or four frames. `tap` is where the finger goes, in percent from the left and the top. */
    frames: { alt: Record<LegalLocale, string>; tap?: [x: number, y: number] }[];
  };
  steps: Record<LegalLocale, [Step, Step, Step]>;
}

const fallback: AppTheme = {
  shortName: "",
  line: "",
  tr: { shortName: "", line: "" },
  bg: "#e3f5ea",
  fg: "#0a2b21",
  ink: "#0a2b21",
  band: "#0b5d43",
  steps: undefined as never,
};

export const appThemes: Record<string, AppTheme> = {
  fakeincomingcall: {
    shortName: "Fake Call",
    line: "Pick a caller, set the time, and let your phone ring. Then get up and leave.",
    tr: { shortName: "Sahte Arama", line: "Arayanı seç, zamanı ayarla, telefonun çalsın. Sonra kalk ve git." },
    bg: "#bff0d6",
    fg: "#0c1340",
    ink: "#0c1340",
    band: "#0c1340",
    loop: {
      folder: "/screenshots/fake-incoming-call/{locale}",
      size: [500, 1085],
      frames: [
        { alt: { en: "Choose who calls.", tr: "Kimin arayacağını seç." } },
        { tap: [50, 32], alt: { en: "Tap Call now.", tr: "Şimdi ara düğmesine dokun." } },
        { tap: [73, 88], alt: { en: "The phone rings, and Mom is calling.", tr: "Telefon çalıyor, annen arıyor." } },
        { alt: { en: "The call is answered.", tr: "Arama açıldı." } },
      ],
    },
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
    tr: { shortName: "Rollbye", line: "Fotoğraflarını ay ay temizle. Sağa kaydırınca kalır, sola kaydırınca Silme Kutusu’na girer." },
    bg: "#3d5afe",
    fg: "#ffffff",
    ink: "#101a5c",
    band: "#dde3ff",
    loop: {
      folder: "/screenshots/rollbye/{locale}",
      size: [500, 1000],
      frames: [
        { tap: [50, 62], alt: { en: "The library, with a button to continue with March.", tr: "Kitaplık ve marta devam düğmesi." } },
        { alt: { en: "A photo is swiped left to delete it.", tr: "Bir fotoğraf silmek için sola kaydırılıyor." } },
        { tap: [50, 51], alt: { en: "The month is done: 7 to keep, 4 to delete.", tr: "Ay bitti: 7 fotoğraf kalıyor, 4 fotoğraf siliniyor." } },
        { tap: [50, 92], alt: { en: "The Delete Box asks before anything is deleted.", tr: "Silme Kutusu silmeden önce soruyor." } },
      ],
    },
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
    tr: { shortName: "Çengel Bulmaca", line: "Gazetedeki çengel bulmaca telefonunda. Elle hazırlanmış 123 bulmaca." },
    bg: "#0f6b5c",
    fg: "#ffffff",
    ink: "#0b3a33",
    band: "#f5d76e",
    loop: {
      folder: "/screenshots/cengel-bulmaca/tr",
      size: [500, 1040],
      frames: [
        { tap: [27, 49], alt: { en: "The puzzle of the day.", tr: "Günün bulmacası." } },
        { alt: { en: "A crossword page, half solved.", tr: "Yarısı çözülmüş bir bulmaca sayfası." } },
        { alt: { en: "Zoomed in, the clues are easy to read.", tr: "Yakınlaşınca sorular rahat okunuyor." } },
        { alt: { en: "The path from puzzle to puzzle.", tr: "Bulmacadan bulmacaya giden yol." } },
      ],
    },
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
    tr: { shortName: "Sana Yürüyorum", line: "Sevdiğin birine kısa bir mektup yaz. Sen yürüdükçe onun kapısına yaklaşır." },
    bg: "#1d5663",
    fg: "#ffffff",
    ink: "#12343d",
    band: "#f7a877",
    loop: {
      folder: "/screenshots/sanayuruyorum/{locale}",
      size: [560, 995],
      frames: [
        { alt: { en: "The letter is on the road, 1,200 steps from the door.", tr: "Mektup yolda, kapıya 1.200 adım kaldı." } },
        { tap: [50, 89], alt: { en: "The letter is at the door.", tr: "Mektup kapıda." } },
        { alt: { en: "The door is open and the letter is read.", tr: "Kapı açıldı, mektup okunuyor." } },
      ],
    },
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
  ciltara: {
    shortName: "Ciltara",
    line: "Take one photo of your shelf and see your own books on your phone.",
    tr: { shortName: "Ciltara", line: "Rafının tek fotoğrafını çek, kendi kitaplarını telefonunda gör." },
    bg: "#12302b",
    fg: "#ffffff",
    ink: "#12302b",
    band: "#c9d9d2",
    loop: {
      folder: "/screenshots/ciltara/{locale}",
      size: [500, 1056],
      frames: [
        { tap: [87, 93], alt: { en: "A photo of a shelf, with each of the 12 books outlined.", tr: "Raf fotoğrafı, bulunan 12 kitabın her biri çizgiyle çevrili." } },
        { tap: [68, 34], alt: { en: "The same books on the shelf in the app. One place is empty, with the name of the person who has the book.", tr: "Aynı kitaplar uygulamadaki rafta. Birinin yeri boş, kitabın kimde olduğu yazıyor." } },
        { alt: { en: "The page of the lent book, with a button to remind kindly.", tr: "Ödünç verilen kitabın sayfası, kibarca hatırlatma düğmesiyle." } },
        { alt: { en: "The reading timer and the page number.", tr: "Okuma süresi ve kalınan sayfa." } },
      ],
    },
    steps: {
      en: [
        { title: "Take a photo of your shelf", text: "Or choose one you already have." },
        { title: "Check the books", text: "Each book it finds gets an outline. Add the one it missed." },
        { title: "Ask: do I have it?", text: "Look up an author or a title, at home or in a bookshop." },
      ],
      tr: [
        { title: "Rafının fotoğrafını çek", text: "Ya da galerinden bir fotoğraf seç." },
        { title: "Kitapları kontrol et", text: "Bulduğu her kitap çizgiyle çevrilir. Kaçırdığını sen eklersin." },
        { title: "Sor: bende var mı?", text: "Yazarı ya da kitabı ara, evde de kitapçıda da." },
      ],
    },
  },
  glowcrew: {
    shortName: "Glowcrew",
    line: "A game where you draw neon with your finger to catch ghosts and light the street again.",
    tr: { shortName: "Glowcrew", line: "Parmağınla neon çizip hayaletleri yakaladığın, sokağın ışıklarını geri getirdiğin oyun." },
    bg: "#9fe8cf",
    fg: "#12332f",
    ink: "#12332f",
    band: "#9fe8cf",
    loop: {
      folder: "/screenshots/glowcrew/{locale}",
      size: [500, 1087],
      frames: [
        { alt: { en: "A neon loop closes around the ghosts.", tr: "Parmak hayaletlerin çevresine çember çizmeye başlıyor." } },
        { tap: [50, 82], alt: { en: "A neon star is drawn. Tap Hang the sign.", tr: "Neon bir yıldız çizildi. Tabelayı as düğmesine dokunuluyor." } },
        { tap: [30, 97], alt: { en: "The crew and the neon fight a boss in Tokyo.", tr: "Ekip ve neon, Tokyo’da bir patronla savaşıyor." } },
        { alt: { en: "The crew of five and their levels.", tr: "Beş kişilik ekip ve seviyeleri." } },
      ],
    },
    steps: {
      en: [
        { title: "Circle the ghosts", text: "Draw a loop with your finger. Every ghost inside it bursts." },
        { title: "Draw your own sign", text: "A star, a letter, a cat. Whatever you draw fights for you." },
        { title: "Put the phone down", text: "Your crew keeps working. The tips are waiting when you come back." },
      ],
      tr: [
        { title: "Hayaletleri çembere al", text: "Parmağınla çevrelerine bir çember çiz. İçinde kalan hepsi patlar." },
        { title: "Kendi tabelanı çiz", text: "Yıldız, harf, kedi. Ne çizersen senin için savaşır." },
        { title: "Telefonu bırak", text: "Ekibin çalışmaya devam eder. Döndüğünde bahşişler seni bekler." },
      ],
    },
  },
  kasetro: {
    shortName: "Kasetro",
    line: "Turns your Android home screen into a cassette player. Your apps become small tapes.",
    tr: { shortName: "Kasetro", line: "Android telefonunun ana ekranını kasetçalara çevirir. Uygulamaların küçük kasetler olur." },
    bg: "#ce3427",
    fg: "#ffffff",
    ink: "#3a0f0a",
    band: "#fbe0b8",
    loop: {
      folder: "/screenshots/kasetro/{locale}",
      size: [500, 1118],
      frames: [
        { tap: [36, 77], alt: { en: "The home screen as a cassette player, with apps as small tapes.", tr: "Kasetçalar olmuş ana ekran, uygulamalar küçük kasetler." } },
        { alt: { en: "A mixtape with six apps on it.", tr: "İçinde altı uygulama olan bir karma kaset." } },
        { alt: { en: "Choosing another cassette.", tr: "Başka bir kaset seçiliyor." } },
        { alt: { en: "The bedside clock while the phone charges.", tr: "Telefon şarj olurken başucu saati." } },
      ],
    },
    steps: {
      en: [
        { title: "Make it your home screen", text: "Your apps line up as small tapes." },
        { title: "Press play", text: "The keys on the player control your music app." },
        { title: "Change the look", text: "Switch colors and cassettes. One button brings your old home screen back." },
      ],
      tr: [
        { title: "Ana ekranın yap", text: "Uygulamaların küçük kasetler olarak dizilir." },
        { title: "Oynat tuşuna bas", text: "Kasetçaların tuşları müzik uygulamanı yönetir." },
        { title: "Görünümü değiştir", text: "Rengi ve kaseti değiştir. Tek tuşla eski ana ekranına dönersin." },
      ],
    },
  },
  outdex: {
    shortName: "Outdex",
    line: "Locks the app that swallows your time. To open it, find something small around you and snap it.",
    tr: { shortName: "Outdex", line: "Zamanını yiyen uygulamayı kilitler. Açmak için çevrende küçük bir şey bulup fotoğrafını çekersin." },
    bg: "#ffc21a",
    fg: "#16164a",
    ink: "#16164a",
    band: "#2b39e0",
    loop: {
      folder: "/screenshots/outdex/{locale}",
      size: [560, 1088],
      frames: [
        { tap: [50, 91], alt: { en: "The app is locked: it is one sticker away.", tr: "Uygulama kilitli: bir çıkartma uzakta." } },
        { tap: [50, 96], alt: { en: "The quest: find a flower.", tr: "Görev: bir çiçek bul." } },
        { alt: { en: "The flower is found and becomes a sticker.", tr: "Çiçek bulundu ve çıkartma oldu." } },
        { alt: { en: "The sticker is in the album.", tr: "Çıkartma albümde." } },
      ],
    },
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
    tr: { shortName: "Dozelump", line: "İçinde uykucu bir yaratık yaşayan çalar saat. Sabah onu uyandırırsın, sana rüyasını anlatır." },
    bg: "#ffdf80",
    fg: "#33224f",
    ink: "#33224f",
    band: "#46367f",
    loop: {
      folder: "/screenshots/lumpalarm/{locale}",
      size: [560, 950],
      frames: [
        { alt: { en: "Good night: Lump is already asleep.", tr: "İyi geceler: Lump çoktan uyudu." } },
        { alt: { en: "At 7:30 the alarm rings, and Lump is still asleep.", tr: "Saat 07:30, alarm çalıyor ve Lump hâlâ uyuyor." } },
        { alt: { en: "Call out, and one ear moves.", tr: "Seslenince bir kulağı kıpırdıyor." } },
        { alt: { en: "Lump is awake and tells its dream.", tr: "Lump uyandı ve rüyasını anlatıyor." } },
      ],
    },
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
  return monetization.replace(/\s*•\s*/g, ", ").replace(", Ad-", ", ad-").replace(", Reklam", ", reklam");
}

/** Short name and line in the language of the page. */
export function appWords(id: string, locale: LegalLocale): { shortName: string; line: string } {
  const theme = appTheme(id);
  return locale === "tr" ? theme.tr : theme;
}

export function hasLink(url?: string): url is string {
  return Boolean(url && url !== "#");
}
