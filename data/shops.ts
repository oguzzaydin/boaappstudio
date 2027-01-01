import type { CSSProperties } from "react";
import type { LegalLocale } from "./rollbye-legal";
import { appThemes } from "./app-themes.ts";

/** A picture in the window. `{locale}` in the path becomes "en" or "tr". */
type Piece = { src: string; style: CSSProperties };

export interface Shop {
  /** Colour of the building, and of the name and the awning on it. */
  wall: string;
  sign: string;
  /** Two stripes of the awning, if they are not the colours of the sign and the wall. */
  awning?: [string, string];
  /** Colour behind the things in the window. */
  back: string;
  /** What stands in the window. Without it, the app icon does. */
  art: Piece[];
  /** Real app screen that slides into the window. Leave it out if there is none yet. */
  screen?: string;
  /** Things around the phone in the big window on the app page. */
  stand?: Piece[];
}

const photo: CSSProperties = { border: "3cqw solid #fff", borderBottomWidth: "9cqw" };
/** The same, for the big window. */
const print: CSSProperties = { border: "1.2cqw solid #fff", borderBottomWidth: "4cqw" };

/**
 * The shopfronts on Boa Street, by app id. An app that is not here still gets a shop:
 * its colours come from data/app-themes.ts and its icon stands in the window.
 * "Coming soon" is not set here. It shows while the app has no Google Play link in data/apps.ts.
 */
export const shops: Record<string, Shop> = {
  fakeincomingcall: {
    wall: "#0e1a4a",
    sign: "#7cf0ad",
    back: "#bff0d6",
    art: [{ src: "/shops/fake-call/screen-{locale}.webp", style: { width: "100%", top: 0, left: 0 } }],
    stand: [
      { src: "/shops/fake-call/mom.webp", style: { width: "24%", left: "1.5%", top: "8%" } },
      { src: "/shops/fake-call/boss.webp", style: { width: "24%", right: "1.5%", top: "12%" } },
      { src: "/shops/fake-call/courier.webp", style: { width: "24%", left: "1.5%", bottom: "7%" } },
      { src: "/shops/fake-call/clinic.webp", style: { width: "24%", right: "1.5%", bottom: "4%" } },
    ],
  },
  rollbye: {
    wall: "#3b57ff",
    sign: "#ffffff",
    back: "#fff3d6",
    art: [
      { src: "/shops/rollbye/dog.webp", style: { ...photo, width: "58%", left: "5%", top: "6%", rotate: "-6deg" } },
      { src: "/shops/rollbye/cat.webp", style: { ...photo, width: "58%", right: "5%", bottom: "5%", rotate: "5deg" } },
    ],
    screen: "/shops/rollbye/screen-{locale}.webp",
    stand: [
      { src: "/shops/rollbye/dog.webp", style: { ...print, width: "25%", left: "1%", top: "8%", rotate: "-6deg" } },
      { src: "/shops/rollbye/cat.webp", style: { ...print, width: "25%", right: "1%", bottom: "6%", rotate: "5deg" } },
    ],
  },
  "cengel-bulmaca": {
    wall: "#e8edf3",
    sign: "#1b4f94",
    back: "#ffffff",
    art: [{ src: "/shops/cengel/grid.webp", style: { width: "112%", top: 0, left: 0 } }],
    screen: "/shops/cengel/screen-{locale}.webp",
    stand: [
      { src: "/shops/cengel/clue.webp", style: { width: "24%", left: "1.5%", top: "8%", rotate: "-6deg" } },
      { src: "/shops/cengel/k.webp", style: { width: "24%", right: "1.5%", top: "12%", rotate: "6deg" } },
      { src: "/shops/cengel/o.webp", style: { width: "24%", left: "1.5%", bottom: "7%", rotate: "5deg" } },
      { src: "/shops/cengel/s.webp", style: { width: "24%", right: "1.5%", bottom: "4%", rotate: "-5deg" } },
    ],
  },
  sanayuruyorum: {
    wall: "#1f5b69",
    sign: "#f5e6cc",
    back: "#1d5b69",
    art: [{ src: "/shops/walking/door.webp", style: { height: "100%", width: "auto", left: "50%", translate: "-50%", bottom: 0 } }],
    screen: "/shops/walking/screen-{locale}.webp",
    stand: [
      { src: "/shops/walking/kedi.webp", style: { width: "24%", left: "1.5%", top: "8%", rotate: "-6deg" } },
      { src: "/shops/walking/robot.webp", style: { width: "24%", right: "1.5%", top: "12%", rotate: "6deg" } },
      { src: "/shops/walking/penguen.webp", style: { width: "24%", left: "1.5%", bottom: "7%", rotate: "5deg" } },
      { src: "/shops/walking/tilki.webp", style: { width: "24%", right: "1.5%", bottom: "4%", rotate: "-5deg" } },
    ],
  },
  ciltara: {
    wall: "#12302b",
    sign: "#ffc82e",
    back: "#c9d9d2",
    art: [{ src: "/shops/ciltara/shelf-{locale}.webp", style: { width: "100%", left: 0, bottom: 0 } }],
    screen: "/shops/ciltara/reading-{locale}.webp",
    stand: [
      { src: "/shops/ciltara/books-{locale}.webp", style: { width: "24%", left: "1.5%", bottom: 0 } },
      { src: "/shops/ciltara/stack-{locale}.webp", style: { width: "25%", right: "1%", bottom: 0 } },
    ],
  },
  glowcrew: {
    wall: "#9fe8cf",
    sign: "#12332f",
    awning: ["#e5392f", "#fff3dc"],
    back: "#b9f2de",
    art: [{ src: "/shops/glowcrew/street.svg", style: { width: "100%", left: 0, bottom: 0 } }],
    screen: "/shops/glowcrew/screen-{locale}.webp",
    stand: [
      { src: "/shops/glowcrew/fog.svg", style: { width: "21%", left: "1%", top: "9%", rotate: "-6deg" } },
      { src: "/shops/glowcrew/bat.svg", style: { width: "20%", right: "1.5%", top: "12%", rotate: "6deg" } },
      { src: "/shops/glowcrew/courier.svg", style: { width: "22%", left: 0, bottom: 0 } },
      { src: "/shops/glowcrew/nurse.svg", style: { width: "22%", right: 0, bottom: 0 } },
    ],
  },
  kasetro: {
    wall: "#c9341f",
    sign: "#ffe3b0",
    back: "#ffe3b0",
    art: [{ src: "/shops/kasetro/cassette-{locale}.webp", style: { width: "88%", left: "6%", bottom: "9%", borderRadius: "3cqw" } }],
    screen: "/shops/kasetro/screen-{locale}.webp",
    stand: [
      { src: "/shops/kasetro/tape-green.webp", style: { width: "24%", left: "1.5%", top: "8%", rotate: "-6deg" } },
      { src: "/shops/kasetro/tape-yellow.webp", style: { width: "24%", right: "1.5%", top: "12%", rotate: "6deg" } },
      { src: "/shops/kasetro/tape-blue.webp", style: { width: "24%", left: "1.5%", bottom: "7%", rotate: "5deg" } },
      { src: "/shops/kasetro/tape-brown.webp", style: { width: "24%", right: "1.5%", bottom: "4%", rotate: "-5deg" } },
    ],
  },
  outdex: {
    wall: "#ffc21a",
    sign: "#16164a",
    back: "#2b39e0",
    art: [
      { src: "/shops/outdex/flower.webp", style: { width: "62%", left: "4%", top: "5%" } },
      { src: "/shops/outdex/animal.webp", style: { width: "38%", right: "4%", bottom: "3%" } },
      { src: "/shops/outdex/leaf.webp", style: { width: "44%", left: "7%", bottom: "6%" } },
    ],
    screen: "/shops/outdex/screen-{locale}.webp",
    stand: [
      { src: "/shops/outdex/flower.webp", style: { width: "27%", left: "1.5%", top: "7%", rotate: "-8deg" } },
      { src: "/shops/outdex/leaf.webp", style: { width: "25%", right: "1.5%", top: "9%", rotate: "10deg" } },
      { src: "/shops/outdex/cup.webp", style: { width: "28%", left: "1.5%", bottom: "4%" } },
      { src: "/shops/outdex/animal.webp", style: { width: "22%", right: "3%", bottom: 0 } },
    ],
  },
  lumpalarm: {
    wall: "#4a3580",
    sign: "#ffe08a",
    back: "#ffe08a",
    art: [{ src: "/shops/dozelump/lump.svg", style: { width: "80%", left: "10%", bottom: 0 } }],
    screen: "/shops/dozelump/screen-{locale}.webp",
    stand: [
      { src: "/shops/dozelump/noodle.svg", style: { width: "24%", left: "1.5%", top: "8%", rotate: "-6deg", borderRadius: "22%" } },
      { src: "/shops/dozelump/whale.svg", style: { width: "24%", right: "1.5%", top: "12%", rotate: "6deg", borderRadius: "22%" } },
      { src: "/shops/dozelump/toast.svg", style: { width: "24%", left: "1.5%", bottom: "7%", rotate: "5deg", borderRadius: "22%" } },
      { src: "/shops/dozelump/jelly.svg", style: { width: "24%", right: "1.5%", bottom: "4%", rotate: "-5deg", borderRadius: "22%" } },
    ],
  },
};

export function shopFor(id: string, icon: string): Shop {
  if (shops[id]) return shops[id];
  const theme = appThemes[id];
  return {
    wall: theme?.band ?? "#0b5d43",
    sign: theme?.bg ?? "#e3f5ea",
    back: theme?.bg ?? "#e3f5ea",
    art: [{ src: icon, style: { width: "48%", left: "26%", bottom: "5%", borderRadius: "24%" } }],
  };
}

export const inLocale = (src: string, locale: LegalLocale) => src.replace("{locale}", locale);

/** Not an app: the help desk on the support page. */
export const supportDesk: Shop = {
  wall: "#0b7a52",
  sign: "#c8f45c",
  back: "#e6f7c4",
  art: [{ src: "/icon.svg", style: { width: "64%", left: "18%", bottom: "9%", borderRadius: "23%" } }],
};
