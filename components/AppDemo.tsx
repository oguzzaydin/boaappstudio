"use client";

import Image from "next/image";
import Glowcrew from "@/components/GlowcrewDemo";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import type { LegalLocale } from "@/data/rollbye-legal";

/**
 * Small playable versions of the apps, drawn in code. Each one has the same three steps as
 * `steps` in data/app-themes.ts, so a page can show the steps next to the phone.
 * They are sketches of the real apps: nothing is recorded, sent, or saved.
 */
export type DemoProps = { locale: LegalLocale; step: number; setStep: (step: number) => void };

function Screen({ bg, fg, children, style }: { bg: string; fg: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="flex h-full flex-col gap-3 px-5 pb-10 pt-12 text-[15px] leading-snug" style={{ background: bg, color: fg, ...style }}>
      {children}
    </div>
  );
}

function Title({ children }: { children: ReactNode }) {
  return <p className="font-display text-[27px] font-extrabold leading-[1.05] tracking-tight">{children}</p>;
}

function Key({ onClick, bg, fg, children, className = "" }: { onClick: () => void; bg: string; fg: string; children: ReactNode; className?: string }) {
  return (
    <button type="button" onClick={onClick} className={`min-h-12 rounded-2xl px-4 py-3 font-semibold transition-transform active:scale-95 ${className}`} style={{ background: bg, color: fg }}>
      {children}
    </button>
  );
}

function Flower({ size = 96 }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <path d="M50 52V94M50 84C62 84 68 76 70 68" fill="none" stroke="#1d7a4a" strokeWidth="8" strokeLinecap="round" />
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse key={angle} cx="50" cy="20" rx="13" ry="16" fill="#ff8a3d" transform={`rotate(${angle} 50 38)`} />
      ))}
      <circle cx="50" cy="38" r="11" fill="#ffd23f" />
    </svg>
  );
}

function Outdex({ locale, step, setStep }: DemoProps) {
  const tr = locale === "tr";
  const [app, setApp] = useState("Scroll");
  const [miss, setMiss] = useState("");
  if (step === 0) {
    return (
      <Screen bg="#ffc21a" fg="#16164a">
        <Title>{tr ? "Hangi uygulama zamanını yiyor?" : "Which app eats your time?"}</Title>
        <p>{tr ? "Birine dokun, kilitlensin." : "Tap one to lock it."}</p>
        <div className="mt-auto grid gap-2.5">
          {["Scroll", tr ? "Kısa videolar" : "Short videos", tr ? "Alışveriş" : "Shopping"].map((name) => (
            <Key key={name} bg="#16164a" fg="#fff" className="text-left" onClick={() => { setApp(name); setMiss(""); setStep(1); }}>
              {name}
            </Key>
          ))}
        </div>
      </Screen>
    );
  }
  if (step === 1) {
    return (
      <Screen bg="#16164a" fg="#fff">
        <Title>{tr ? "Bir çiçek bul" : "Find a flower"}</Title>
        <p>{miss || (tr ? `${app} kilitli. Çiçeğe dokun, fotoğrafı çekilsin.` : `${app} is locked. Tap the flower to snap it.`)}</p>
        <div className="relative mt-auto h-[330px] overflow-hidden rounded-3xl bg-[#a9dcff]">
          <div className="absolute inset-x-0 bottom-0 h-[62%] bg-[#4fae6a]" />
          {[
            { id: "tree", x: 14, y: 40, label: tr ? "Ağaç" : "Tree", art: <svg viewBox="0 0 100 130" width="96" aria-hidden="true"><path d="M50 60V126" stroke="#7b4a2b" strokeWidth="14" /><circle cx="50" cy="42" r="40" fill="#1d7a4a" /></svg> },
            { id: "stone", x: 158, y: 150, label: tr ? "Taş" : "Stone", art: <svg viewBox="0 0 100 60" width="70" aria-hidden="true"><path d="M6 56C4 30 26 8 52 8S98 30 94 56Z" fill="#8b93a7" /></svg> },
          ].map(({ id, x, y, label, art }) => (
            <button key={id} type="button" aria-label={label} className="absolute" style={{ left: x, top: y }} onClick={() => setMiss(tr ? `Bu bir ${label.toLocaleLowerCase("tr")}. Çiçek sağ altta.` : `That is a ${label.toLowerCase()}. The flower is lower down.`)}>
              {art}
            </button>
          ))}
          <button type="button" aria-label={tr ? "Çiçek" : "Flower"} className="absolute bottom-4 right-4 rounded-2xl ring-4 ring-white" onClick={() => setStep(2)}>
            <Flower size={92} />
          </button>
        </div>
      </Screen>
    );
  }
  return (
    <Screen bg="#2b39e0" fg="#fff" style={{ backgroundImage: "url(/screenshots/outdex/en/loop-3.webp)", backgroundSize: "150% auto", backgroundPosition: "50% 0", paddingTop: 318 }}>
      <div className="-mx-5 -mb-10 flex grow flex-col gap-3 bg-[#2b39e0] px-5 pb-10 pt-4">
        <Title>{tr ? "Çiçek albümünde" : "The flower is in your album"}</Title>
        <p>{tr ? `${app} 10 dakika açık.` : `${app} is open for 10 minutes.`}</p>
        <Key bg="#ffc21a" fg="#16164a" className="mt-auto" onClick={() => { setMiss(""); setStep(0); }}>{tr ? "Baştan dene" : "Play again"}</Key>
      </div>
    </Screen>
  );
}

function FakeCall({ locale, step, setStep }: DemoProps) {
  const tr = locale === "tr";
  const faces = ["mom", "boss", "courier"].map((face) => `/shops/fake-call/${face}.webp`);
  const callers = tr ? ["Anne", "Patron", "Kurye"] : ["Mom", "Boss", "Courier"];
  const lines = tr
    ? ["Eve gelir misin? Hemen lazımsın.", "Ofise dönmen gerekiyor.", "Kapıdayım, paketiniz var."]
    : ["Can you come home? I need you now.", "I need you back at the office.", "I am at your door with a parcel."];
  const [who, setWho] = useState(0);
  const [left, setLeft] = useState(0);
  const [answered, setAnswered] = useState(false);
  useEffect(() => {
    if (left === 0) return;
    const timer = setTimeout(() => {
      setLeft(left - 1);
      if (left === 1) { setAnswered(false); setStep(2); }
    }, 1000);
    return () => clearTimeout(timer);
  }, [left, setStep]);
  if (step === 0) {
    return (
      <Screen bg="#bff0d6" fg="#0c1340">
        <Title>{tr ? "Seni kim arasın?" : "Who should call you?"}</Title>
        <div className="my-auto grid gap-4">
          {callers.map((name, index) => (
            <Key key={name} bg="#0c1340" fg="#fff" className="flex items-center gap-4 text-left text-xl" onClick={() => { setWho(index); setStep(1); }}>
              <Image src={faces[index]} alt="" width={72} height={72} className="h-[72px] w-[72px]" />
              {name}
            </Key>
          ))}
        </div>
      </Screen>
    );
  }
  if (step === 1) {
    return (
      <Screen bg="#bff0d6" fg="#0c1340">
        <Title>{tr ? `${callers[who]} ne zaman arasın?` : `When should ${callers[who]} call?`}</Title>
        <div className="my-auto grid h-40 place-items-center">
          {left > 0 ? <p className="font-display text-8xl font-extrabold" aria-live="polite">{left}</p> : <Image src={faces[who]} alt="" width={160} height={160} />}
        </div>
        <div className="mt-auto grid gap-2.5">
          <Key bg="#0c1340" fg="#fff" onClick={() => { setLeft(0); setAnswered(false); setStep(2); }}>{tr ? "Hemen" : "Now"}</Key>
          <Key bg="#fff" fg="#0c1340" onClick={() => setLeft(5)}>{tr ? "5 saniye sonra" : "In 5 seconds"}</Key>
        </div>
      </Screen>
    );
  }
  return (
    <Screen bg="#0c1340" fg="#fff" style={{ textAlign: "center" }}>
      <p className="mt-6">{answered ? "00:01" : tr ? "Gelen arama" : "Incoming call"}</p>
      <p className="font-display text-5xl font-extrabold">{callers[who]}</p>
      {answered ? (
        <p className="demo-pop mx-2 my-auto rounded-3xl bg-[#bff0d6] p-5 text-xl font-semibold text-[#0c1340]">{lines[who]}</p>
      ) : (
        <Image src={faces[who]} alt="" width={150} height={150} className="demo-ring mx-auto my-auto rounded-full" />
      )}
      {answered ? (
        <Key bg="#e23b3b" fg="#fff" onClick={() => setStep(0)}>{tr ? "Kapat ve kalk" : "Hang up and leave"}</Key>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <Key bg="#c62f2f" fg="#fff" onClick={() => setStep(0)}>{tr ? "Reddet" : "Decline"}</Key>
          <Key bg="#2fd08a" fg="#0c1340" onClick={() => setAnswered(true)}>{tr ? "Aç" : "Answer"}</Key>
        </div>
      )}
    </Screen>
  );
}

const photos = [
  { en: "Blurry dinner", tr: "Bulanık yemek", sky: "#5b4636", land: "#a9744c" },
  { en: "Beach", tr: "Sahil", sky: "#8fd3ff", land: "#f5dc9a" },
  { en: "Same beach again", tr: "Yine aynı sahil", sky: "#9bdcff", land: "#efd38a" },
];

function Rollbye({ locale, step, setStep }: DemoProps) {
  const tr = locale === "tr";
  const [index, setIndex] = useState(0);
  const [box, setBox] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const start = () => { setIndex(0); setBox([]); setDone(false); setStep(1); };
  if (step === 0) {
    return (
      <Screen bg="#3d5afe" fg="#fff">
        <Title>{tr ? "Bir ay seç" : "Open a month"}</Title>
        <div className="relative my-auto h-48" aria-hidden="true">
          <Image src="/shops/rollbye/dog.webp" alt="" width={150} height={150} className="absolute left-0 top-0 w-[56%] -rotate-6 border-[6px] border-b-[18px] border-white" />
          <Image src="/shops/rollbye/cat.webp" alt="" width={150} height={150} className="absolute bottom-0 right-0 w-[56%] rotate-6 border-[6px] border-b-[18px] border-white" />
        </div>
        <div className="mt-auto grid gap-2.5">
          {(tr ? ["Mart", "Şubat", "Ocak"] : ["March", "February", "January"]).map((month) => (
            <Key key={month} bg="#fff" fg="#101a5c" className="text-left" onClick={start}>{month}</Key>
          ))}
        </div>
      </Screen>
    );
  }
  if (step === 1) {
    const photo = photos[index] ?? photos[0];
    const next = (remove: boolean) => {
      if (remove) setBox([...box, index]);
      if (index + 1 >= photos.length) setStep(2);
      else setIndex(index + 1);
    };
    return (
      <Screen bg="#dde3ff" fg="#101a5c">
        <Title>{tr ? "Kalsın mı?" : "Keep it?"}</Title>
        <p>{tr ? `${photos.length} fotoğraftan ${index + 1}.` : `Photo ${index + 1} of ${photos.length}`}</p>
        <div key={index} className="demo-pop my-auto overflow-hidden rounded-3xl border-8 border-white">
          <svg viewBox="0 0 200 210" className="block w-full" aria-hidden="true">
            <rect width="200" height="210" fill={photo.sky} />
            <circle cx="150" cy="50" r="22" fill="#fff3b0" opacity={index === 0 ? 0.25 : 1} />
            <path d="M0 140C50 110 110 160 200 125V210H0Z" fill={photo.land} />
          </svg>
          <p className="bg-white pt-2 text-center font-semibold">{tr ? photo.tr : photo.en}</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Key bg="#c62f2f" fg="#fff" onClick={() => next(true)}>{tr ? "Sil" : "Delete"}</Key>
          <Key bg="#137a4b" fg="#fff" onClick={() => next(false)}>{tr ? "Kalsın" : "Keep"}</Key>
        </div>
      </Screen>
    );
  }
  return (
    <Screen bg="#101a5c" fg="#fff">
      <Title>{done ? (tr ? "Mart temiz" : "March is clean") : tr ? "Silme Kutusu" : "Delete Box"}</Title>
      <p>
        {done
          ? tr ? "Sen onaylamadan hiçbiri silinmedi." : "Nothing went until you said OK."
          : box.length === 0
            ? tr ? "Kutu boş. Hepsini tuttun." : "The box is empty. You kept them all."
            : tr ? "Son bir kez bak. Geri almak için dokun." : "One last look. Tap a photo to take it back."}
      </p>
      <div className="my-auto grid grid-cols-2 gap-3">
        {!done && box.map((id) => (
          <button key={id} type="button" onClick={() => setBox(box.filter((other) => other !== id))} className="rounded-2xl p-2 pt-16 text-sm font-semibold text-[#101a5c]" style={{ background: `linear-gradient(${photos[id].sky} 60%, ${photos[id].land} 60%)` }}>
            <span className="block rounded-lg bg-white px-1 py-0.5">{tr ? photos[id].tr : photos[id].en}</span>
          </button>
        ))}
      </div>
      {!done && box.length > 0 ? (
        <Key bg="#fff" fg="#101a5c" onClick={() => setDone(true)}>{tr ? `${box.length} fotoğrafı sil` : `Delete ${box.length}`}</Key>
      ) : (
        <Key bg="#fff" fg="#101a5c" onClick={() => setStep(0)}>{tr ? "Baştan dene" : "Play again"}</Key>
      )}
    </Screen>
  );
}

const WORD = ["K", "E", "D", "İ"];

function Cengel({ locale, step, setStep }: DemoProps) {
  const tr = locale === "tr";
  const [count, setCount] = useState(0);
  const [wrong, setWrong] = useState("");
  if (step === 0) {
    return (
      <Screen bg="#0f6b5c" fg="#fff">
        <Title>{tr ? "Bir sayfa seç" : "Pick a page"}</Title>
        <div className="mt-auto grid gap-2.5">
          {(tr ? ["Kolay", "Orta", "Zor"] : ["Easy", "Medium", "Hard"]).map((level) => (
            <Key key={level} bg="#f5d76e" fg="#0b3a33" className="text-left" onClick={() => { setCount(0); setWrong(""); setStep(1); }}>{level}</Key>
          ))}
        </div>
      </Screen>
    );
  }
  if (step === 1) {
    return (
      <Screen bg="#fff" fg="#0b3a33">
        <Title>{tr ? "İpucunu çöz" : "Solve the clue"}</Title>
        <p>{wrong ? (tr ? `${wrong} buraya uymuyor.` : `${wrong} does not fit here.`) : tr ? "Harflere sırayla dokun." : "Tap the letters in order. The answer is the Turkish word for cat."}</p>
        <div className="my-auto grid grid-cols-5 border-2 border-[#0b3a33]">
          <span className="grid aspect-square place-items-center bg-[#f5d76e] p-0.5 text-center text-[11px] font-semibold leading-tight">{tr ? "Miyavlar ▸" : "Says miyav ▸"}</span>
          {WORD.map((letter, index) => (
            <span key={letter} className="grid aspect-square place-items-center border-l-2 border-[#0b3a33] font-display text-2xl font-extrabold" style={{ background: index < count ? "#bfe8cf" : "#fff" }}>
              {index < count ? letter : ""}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["D", "A", "K", "İ", "S", "E"].map((letter) => (
            <Key
              key={letter}
              bg="#0f6b5c"
              fg="#fff"
              onClick={() => {
                if (letter !== WORD[count]) return setWrong(letter);
                setWrong("");
                setCount(count + 1);
                if (count + 1 === WORD.length) setTimeout(() => setStep(2), 500);
              }}
            >
              {letter}
            </Key>
          ))}
        </div>
      </Screen>
    );
  }
  return (
    <Screen bg="#f5d76e" fg="#0b3a33">
      <Title>{tr ? "Kedi! Bugünkü tamam." : "Kedi! Today’s is done."}</Title>
      <p>{tr ? "Yarın yeni bir bulmaca var." : "There is a new one tomorrow."}</p>
      <div className="my-auto text-center">
        <p className="demo-pop font-display text-9xl font-extrabold leading-none">1</p>
        <p className="font-semibold">{tr ? "günlük seri" : "day streak"}</p>
      </div>
      <Key bg="#0b3a33" fg="#fff" onClick={() => setStep(0)}>{tr ? "Baştan dene" : "Play again"}</Key>
    </Screen>
  );
}

function Walking({ locale, step, setStep }: DemoProps) {
  const tr = locale === "tr";
  const [road, setRoad] = useState(2000);
  const [walked, setWalked] = useState(0);
  const [open, setOpen] = useState(false);
  const number = (value: number) => value.toLocaleString(tr ? "tr-TR" : "en-US");
  if (step === 0) {
    return (
      <Screen bg="#1d5663" fg="#fff">
        <Title>{tr ? "Zeynep’e mektup" : "A letter to Zeynep"}</Title>
        <p className="my-auto rounded-2xl bg-[#fff6e6] p-5 text-xl text-[#12343d]">{tr ? "Seni özledim. Bu mektubu sana yürüyerek getirdim." : "I miss you. I walked this letter to you."}</p>
        <p className="font-semibold">{tr ? "Yol ne kadar olsun?" : "How long is the road?"}</p>
        <div className="grid grid-cols-2 gap-3">
          {[2000, 5000].map((steps) => (
            <Key key={steps} bg="#f7a877" fg="#12343d" onClick={() => { setRoad(steps); setWalked(0); setOpen(false); setStep(1); }}>
              {number(steps)} {tr ? "adım" : "steps"}
            </Key>
          ))}
        </div>
      </Screen>
    );
  }
  if (step === 1) {
    const part = walked / road;
    return (
      <Screen bg="#7fb77e" fg="#12343d">
        <Title>{number(road - walked)}</Title>
        <p className="font-semibold">{tr ? "adım kaldı" : "steps to the door"}</p>
        <div className="relative my-auto h-[300px]">
          <svg viewBox="0 0 240 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M120 290V60" stroke="#f6e2a8" strokeWidth="40" strokeLinecap="round" />
            <path d="M84 50L120 14L156 50Z" fill="#c62f2f" /><rect x="92" y="48" width="56" height="36" fill="#fff6e6" /><rect x="112" y="58" width="16" height="26" fill="#7b4a2b" />
          </svg>
          <svg viewBox="0 0 60 44" width="60" className="absolute left-1/2 -ml-[30px] transition-[top] duration-500" style={{ top: 246 - part * 156 }} aria-hidden="true">
            <rect x="2" y="2" width="56" height="40" rx="5" fill="#fff" stroke="#12343d" strokeWidth="4" /><path d="M4 6L30 26L56 6" fill="none" stroke="#12343d" strokeWidth="4" /><circle cx="30" cy="25" r="7" fill="#c62f2f" />
          </svg>
        </div>
        <Key bg="#12343d" fg="#fff" onClick={() => { const next = walked + road / 4; setWalked(next); if (next >= road) setTimeout(() => setStep(2), 650); }}>
          {tr ? `${number(road / 4)} adım yürü` : `Walk ${number(road / 4)} steps`}
        </Key>
      </Screen>
    );
  }
  return (
    <Screen bg="#1d5663" fg="#fff">
      <Title>{open ? (tr ? "Zeynep okuyor" : "Zeynep is reading") : tr ? "Mektup kapıda" : "The letter is at the door"}</Title>
      <p>{tr ? "Kapı onun tarayıcısında açılır." : "The door opens in their browser."}</p>
      {open ? (
        <p className="demo-pop my-auto rounded-2xl bg-[#fff6e6] p-5 text-xl text-[#12343d]">{tr ? "Seni özledim. Bu mektubu sana yürüyerek getirdim." : "I miss you. I walked this letter to you."}</p>
      ) : (
        <div className="relative mx-auto my-auto h-[270px] w-[150px] rounded-t-lg bg-[#d63a24] ring-8 ring-[#fff6e6]"><span className="absolute right-3 top-1/2 h-4 w-4 rounded-full bg-[#ffd23f]" /></div>
      )}
      <Key bg="#f7a877" fg="#12343d" onClick={() => (open ? setStep(0) : setOpen(true))}>{open ? (tr ? "Baştan dene" : "Play again") : tr ? "Kapıyı aç" : "Open the door"}</Key>
    </Screen>
  );
}

function Tape({ body, spin, label }: { body: string; spin: boolean; label: string }) {
  return (
    <svg viewBox="0 0 220 140" className="block w-full" aria-hidden="true">
      <rect width="220" height="140" rx="12" fill={body} />
      <rect x="14" y="12" width="192" height="40" rx="5" fill="#fff6e6" />
      <text x="24" y="39" fontSize="19" fontWeight="700" fill="#3a0f0a">{label}</text>
      <rect x="40" y="64" width="140" height="50" rx="25" fill="#1c1c1c" />
      {[72, 148].map((x) => (
        <g key={x} transform={`translate(${x} 89)`}>
          <g className={spin ? "demo-spin" : ""}>
            <circle r="17" fill="#fff" />
            <path d="M0-17V17M-17 0H17" stroke="#1c1c1c" strokeWidth="5" />
            <circle r="7" fill="#fff" />
          </g>
        </g>
      ))}
    </svg>
  );
}

function Kasetro({ locale, step, setStep }: DemoProps) {
  const tr = locale === "tr";
  const looks = [["#ce3427", "#2f5f63"], ["#1c2440", "#d58a2a"], ["#0f6b5c", "#8a2f6b"]];
  const [look, setLook] = useState(0);
  const [playing, setPlaying] = useState(false);
  if (step === 0) {
    return (
      <Screen bg="#e9ecf2" fg="#3a0f0a">
        <Title>{tr ? "Eski ana ekranın" : "Your old home screen"}</Title>
        <div className="my-auto grid grid-cols-3 gap-5">
          {Array.from({ length: 9 }, (_, index) => <span key={index} className="aspect-square rounded-2xl bg-[#b6bdcb]" />)}
        </div>
        <Key bg="#ce3427" fg="#fff" onClick={() => setStep(1)}>{tr ? "Kasetro yap" : "Switch to Kasetro"}</Key>
      </Screen>
    );
  }
  return (
    <Screen bg={looks[look][0]} fg="#fff">
      <p className="font-display text-6xl font-extrabold tabular-nums leading-none">12:44</p>
      <Tape body={looks[look][1]} spin={playing} label={tr ? "Pazartesi" : "Monday"} />
      <Key bg="#fff6e6" fg="#3a0f0a" onClick={() => { setPlaying(!playing); if (step === 1 && !playing) setTimeout(() => setStep(2), 1400); }}>
        {playing ? (tr ? "Müziği durdur" : "Pause the music") : tr ? "Müziği oynat" : "Play the music"}
      </Key>
      <div className="mt-auto grid grid-cols-4 gap-2" aria-hidden="true">
        {["#2f9e5b", "#e0b21c", "#3a6fd8", "#f3f3f3", "#d58a2a", "#8a2f6b", "#2f5f63", "#ef6a5a"].map((color) => (
          <svg key={color} viewBox="0 0 50 34"><rect width="50" height="34" rx="4" fill={color} /><rect x="9" y="14" width="32" height="12" rx="6" fill="#1c1c1c" /><circle cx="16" cy="20" r="4" fill="#fff" /><circle cx="34" cy="20" r="4" fill="#fff" /></svg>
        ))}
      </div>
      {step === 2 ? (
        <Key bg="#ffd23f" fg="#3a0f0a" onClick={() => setLook((look + 1) % looks.length)}>{tr ? "Rengi değiştir" : "Change the color"}</Key>
      ) : null}
    </Screen>
  );
}

/** The books on the demo shelf. The app misses the third one, so there is something to add. */
const SPINES = [
  { width: 202, height: 1350, en: "Martin Eden", tr: "Martin Eden" },
  { width: 345, height: 1500, en: "Les Misérables", tr: "Sefiller" },
  { width: 120, height: 1200, en: "The Metamorphosis", tr: "Dönüşüm" },
  { width: 211, height: 1320, en: "Emma", tr: "Emma" },
  { width: 256, height: 1425, en: "Dracula", tr: "Drakula" },
  { width: 164, height: 1260, en: "Treasure Island", tr: "Hazine Adası" },
  { width: 187, height: 1335, en: "Frankenstein", tr: "Frankenstein" },
];
const MISSED = 2;
const AUTHORS = [{ name: "Kafka", book: 2 }, { name: "Austen", book: 3 }, { name: "Orwell", book: -1 }];

function Ciltara({ locale, step, setStep }: DemoProps) {
  const tr = locale === "tr";
  const [added, setAdded] = useState(false);
  const [asked, setAsked] = useState<(typeof AUTHORS)[number] | null>(null);
  const found = step === 2 ? (asked?.book ?? null) : null;
  const shelf = (
    <div className="flex items-end justify-center gap-0.5 border-b-[10px] border-[#c69a66]">
      {SPINES.map(({ width, height, ...title }, index) => {
        const outlined = step === 1 && (index !== MISSED || added);
        const picture = <Image src={`/shops/ciltara/spine-${index + 1}-${locale}.webp`} alt="" width={width} height={height} sizes="60px" className="block w-full" />;
        const look: CSSProperties = {
          width: width * 0.152,
          outline: outlined ? "2px solid #ffc82e" : undefined,
          outlineOffset: -1,
          opacity: found === null || found === index ? 1 : 0.3,
          transform: found === index ? "translateY(-14px)" : undefined,
        };
        return step === 1 && index === MISSED && !added ? (
          <button key={index} type="button" onClick={() => setAdded(true)} aria-label={tr ? `${title.tr} kitabını ekle` : `Add ${title.en}`} className="relative shrink-0" style={look}>
            {picture}
            <span className="absolute -top-11 left-1/2 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full bg-[#ffc82e] text-2xl font-extrabold leading-none text-[#12302b]" aria-hidden="true">+</span>
          </button>
        ) : (
          <span key={index} className="shrink-0 transition-[transform,opacity] duration-300" style={look}>{picture}</span>
        );
      })}
    </div>
  );
  if (step === 0) {
    return (
      <Screen bg="#e9dfcc" fg="#12302b">
        <Title>{tr ? "Evdeki rafın" : "Your shelf at home"}</Title>
        <div className="my-auto">{shelf}</div>
        <Key bg="#12302b" fg="#fff" onClick={() => { setAdded(false); setAsked(null); setStep(1); }}>{tr ? "Fotoğrafını çek" : "Take a photo"}</Key>
      </Screen>
    );
  }
  if (step === 1) {
    return (
      <Screen bg="#0c211d" fg="#fff">
        <Title>{tr ? `${added ? 7 : 6} kitap bulundu` : `${added ? 7 : 6} books found`}</Title>
        <p>{added ? (tr ? "Şimdi hepsi tamam." : "Now they are all here.") : tr ? "Birini kaçırdı. Eklemek için ona dokun." : "It missed one. Tap that book to add it."}</p>
        <div className="my-auto">{shelf}</div>
        <Key bg="#ffc82e" fg="#12302b" onClick={() => setStep(2)}>{tr ? "Rafa diz" : "Put them on the shelf"}</Key>
      </Screen>
    );
  }
  return (
    <Screen bg="#c9d9d2" fg="#12302b">
      <Title>{tr ? "Bende var mı?" : "Do I have it?"}</Title>
      <p className="min-h-[3lh]" aria-live="polite">
        {!asked
          ? tr ? "Kitapçıdasın. Bir yazar seç." : "You are in a bookshop. Pick an author."
          : asked.book < 0
            ? tr ? `Hayır, rafında ${asked.name} yok. Alabilirsin.` : `No ${asked.name} on your shelf. You can buy one.`
            : tr ? `Evet, ${asked.name} evde: ${SPINES[asked.book].tr}.` : `Yes, you have ${asked.name} at home: ${SPINES[asked.book].en}.`}
      </p>
      <div className="my-auto">{shelf}</div>
      <div className="grid grid-cols-3 gap-1.5">
        {AUTHORS.map((author) => (
          <Key key={author.name} bg={asked === author ? "#ffc82e" : "#12302b"} fg={asked === author ? "#12302b" : "#fff"} className="!px-1" onClick={() => setAsked(author)}>{author.name}</Key>
        ))}
      </div>
    </Screen>
  );
}

function Lump({ mood }: { mood: number }) {
  return (
    <svg viewBox="0 0 200 180" className="block w-full" aria-hidden="true">
      <ellipse cx="66" cy="34" rx="14" ry="22" fill="#5fb491" /><ellipse cx="134" cy="34" rx="14" ry="22" fill="#5fb491" />
      <path d="M28 150C22 82 52 38 100 38S178 82 172 150Z" fill="#86d3b2" />
      {[72, 128].map((x, index) =>
        mood > index + 1 || mood >= 3 ? (
          <g key={x}><circle cx={x} cy="92" r="13" fill="#fff" /><circle cx={x} cy="92" r="6" fill="#33224f" /></g>
        ) : (
          <path key={x} d={`M${x - 12} 90Q${x} 102 ${x + 12} 90`} fill="none" stroke="#33224f" strokeWidth="5" strokeLinecap="round" />
        )
      )}
      <circle cx="50" cy="112" r="10" fill="#f59a86" /><circle cx="150" cy="112" r="10" fill="#f59a86" />
      <path d={mood >= 3 ? "M86 114Q100 130 114 114" : "M90 118H110"} fill="none" stroke="#33224f" strokeWidth="5" strokeLinecap="round" />
      <path d="M14 142C34 128 60 146 100 138S166 128 186 142C196 160 180 172 160 172H40C20 172 4 160 14 142Z" fill="#ff8e78" />
      {[42, 80, 120, 158].map((x) => <circle key={x} cx={x} cy="156" r="4.5" fill="#ffe39a" />)}
    </svg>
  );
}

function Dozelump({ locale, step, setStep }: DemoProps) {
  const tr = locale === "tr";
  const [minutes, setMinutes] = useState(450);
  const [pokes, setPokes] = useState(0);
  const time = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
  if (step === 0) {
    return (
      <Screen bg="#46367f" fg="#fff">
        <Title>{tr ? "Kaçta kalkıyorsun?" : "When do you get up?"}</Title>
        <p className="my-auto text-center font-display text-7xl font-extrabold tabular-nums">{time}</p>
        <div className="grid grid-cols-2 gap-3">
          <Key bg="#6a59a8" fg="#fff" onClick={() => setMinutes(Math.max(240, minutes - 15))}>{tr ? "Daha erken" : "Earlier"}</Key>
          <Key bg="#6a59a8" fg="#fff" onClick={() => setMinutes(Math.min(720, minutes + 15))}>{tr ? "Daha geç" : "Later"}</Key>
        </div>
        <Key bg="#ffdf80" fg="#33224f" onClick={() => { setPokes(0); setStep(1); }}>{tr ? "Sabah olsun" : "Make it morning"}</Key>
      </Screen>
    );
  }
  if (step === 1) {
    const said = tr ? ["Lump’a dokun, gıdıkla.", "Bir kulağı kıpırdadı.", "Bir gözü açıldı.", "Uyandı!"] : ["Tap Lump to tickle it.", "One ear moved.", "One eye is open.", "It is awake!"];
    return (
      <Screen bg="#ffdf80" fg="#33224f">
        <Title>{time}</Title>
        <p aria-live="polite">{said[pokes]}</p>
        <button key={pokes} type="button" aria-label={tr ? "Lump’ı gıdıkla" : "Tickle Lump"} className="demo-pop my-auto" onClick={() => { const next = Math.min(3, pokes + 1); setPokes(next); if (next === 3) setTimeout(() => setStep(2), 700); }}>
          <Lump mood={pokes} />
        </button>
        <Key bg="#33224f" fg="#fff" onClick={() => setStep(2)}>{tr ? "Şimdi yapamam, kapat" : "I can’t now, turn it off"}</Key>
      </Screen>
    );
  }
  return (
    <Screen bg="#ff8e78" fg="#33224f">
      <Title>{tr ? "Lump uyandı ve anlattı:" : "Lump woke up and told you:"}</Title>
      <div className="demo-pop my-auto rounded-3xl bg-white p-3">
        <svg viewBox="0 0 200 150" className="block w-full rounded-2xl" aria-hidden="true">
          <rect width="200" height="150" fill="#bfe4cf" /><path d="M66 60H134C140 104 124 112 100 112S60 104 66 60Z" fill="#4a68c8" /><path d="M134 80L160 58" stroke="#4a68c8" strokeWidth="11" strokeLinecap="round" /><path d="M66 70C42 66 42 98 68 94" fill="none" stroke="#4a68c8" strokeWidth="9" /><path d="M74 58Q100 40 126 58Z" fill="#33224f" />
          <path d="M44 126C44 108 66 108 70 114C80 100 114 100 122 114C138 106 158 112 156 126Z" fill="#fff" />
        </svg>
        <p className="mt-3 font-display text-xl font-bold">{tr ? "Buluttaki demlik" : "Teapot on a cloud"}</p>
        <p>{tr ? "Yağmur yerine çay yağdı." : "It rained tea instead of rain."}</p>
      </div>
      <Key bg="#33224f" fg="#fff" onClick={() => setStep(0)}>{tr ? "Baştan dene" : "Play again"}</Key>
    </Screen>
  );
}

const demos: Record<string, (props: DemoProps) => ReactNode> = {
  fakeincomingcall: FakeCall,
  rollbye: Rollbye,
  "cengel-bulmaca": Cengel,
  sanayuruyorum: Walking,
  outdex: Outdex,
  lumpalarm: Dozelump,
  kasetro: Kasetro,
  ciltara: Ciltara,
  glowcrew: Glowcrew,
};

export function hasDemo(id: string): boolean {
  return id in demos;
}

export default function AppDemo({ id, ...props }: DemoProps & { id: string }) {
  const Demo = demos[id];
  return Demo ? <Demo {...props} /> : null;
}
