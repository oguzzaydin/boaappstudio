export interface PrivacyHighlight {
  icon: string; // Lucide icon name
  title: string;
  description: string;
  color: string; // Tailwind color class backbone (e.g. "emerald", "blue")
}

export interface DataCollectionItem {
  icon: string;
  title: string;
  description: string;
}

export interface AnalyticsService {
  name: string;
  description: string;
}

export interface AppData {
  id: string;
  name: string;
  tagline: string;
  description: string;
  version: string;
  icon: string;
  screenshots: string[];
  screenshotAlts?: string[];
  storeLinks: {
    googlePlay?: string;
    appStore?: string;
  };
  monetization: string;
  adNote?: string;
  /** Replaces the generic monetization paragraphs on the app page. */
  monetizationNote?: string;
  privacyPolicy: string;
  features: string[];
  lastUpdated: string;
  applicationCategory?: string;
  operatingSystem?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  previewVideo?: {
    youtubeId: string;
    title: string;
    poster: string;
    posterAlt: string;
  };
  faqs?: { question: string; answer: string }[];
  // New rich privacy data
  privacyHighlights?: PrivacyHighlight[];
  dataCollection?: DataCollectionItem[];
  packageName?: string;
  collectionLimits?: string;
  analyticsServices?: AnalyticsService[];
  termsUrl?: string;
  deleteDataUrl?: string;
  supportPageUrl?: string;
  dataUsageNote?: string;
  advertisingIntro?: string;
  advertisingServices?: AnalyticsService[];
  childrenPrivacyNote?: string;
  locales?: Array<"en" | "tr">;
}

export const apps: AppData[] = [
  {
    id: "fakeincomingcall",
    name: "Fake Call: Prank & Escape",
    tagline: "For entertainment and personal use.",
    description:
      "Stuck in a boring meeting? On a bad date? Let your phone ring, then get up and leave. Pick a caller, set the time and see a realistic incoming call screen. The app does not place real calls and is not an emergency service.",
    version: "1.7.11",
    icon: "/icons/fake-incoming-call.png",
    screenshots: [
      "/screenshots/fake-incoming-call/1.webp",
      "/screenshots/fake-incoming-call/2.webp",
      "/screenshots/fake-incoming-call/3.webp",
      "/screenshots/fake-incoming-call/4.webp",
      "/screenshots/fake-incoming-call/5.webp",
      "/screenshots/fake-incoming-call/6.webp",
      "/screenshots/fake-incoming-call/7.webp",
      "/screenshots/fake-incoming-call/8.webp"
    ],
    screenshotAlts: [
      "Your phone rings. You get to leave. A realistic incoming call screen with Mom calling.",
      "Everything on one screen. Callers, Call now, timers, call theme and answer voice on the home screen.",
      "14 call screen styles. Or choose Auto to match your phone.",
      "Choose who calls you. Ready-made callers, or any name you type.",
      "Record your own voice. It plays when you answer and stays on your phone.",
      "Now, or at the time you set. Quick timers or an exact time. Cancel anytime.",
      "A voice speaks when you answer. In your language, or in your own recording.",
      "Start it quietly. With a home screen widget, or a shake while the app is open."
    ],
    storeLinks: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.boaapps.fakeincomingcall",
      appStore: "#"
    },
    monetization: "Free • Ad-supported",
    adNote:
      "Ads are not shown during setup or during a fake call. There are ads elsewhere in the app. Where available, a one-time purchase removes all ads and unlocks extras. It is not a subscription.",
    privacyPolicy: "/apps/fakeincomingcall/privacy",
    termsUrl: "/apps/fakeincomingcall/terms",
    deleteDataUrl: "/apps/fakeincomingcall/delete-data",
    features: [
      "Ready-made callers such as Mom, Boss or Courier, or any name you type",
      "Ring now, in 5, 10 or 30 seconds, in 1 minute, or at a time you choose",
      "14 call screen styles, plus Auto to match your phone",
      "A voice that speaks your language when you answer",
      "Record your own voice or a friend's; the recording stays on your phone",
      "On-screen lines that tell you what to say after you answer",
      "Quiet start with a home screen widget, or with a shake or the volume keys while the app is open",
      "No ads during a call, no account needed",
      "Core features work offline"
    ],
    lastUpdated: "December 26, 2026",
    packageName: "com.boaapps.fakeincomingcall",
    collectionLimits:
      "The app does not request permission to read your contacts, call log, precise location, or photo library, and it does not require an account. It asks for the microphone only if you choose to record your own voice. Callers, voice recordings, schedules, and settings are stored only on your device.",
    dataUsageNote:
      "We respect your privacy. Your callers, voice recordings, schedules, and settings stay on your device, and there is no account. The app does not make real calls or read your contacts or location. An advertising ID may be used for ads; where required, consent is requested first.",
    advertisingIntro:
      "To keep the app free, we use advertising and analytics services. Ads are not shown during setup or during an active fake call.",
    advertisingServices: [
      {
        name: "Google AdMob",
        description:
          "We use Google AdMob to show app-open, interstitial, banner, and (only when you choose) rewarded ads. AdMob may process the advertising ID and technical data. Where required, the Google UMP consent form is shown before ads."
      }
    ],
    childrenPrivacyNote:
      "Fake Call: Prank & Escape is an entertainment app intended for users aged 13 and over and is not directed at children under 13. We do not knowingly collect personal data from children under 13. If you believe a child under 13 has provided personal data through the app, contact us and we will delete it. We do not sell, rent, or trade your personal data to third parties.",
    locales: ["en", "tr"],
    applicationCategory: "EntertainmentApplication",
    operatingSystem: "ANDROID",
    ogImage: "/og/fake-incoming-call-prank.jpg",
    ogImageAlt:
      "Fake Call graphic with the words Your way out, one tap away, beside a phone showing an incoming call from Mom, with Decline and Accept.",
    ogImageWidth: 1024,
    ogImageHeight: 500,
    previewVideo: {
      youtubeId: "UPH_dvZbmWk",
      title: "Fake Call app preview",
      poster: "/screenshots/fake-incoming-call/preview.webp",
      posterAlt:
        "Play the Fake Call app preview. The poster shows an incoming call from Mom with Decline and Accept, and the words Set a timer, cancel anytime.",
    },
    faqs: [
      {
        question: "Is this a real phone call?",
        answer:
          "No. Fake Call shows a simulated incoming call screen for entertainment. It does not make or receive real phone calls, and it is not an emergency service."
      },
      {
        question: "Is the app free?",
        answer:
          "Yes. The fake call is free and no ads appear during it. There are ads elsewhere in the app. Where available, a one-time purchase removes them and unlocks extras."
      },
      {
        question: "Can I use my own voice?",
        answer:
          "Yes. Record yourself or a friend, and you will hear it when you answer. The app asks for the microphone only when you choose to record. The recording stays on your phone and is never uploaded."
      },
      {
        question: "Can I choose the caller and the time?",
        answer:
          "Yes. Pick a ready-made caller or type any name. The call can come now, after a short countdown, or at a time you choose. You can cancel it before it rings."
      },
      {
        question: "Can I start a call by shaking the phone?",
        answer:
          "Yes, while the app is open. Shake and the volume key pattern work only while the app is open. To start a call without opening the app, use the home screen widget."
      },
      {
        question: "Does the app access my contacts or location?",
        answer:
          "No. The app does not request contacts or location permissions. If you select a contact, only that person's name and number are passed to the app and saved on your device. Advertising IDs may be used for ads."
      },
      {
        question: "Does the app work offline?",
        answer: "Yes. The core features work offline."
      }
    ],
    privacyHighlights: [
      {
        icon: "CheckCircle",
        title: "No Data Selling",
        description:
          "We do not sell, rent, or trade your personal data to third parties.",
        color: "emerald"
      },
      {
        icon: "Shield",
        title: "No Real Calls",
        description:
          "The app does not make or receive real phone calls.",
        color: "blue"
      },
      {
        icon: "Smartphone",
        title: "Data Stays on Device",
        description:
          "There is no account. Callers, schedules, and settings are stored only on your phone.",
        color: "purple"
      }
    ],
    dataCollection: [
      {
        icon: "Smartphone",
        title: "App data on your device",
        description:
          "Caller names, numbers, photos, ringtones, voice recordings, and schedules are stored only on your device and are not sent to us."
      },
      {
        icon: "Ad",
        title: "Advertising Data",
        description:
          "Google AdMob may process the advertising ID and technical data. Ads are not shown during setup or during a call."
      },
      {
        icon: "BarChart",
        title: "Usage statistics",
        description:
          "Google Firebase Analytics collects usage events and an app-instance identifier."
      },
      {
        icon: "Bug",
        title: "Crash logs",
        description:
          "Google Firebase Crashlytics collects crash logs and device state."
      },
      {
        icon: "Database",
        title: "Purchases",
        description:
          "The optional \"Remove ads\" purchase is processed by Google Play and verified with RevenueCat using an anonymous app user ID. Your card details never reach us."
      }
    ],
    analyticsServices: [
      {
        name: "Google Firebase Analytics",
        description:
          "We use Google Firebase Analytics for usage statistics so we can improve the app. It may collect an app-instance identifier and information about how the app is used."
      },
      {
        name: "Google Firebase Crashlytics",
        description:
          "We use Google Firebase Crashlytics to collect crash logs so we can find and fix stability problems."
      }
    ]
  },
  {
    id: "rollbye",
    name: "Rollbye",
    tagline: "Swipe Photo Cleaner",
    description:
      "Rollbye helps you review your photo and video library month by month. Swipe right to keep, left to add to Delete Box. Photos stay on your device — no account, no upload.",
    version: "1.0.2",
    icon: "/icons/rollbye.png",
    screenshots: [
      "/screenshots/rollbye/1.webp",
      "/screenshots/rollbye/2.webp",
      "/screenshots/rollbye/3.webp",
      "/screenshots/rollbye/4.webp",
      "/screenshots/rollbye/5.webp",
      "/screenshots/rollbye/6.webp",
      "/screenshots/rollbye/7.webp",
      "/screenshots/rollbye/8.webp"
    ],
    screenshotAlts: [
      "Clean your gallery. Keep every memory. Right keeps, left goes to the Delete Box.",
      "No swipe limits. Swiping and deleting never need Premium.",
      "Nothing goes until you say OK. Then Trash keeps it about 30 days (Android 11+).",
      "One month at a time. Pick up right where you left off.",
      "See how much you will clear. Each month adds until a summary.",
      "Find what takes the most space. Screenshots and large videos, grouped.",
      "Your photos stay on your phone. No account. No uploads.",
      "Tidy up with confidence. Settings for reminders, appearance and permissions."
    ],
    storeLinks: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.boaapps.rollbye",
      appStore: "#"
    },
    monetization: "Free • optional Premium",
    adNote:
      "In the free version on Android and iOS, a single native ad may appear on the month-summary screen after you consent. On iOS, personalised ads also require your permission in Apple’s App Tracking Transparency (ATT) prompt. Premium removes ads.",
    privacyPolicy: "/apps/rollbye/privacy",
    termsUrl: "/apps/rollbye/terms",
    deleteDataUrl: "/apps/rollbye/delete-data",
    supportPageUrl: "/apps/rollbye/support",
    features: [
      "Swipe right to keep, left to add to Delete Box — unlimited and free",
      "Review everything in Delete Box before you confirm",
      "Free tools for screenshots and large videos",
      "Similar photo groups: the first three are free",
      "Photos and videos stay on your device — no account, no upload",
      "Optional Premium: lifetime, yearly, or monthly",
      "Nine languages"
    ],
    lastUpdated: "November 2026",
    packageName: "com.boaapps.rollbye",
    collectionLimits:
      "Photos and videos are processed on your device only and are never uploaded. There is no account. Analytics and crash reporting use Google Firebase after you consent in the UMP form. In the free version on Android and iOS, Google AdMob may show a single native ad after consent (on iOS, personalised ads only if you allow tracking in the ATT prompt). Purchases use RevenueCat.",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "ANDROID, IOS",
    ogImage: "/og/rollbye.jpg",
    dataUsageNote:
      "We respect your privacy. Photos and videos stay on your device and are never uploaded. This app does not collect precise location data or access your contacts. After consent, an advertising identifier may be used for ads: the Android advertising ID, or on iOS the IDFA only if you allow tracking in the ATT prompt. Analytics and crash logs start only after UMP consent.",
    advertisingIntro:
      "On Android and iOS, the free version may show a single native advertisement after you consent. On iOS we ask for permission through Apple’s App Tracking Transparency (ATT) prompt; if you decline, only non-personalised ads are shown. Premium removes ads. The Huawei AppGallery build has no ads.",
    advertisingServices: [
      {
        name: "Google AdMob",
        description:
          "In the free version on Android and iOS we use Google AdMob to display a single native ad on the month-summary screen after UMP consent. AdMob may use an advertising identifier on its own side: the Android advertising ID, or on iOS the IDFA only if you allow tracking in the ATT prompt. AdMob may also process advertising data, device and app information, approximate location derived from your IP address, and diagnostics. Google may share this advertising data with its advertising partners as described in Google’s privacy and advertising policies."
      }
    ],
    childrenPrivacyNote:
      "Rollbye is not directed at children under 13 (or the higher minimum age required in your country) and is not a “designed for children” or Kids app. We do not knowingly collect personal information from children. If you believe a child has used the app in a way that sent data to Google (ads, analytics, or crash logs after consent), contact us and we will help delete what we or our processors can delete. The free version may show ads and, after UMP consent, analytics or crash logs for adult users; we do not sell, rent, or trade personal data.",
    privacyHighlights: [
      {
        icon: "CheckCircle",
        title: "Photos Stay on Device",
        description:
          "Your photo and video library is analyzed on the phone. Media files are never uploaded to our servers or copied to the cloud.",
        color: "emerald"
      },
      {
        icon: "Shield",
        title: "No Account Required",
        description:
          "Rollbye does not ask you to create an account. You can use the app without signing in.",
        color: "blue"
      },
      {
        icon: "Eye",
        title: "Consent First",
        description:
          "Firebase Analytics, Crashlytics, and ads start only after you make a choice in the UMP consent form. On iOS, ad tracking also needs your ATT permission.",
        color: "purple"
      }
    ],
    dataCollection: [
      {
        icon: "Smartphone",
        title: "Photos and Videos",
        description:
          "The app reads your library on the device so you can swipe, review, and delete. Media never leaves the phone and is not sent to Boa Apps Studio."
      },
      {
        icon: "Ad",
        title: "Advertising Data",
        description:
          "In the free version, Google AdMob may use a device advertising identifier after consent — on Android the advertising ID, on iOS the IDFA only if you allow tracking in the ATT prompt (otherwise non-personalised ads). AdMob may also process approximate location derived from your IP address, device and app information, and advertising diagnostics, and Google may share advertising data with its advertising partners. You can turn tracking off any time in iOS Settings → Privacy & Security → Tracking. Premium removes ads."
      },
      {
        icon: "BarChart",
        title: "Usage Statistics",
        description:
          "After UMP consent, Google Firebase Analytics may collect events such as screens opened, feature usage, and basic device or app information."
      },
      {
        icon: "Bug",
        title: "Crash Information",
        description:
          "After UMP consent, Google Firebase Crashlytics may collect crash logs and device information so we can find and fix stability problems."
      },
      {
        icon: "Database",
        title: "Purchases",
        description:
          "Optional Premium purchases are processed by Apple or Google and validated with RevenueCat. RevenueCat may use an anonymous app user identifier. We do not receive your full payment card details."
      }
    ],
    analyticsServices: [
      {
        name: "Google Firebase Analytics",
        description:
          "After you consent, we use Google Firebase Analytics to understand how features are used so we can improve the app. You can withdraw consent in the system or app consent settings."
      },
      {
        name: "Google Firebase Crashlytics",
        description:
          "After you consent, we use Google Firebase Crashlytics to collect crash logs so we can find and fix stability problems."
      }
    ],
    faqs: [
      {
        question: "Do my photos leave my phone?",
        answer:
          "No. Photos and videos stay on your device. They are never uploaded, and your library is not copied to the cloud. Analysis runs on the phone."
      },
      {
        question: "Is Rollbye free?",
        answer:
          "Swiping and deleting are free and unlimited. Screenshots and large-video tools are free. The first three similar-photo groups are free. Blurry photos, more similar groups, and move to album are Premium."
      },
      {
        question: "How do deletions work?",
        answer:
          "You review items in Delete Box before you confirm. On iOS, deleted items go to Recently Deleted for 30 days. On Android 11 and newer they go to Trash, usually for about 30 days. On older Android, deletion is permanent after you confirm."
      },
      {
        question: "Does the app show ads?",
        answer:
          "In the free version on Android and iOS, a single native ad may appear on the month-summary screen after you consent. On iOS, personalised ads also require your permission in Apple’s App Tracking Transparency (ATT) prompt. Premium removes ads."
      },
      {
        question: "Which languages are supported?",
        answer:
          "Rollbye is available in English, Türkçe, Français, Deutsch, Português (Brasil), Español, 한국어, Nederlands, and Italiano."
      }
    ],
    locales: ["en", "tr"]
  },

  {
    id: "cengel-bulmaca",
    name: "Çengel Bulmaca: Günlük Kelime",
    tagline: "Turkish daily crossword puzzle game",
    description:
      "Çengel Bulmaca: Günlük Kelime brings the classic Turkish newspaper crossword to your phone. Solve 123 handcrafted puzzles, play the puzzle of the day, keep your daily streak, and zoom in to read the clues. The game works offline.",
    version: "1.0.0",
    icon: "/icons/cengel-bulmaca.png",
    screenshots: [
      "/screenshots/cengel-bulmaca/tr/1.webp",
      "/screenshots/cengel-bulmaca/tr/2.webp",
      "/screenshots/cengel-bulmaca/tr/3.webp",
      "/screenshots/cengel-bulmaca/tr/4.webp",
      "/screenshots/cengel-bulmaca/tr/5.webp",
      "/screenshots/cengel-bulmaca/tr/6.webp"
    ],
    screenshotAlts: [
      "Newspaper crossword in your pocket. Large newspaper pages, playable offline.",
      "Solve puzzles along the way. A puzzle path that moves forward level by level.",
      "Large pages in three difficulties. Easy, Medium, and Hard newspaper puzzles.",
      "Zoom in and read the clue easily. Arrows show the direction of the word.",
      "Grow your streak every day. Puzzle of the day and daily streak.",
      "Handwriting and dark theme. Choose what you like in Settings."
    ],
    storeLinks: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.boaapps.cengel",
      appStore: "#"
    },
    monetization: "Free • optional Pro",
    adNote:
      "Rewarded ads are shown only when you choose to watch one for a hint. Optional Pro (yearly subscription or one-time lifetime unlock) removes ads and unlocks unlimited hints.",
    privacyPolicy: "/apps/cengel-bulmaca/privacy",
    termsUrl: "/apps/cengel-bulmaca/terms",
    deleteDataUrl: "/apps/cengel-bulmaca/delete-data",
    features: [
      "123 handcrafted Turkish crossword puzzles",
      "Puzzle of the day and daily streak",
      "Easy, Medium, and Hard newspaper-size pages",
      "A puzzle path that moves forward level by level",
      "Zoom in to read clues; arrows show the word direction",
      "Handwriting font and dark theme",
      "Play offline; progress stays on your device",
      "Optional Pro: ad-free play and unlimited hints"
    ],
    lastUpdated: "December 18, 2026",
    packageName: "com.boaapps.cengel",
    collectionLimits:
      "Puzzle progress, puzzle states, streaks, and settings are stored only on your device. There is no account, no sign-in, and no Boa Apps Studio backend or user database. The app does not request contacts, precise location, camera, or photo library access.",
    dataUsageNote:
      "We respect your privacy. Your puzzle progress and settings stay on your device, and there is no account. Advertising data may be processed by Google AdMob for rewarded hint ads; where required, consent is requested first. Purchases are processed by Apple or Google Play and validated with RevenueCat.",
    advertisingIntro:
      "To keep the app free, we use rewarded ads from Google AdMob. A rewarded ad is shown only when you choose to watch one to get a hint. Pro removes ads.",
    advertisingServices: [
      {
        name: "Google AdMob",
        description:
          "We use Google AdMob to show rewarded hint ads, only when you choose to watch one. AdMob may process the advertising identifier (on iOS the IDFA only if you allow tracking in Apple’s App Tracking Transparency prompt), advertising data, device and app information, approximate location derived from your IP address, and diagnostics. Where required, the Google UMP consent form is shown before ads are requested."
      }
    ],
    childrenPrivacyNote:
      "Çengel Bulmaca: Günlük Kelime is a puzzle game for a general audience and is not directed at children under 13. We do not knowingly collect personal data from children under 13. If you believe a child under 13 has provided personal data through the app, contact us and we will help delete it. We do not sell, rent, or trade your personal data to third parties.",
    privacyHighlights: [
      {
        icon: "Smartphone",
        title: "Progress Stays on Device",
        description:
          "Puzzle progress, streaks, and settings are stored only on your phone.",
        color: "emerald"
      },
      {
        icon: "Shield",
        title: "No Account Required",
        description:
          "The game does not ask you to create an account or sign in.",
        color: "blue"
      },
      {
        icon: "CheckCircle",
        title: "Ads Only When You Choose",
        description:
          "Rewarded ads appear only when you choose to watch one for a hint. Pro removes ads.",
        color: "purple"
      }
    ],
    dataCollection: [
      {
        icon: "Smartphone",
        title: "Game data on your device",
        description:
          "Puzzle progress, puzzle states, streaks, and settings are stored only on your device and are not sent to Boa Apps Studio."
      },
      {
        icon: "Ad",
        title: "Advertising Data",
        description:
          "Google AdMob may process the advertising identifier and technical data when rewarded hint ads are used. Consent is requested first where required."
      },
      {
        icon: "Database",
        title: "Purchases",
        description:
          "Optional Pro purchases (yearly subscription or lifetime unlock) are processed by Apple or Google Play and validated with RevenueCat using an anonymous app user ID. Your card details never reach us."
      }
    ],
    applicationCategory: "GameApplication",
    operatingSystem: "ANDROID, IOS",
    ogImage: "/og/cengel-bulmaca.jpg",
    ogImageAlt:
      "Çengel Bulmaca feature graphic with the words Her gün bir çengel on a newspaper-style background.",
    ogImageWidth: 1024,
    ogImageHeight: 500,
    faqs: [
      {
        question: "Does the game work offline?",
        answer:
          "Yes. Puzzles can be solved without an internet connection. An internet connection is needed for ads and purchases."
      },
      {
        question: "Is the game free?",
        answer:
          "Yes. The game is free. You can choose to watch a rewarded ad to get a hint. Optional Pro removes ads and unlocks unlimited hints."
      },
      {
        question: "What does Pro include?",
        answer:
          "Pro gives ad-free play and unlimited hints. It is available as a yearly subscription or a one-time lifetime unlock, sold by the App Store or Google Play."
      },
      {
        question: "Is my progress stored online?",
        answer:
          "No. Your puzzle progress, streaks, and settings stay on your device. There is no account."
      },
      {
        question: "How many puzzles are there?",
        answer:
          "The game includes 123 handcrafted Turkish crossword puzzles in Easy, Medium, and Hard difficulties, plus a puzzle of the day."
      }
    ],
    locales: ["en", "tr"]
  },

  {
    id: "sanayuruyorum",
    name: "Walking to You",
    tagline: "Deliver letters by walking.",
    description:
      "Write a short letter to someone you love. It moves towards their door as you walk. When you arrive, you send a link; they open the door in their browser and read your letter, no app needed. Known as Sana Yürüyorum in Turkish.",
    version: "1.1.0",
    icon: "/icons/sanayuruyorum.png",
    screenshots: [
      "/screenshots/sanayuruyorum/en/1.webp",
      "/screenshots/sanayuruyorum/en/2.webp",
      "/screenshots/sanayuruyorum/en/3.webp"
    ],
    screenshotAlts: [
      "Road screen: 1,200 steps to Zeynep’s door, with the letter on its way.",
      "The recipient’s browser page: Leo is at your door, with a button to open the door.",
      "The recipient’s browser page: the door is open and the letter can be read."
    ],
    storeLinks: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.boaapps.sanayuruyorum",
      appStore: "#"
    },
    monetization: "Free • optional Plus",
    monetizationNote:
      "The app is free. The optional Plus subscription unlocks longer roads, every carrier, every road theme, and a letter queue. There are no banner or automatic ads.",
    adNote:
      "You may choose to watch a rewarded ad to unlock one carrier or road look for a single letter. Ads are not personalised, never give steps, and are not shown to Plus users.",
    privacyPolicy: "/apps/sanayuruyorum/privacy",
    termsUrl: "/apps/sanayuruyorum/terms",
    deleteDataUrl: "/apps/sanayuruyorum/delete-data",
    supportPageUrl: "/apps/sanayuruyorum/support",
    features: [
      "Letters that move as you walk",
      "Roads of 2,000 or 5,000 steps",
      "Links to share when you set off, halfway, and on arrival",
      "The recipient opens the letter in a browser, no app needed",
      "Weekly and monthly step statistics with a daily goal",
      "Home screen widget and an optional evening reminder",
      "No account; letters and steps stay on your phone",
      "Optional Plus: 10,000 and 20,000 step roads, eight carriers, four road themes, 5 letters in line"
    ],
    lastUpdated: "December 26, 2026",
    packageName: "com.boaapps.sanayuruyorum",
    collectionLimits:
      "Your letters, names, steps, and settings are stored on your phone and are not sent to Boa Apps Studio. There is no account and no letter server. The app does not request access to your location, contacts, camera, microphone, or photos.",
    dataUsageNote:
      "Your letters and steps stay on your phone, and there is no account. A letter is shared only inside the link you send. Google Firebase is used for usage statistics and crash logs, Google AdMob for optional ads, and RevenueCat for Plus.",
    advertisingIntro:
      "An ad is shown only when you choose to watch one, and it is not personalised. We use Google analytics and crash reporting services to improve the app. Names, letters, links, and step counts are not sent to these services.",
    advertisingServices: [
      {
        name: "Google AdMob",
        description:
          "Used to show a rewarded ad only when you choose to watch one. AdMob may process the IP address and the approximate location derived from it, interactions with ads and the app, device and performance information, and an identifier limited to apps from the same developer, for advertising, analytics, and fraud prevention. The advertising ID and IDFA are not used."
      }
    ],
    analyticsServices: [
      {
        name: "Google Firebase Analytics",
        description:
          "Processes which screens and features are used, technical details such as device type and country, and a random ID of the app installation. In the European Economic Area, the United Kingdom, and Switzerland it does not run before you agree."
      },
      {
        name: "Google Firebase Crashlytics",
        description:
          "If the app crashes, processes the crash log, device state, and an installation ID so we can find and fix the problem."
      }
    ],
    childrenPrivacyNote:
      "Walking to You is not directed at children under 13. We do not knowingly collect personal data from children under 13. If you believe a child has provided personal data through the app, contact us and we will help delete it.",
    privacyHighlights: [
      {
        icon: "Smartphone",
        title: "Letters Stay on Your Phone",
        description:
          "Your letters and steps are stored on your phone. A letter is shared only with the link you send.",
        color: "emerald"
      },
      {
        icon: "Shield",
        title: "No Account Required",
        description:
          "The app does not ask you to create an account or sign in.",
        color: "blue"
      },
      {
        icon: "CheckCircle",
        title: "Steps Are Not Used for Ads",
        description:
          "Step counts are not sent to advertising or analytics services and are not sold.",
        color: "purple"
      }
    ],
    dataCollection: [
      {
        icon: "Smartphone",
        title: "Data on your phone",
        description:
          "Letters, names, hourly step totals, your daily goal, and settings are stored only on your phone and are not sent to us."
      },
      {
        icon: "BarChart",
        title: "Usage statistics",
        description:
          "Google Firebase Analytics processes screen and feature usage and an installation ID. Names, letters, links, and step counts are not sent."
      },
      {
        icon: "Bug",
        title: "Crash logs",
        description:
          "Google Firebase Crashlytics processes crash logs and device state."
      },
      {
        icon: "Eye",
        title: "Advertising data",
        description:
          "Google AdMob processes technical data and the approximate location derived from the IP address for optional rewarded ads. The advertising ID is not used."
      },
      {
        icon: "Database",
        title: "Purchases",
        description:
          "The Plus subscription is processed by Apple or Google Play and validated by RevenueCat with an anonymous app user ID. Your card details never reach us."
      }
    ],
    applicationCategory: "LifestyleApplication",
    operatingSystem: "ANDROID, IOS",
    ogImage: "/og/sanayuruyorum.jpg",
    ogImageAlt:
      "A sealed envelope with feet and the words Deliver letters by walking.",
    ogImageWidth: 1024,
    ogImageHeight: 500,
    faqs: [
      {
        question: "Does the recipient need the app?",
        answer:
          "No. The link you send opens in a browser. The recipient opens the door and reads your letter."
      },
      {
        question: "Can someone else read my letter?",
        answer:
          "The letter is written inside the final link and is not encrypted. Anyone who has that link can read it, so send it only to the person you wrote it for."
      },
      {
        question: "Is the app free?",
        answer:
          "Yes. Roads of 2,000 and 5,000 steps and three carriers are free. The optional Plus subscription unlocks longer roads, all carriers and themes, and a letter queue."
      },
      {
        question: "Are there ads?",
        answer:
          "Only if you choose to watch one. A rewarded ad unlocks one carrier or road look for a single letter. No ad appears on its own."
      },
      {
        question: "Do steps from my watch count?",
        answer: "No. Only the steps counted by your phone are used."
      }
    ],
    locales: ["en", "tr"]
  },

  {
    id: "kasetro",
    name: "Kasetro: Cassette Home Screen",
    version: "1.0.1",
    icon: "/icons/kasetro.png",
    screenshots: [
      "/screenshots/kasetro/en/1.webp",
      "/screenshots/kasetro/en/shelf.webp",
      "/screenshots/kasetro/en/3.webp",
      "/screenshots/kasetro/en/4.webp",
      "/screenshots/kasetro/en/5.webp",
      "/screenshots/kasetro/en/6.webp",
      "/screenshots/kasetro/en/permissions.webp"
    ],
    storeLinks: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.boaapps.kasetro"
    },
    privacyPolicy: "/apps/kasetro/privacy",
    termsUrl: "/apps/kasetro/terms",
    deleteDataUrl: "/apps/kasetro/delete-data",
    packageName: "com.boaapps.kasetro",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "ANDROID",
    ogImage: "/og/kasetro.jpg",
    ogImageWidth: 1024,
    ogImageHeight: 500,
    locales: ["en", "tr"],
    tagline: "Turn your phone’s home screen into a cassette player.",
    description: "Kasetro turns the home screen of your Android phone into a cassette player. Your apps become small tapes, the play key controls your music app, and the big cassette’s label shows your day.",
    screenshotAlts: [
      "Red cassette player home screen with a flip clock, a big cassette, and app tapes.",
      "The Shelf: every app on the phone as a tape, from A to Z, with a search box.",
      "Look screen with six cassette designs.",
      "A mixtape with apps on side A and side B.",
      "Bedside clock for the night, with big digits and a dim cassette.",
      "The home screen in the Night color.",
      "First start: calendar and notification access, both optional, each with its reason."
    ],
    monetization: "Free • optional pack",
    monetizationNote: "The app is free. The optional Kasetro Pack is one payment, not a subscription. It opens the other colors and cassettes and lets you make your own color.",
    adNote: "No ad appears by itself. You watch one only if you choose to, to try a color or cassette for 24 hours.",
    features: [
      "Your apps sit on the home screen as small tapes",
      "When your music app is playing, the keys on the player control it",
      "The big cassette’s label shows the day, your alarm, or your own words",
      "Mixtapes that keep apps together",
      "Different colors and cassettes, and a bedside clock for the night",
      "A widget page, backup, and hidden apps",
      "One button at the top of Settings takes you back to your old home screen"
    ],
    lastUpdated: "December 28, 2026",
    collectionLimits: "The names of your apps, your searches, your label text, and your settings stay on your phone and are not sent to Boa Apps Studio. There is no account and no server. The app does not request access to your location, contacts, microphone, camera, or photos. Notification access and the calendar are optional.",
    dataUsageNote: "The names of your apps and what you write stay on your phone, and there is no account. Google AdMob is used for ads you choose to watch, Google Firebase for usage counts and crash reports if you say yes, and RevenueCat to validate the pack.",
    advertisingIntro: "Ads run only if you choose to watch a video, and usage counts and crash reports only if you say yes. The names of your apps and what you write are not sent to these services.",
    advertisingServices: [
      {
        name: "Google AdMob",
        description: "Shows the video ads you choose to watch to try a color or cassette. It may process your IP address, approximate location, device information, and advertising ID. It does not start until you choose to watch an ad."
      }
    ],
    analyticsServices: [
      {
        name: "Google Firebase Analytics",
        description: "Processes which features are used, technical details such as device type and country, and a random installation ID. It does not run in any country before you say yes."
      },
      {
        name: "Google Firebase Crashlytics",
        description: "If Kasetro crashes, processes the kind of the error, its place in the code, the phone's model and Android version, and a random installation ID. The text of error messages is not sent. It does not run before you say yes."
      }
    ],
    childrenPrivacyNote: "Kasetro is not directed at children under 13, and we do not knowingly collect personal data from them. If you believe a child has given us personal data, contact us and we will help delete it. We do not sell personal data.",
    privacyHighlights: [
      {
        icon: "Smartphone",
        title: "Your Apps Stay on Your Phone",
        description: "Which apps you use and what you search for is never sent anywhere.",
        color: "emerald"
      },
      {
        icon: "Shield",
        title: "No Account Required",
        description: "There is nothing to sign up for.",
        color: "blue"
      },
      {
        icon: "Lock",
        title: "You Are Asked First",
        description: "Usage counts and crash reports stay off until you say yes. You see an ad only if you choose to watch one.",
        color: "purple"
      }
    ],
    dataCollection: [
      {
        icon: "Smartphone",
        title: "Data on your phone",
        description: "Your app list, colors, tapes, label text, and settings are stored only on your phone."
      },
      {
        icon: "BarChart",
        title: "Usage counts and crash reports",
        description: "If you say yes, Google Firebase Analytics processes feature usage and an installation ID, and Crashlytics processes crash reports. You can turn it off in Settings."
      },
      {
        icon: "Eye",
        title: "Ads",
        description: "If you choose to watch a video ad, Google AdMob may process device information and the advertising ID."
      },
      {
        icon: "Database",
        title: "Purchases",
        description: "The pack is processed by Google Play and validated by RevenueCat with an anonymous ID. Your card details never reach us."
      }
    ],
    ogImageAlt: "Kasetro: an Android home screen that looks like a cassette player.",
    faqs: [
      {
        question: "How do I go back to my old home screen?",
        answer: "Tap the Color button and open Settings. The button to go back is at the top. Your apps stay where they are."
      },
      {
        question: "Does it play music?",
        answer: "Your own music app plays it, for example Spotify. The three keys on the player are play and pause, previous, and next. If nothing starts when you press Play, Kasetro opens your music app. Hold Play to choose which app."
      },
      {
        question: "Will I see ads on my home screen?",
        answer: "No. You watch a video only if you choose to, to try a color or cassette for 24 hours."
      },
      {
        question: "Is it free?",
        answer: "Yes. The home screen, two colors, and two cassettes are free. The optional pack is one payment, with no subscription."
      },
      {
        question: "Is there an iPhone version?",
        answer: "No. iPhone does not allow another home screen. Kasetro is for phones with Android 8 or newer."
      }
    ]
  },
  {
    id: "outdex",
    name: "Outdex: App Blocker Quests",
    version: "1.0.1",
    icon: "/icons/outdex.png",
    screenshots: [
      "/screenshots/outdex/en/1.webp",
      "/screenshots/outdex/en/2.webp",
      "/screenshots/outdex/en/3.webp",
      "/screenshots/outdex/en/4.webp",
      "/screenshots/outdex/en/5.webp"
    ],
    storeLinks: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.boaapps.outdex",
      appStore: "#"
    },
    privacyPolicy: "/apps/outdex/privacy",
    termsUrl: "/apps/outdex/terms",
    deleteDataUrl: "/apps/outdex/delete-data",
    packageName: "com.boaapps.outdex",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "ANDROID, IOS",
    ogImage: "/og/outdex.jpg",
    ogImageWidth: 1024,
    ogImageHeight: 500,
    locales: [
      "en",
      "tr"
    ],
    tagline: "Stop scrolling. Go see what’s out there.",
    description: "Outdex locks the app that swallows your time. To open it, find something small around you and snap it. What you find is cut out and becomes a sticker in your album.",
    screenshotAlts: [
      "Lock screen: the app is one sticker away.",
      "Quest: find a flower.",
      "A rare flower sticker was found.",
      "Nature page of the sticker album.",
      "Today screen with the stickers found today."
    ],
    monetization: "Free • optional Plus",
    monetizationNote: "The app is free, locks one app, and has no ads. Optional Outdex Plus adds unlimited apps, special sets, album colors, and schedules.",
    features: [
      "Locks the app you choose until you finish a small quest",
      "Every find is cut out and becomes a sticker",
      "Sets for colors, nature, home, and street",
      "Quests you can do at home or outside",
      "A free emergency pass, always",
      "A weekly look at how often you walked away",
      "Works offline; photos never leave your phone",
      "No account and no ads"
    ],
    lastUpdated: "December 28, 2026",
    collectionLimits: "Photos, stickers, the names of your apps, and settings stay on your phone and are not sent to Boa Apps Studio. There is no account and no server. The app does not request access to your location, contacts, microphone, or photo library.",
    dataUsageNote: "Your photos and stickers stay on your phone, and there is no account. Google Firebase is used for usage statistics and crash logs, Google ML Kit recognises things on the phone, and RevenueCat validates Plus.",
    advertisingIntro: "Outdex has no ads. We use the Google services below to improve the app and to recognise things on your phone. Photos and the names of your apps are not sent to them.",
    advertisingServices: [],
    analyticsServices: [
      {
        name: "Google Firebase Analytics",
        description: "Processes which screens and features are used, technical details such as device type and country, and a random installation ID. In the European Economic Area, the United Kingdom, and Switzerland it does not run before you agree."
      },
      {
        name: "Google Firebase Crashlytics",
        description: "If the app crashes, processes the crash log, device state, and an installation ID. From version 1.0.1, it does not run in the European Economic Area, the United Kingdom, or Switzerland until you agree."
      },
      {
        name: "Google ML Kit (Android)",
        description: "Recognises things on the phone. Images are not sent to Google, but ML Kit may send technical data about its performance and use."
      }
    ],
    childrenPrivacyNote: "Outdex is not directed at children under 13, and we do not knowingly collect personal data from them. If you believe a child has given us personal data, contact us and we will help delete it. We do not sell personal data.",
    privacyHighlights: [
      {
        icon: "Smartphone",
        title: "Photos Stay on Your Phone",
        description: "Photos are checked and cut out on the phone. Only the sticker is kept.",
        color: "emerald"
      },
      {
        icon: "Shield",
        title: "No Account Required",
        description: "There is nothing to sign up for.",
        color: "blue"
      },
      {
        icon: "Lock",
        title: "Your Apps Stay Private",
        description: "Which apps you have and lock is never sent anywhere.",
        color: "purple"
      }
    ],
    dataCollection: [
      {
        icon: "Smartphone",
        title: "Data on your phone",
        description: "Stickers, chosen apps, lock hours, history, and settings are stored only on your phone."
      },
      {
        icon: "BarChart",
        title: "Usage statistics",
        description: "Google Firebase Analytics processes screen and feature usage and an installation ID. You can turn it off in Settings."
      },
      {
        icon: "Bug",
        title: "Crash logs and diagnostics",
        description: "Google Firebase Crashlytics processes crash logs. Google ML Kit may process technical performance data."
      },
      {
        icon: "Database",
        title: "Purchases",
        description: "Plus is processed by Google Play or Apple and validated by RevenueCat with an anonymous ID. Your card details never reach us."
      }
    ],
    ogImageAlt: "Colorful stickers and the words Find it. Snap it. Unlock it.",
    faqs: [
      {
        question: "What if I need the app right now?",
        answer: "Use the emergency pass. It opens the app for three minutes and is always free."
      },
      {
        question: "Do I have to go outside?",
        answer: "No. Many quests can be done at home, and you can swap a quest you don’t like."
      },
      {
        question: "Where do my photos go?",
        answer: "Nowhere. They are checked on your phone, and only the sticker is kept there."
      },
      {
        question: "How does it work on iPhone?",
        answer: "On iPhone, Outdex is a pause, not a lock. You set up one automation in the Shortcuts app, and Outdex comes up first when you open the app you chose."
      },
      {
        question: "Is it free?",
        answer: "Yes. One app can always be locked for free, without ads. Optional Plus unlocks more."
      }
    ]
  },

  {
    id: "lumpalarm",
    name: "Dozelump: Cute Alarm Clock",
    version: "1.0.0",
    icon: "/icons/lumpalarm.png",
    screenshots: [
      "/screenshots/lumpalarm/en/1.webp",
      "/screenshots/lumpalarm/en/2.webp",
      "/screenshots/lumpalarm/en/3.webp",
      "/screenshots/lumpalarm/en/4.webp",
      "/screenshots/lumpalarm/en/5.webp"
    ],
    storeLinks: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.boaapps.lumpalarm",
      appStore: "#"
    },
    privacyPolicy: "/apps/lumpalarm/privacy",
    termsUrl: "/apps/lumpalarm/terms",
    deleteDataUrl: "/apps/lumpalarm/delete-data",
    packageName: "com.boaapps.lumpalarm",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "ANDROID, IOS",
    ogImage: "/og/lumpalarm.jpg",
    ogImageWidth: 1024,
    ogImageHeight: 500,
    locales: [
      "en",
      "tr"
    ],
    tagline: "Don’t get up for an alarm. Get up for Lump.",
    description: "Dozelump is an alarm clock with a sleepy creature in it. Wake it in the morning and it tells you what it dreamed. The dream is yours to keep.",
    screenshotAlts: [
      "The alarm rings and the creature is still asleep.",
      "Calling out to wake the creature.",
      "The creature woke up and tells its dream.",
      "Album with collected dreams.",
      "Good night screen with the time until the alarm."
    ],
    monetization: "Free • optional Plus",
    monetizationNote: "The app is free, with unlimited alarms, all dreams, and no ads. Optional Dozelump Plus adds four creatures, four room themes, and the choice of how to wake them.",
    features: [
      "As many alarms as you like",
      "Rings when the phone is on silent",
      "Wake the creature by calling, tickling, shaking, walking, or morning light",
      "60 short, strange dreams to collect",
      "Snooze and the dream fades; finish it the next morning",
      "A free “turn it off” button, always there",
      "A look at your wake-up times of the week",
      "No account and no ads"
    ],
    lastUpdated: "December 27, 2026",
    collectionLimits: "Alarms, wake-up times, dreams, and settings stay on your phone and are not sent to Boa Apps Studio. There is no account and no server. Sound and camera are used only while you wake the creature and are never recorded. The app does not request your location or contacts.",
    dataUsageNote: "Your alarms and dreams stay on your phone, and there is no account. Google Firebase is used for usage statistics and crash reports only if you agree, and RevenueCat validates Plus.",
    advertisingIntro: "Dozelump has no ads. If you agree, we use the Google services below to improve the app. Your alarm times, sound, and camera are not sent to them.",
    advertisingServices: [],
    analyticsServices: [
      {
        name: "Google Firebase Analytics",
        description: "Off until you agree. Processes which features are used, technical details such as device type and country, and a random installation ID."
      },
      {
        name: "Google Firebase Crashlytics",
        description: "Off until you agree. If the app crashes, processes the crash log, device state, and an installation ID."
      }
    ],
    childrenPrivacyNote: "Dozelump is not directed at children under 13, and we do not knowingly collect personal data from them. If you believe a child has given us personal data, contact us and we will help delete it. We do not sell personal data.",
    privacyHighlights: [
      {
        icon: "Smartphone",
        title: "Nothing Is Recorded",
        description: "Sound, camera, and movement are used on the phone, only while you wake the creature.",
        color: "emerald"
      },
      {
        icon: "Shield",
        title: "No Account Required",
        description: "There is nothing to sign up for.",
        color: "blue"
      },
      {
        icon: "Lock",
        title: "Off Until You Say Yes",
        description: "Usage statistics and crash reports start only if you agree.",
        color: "purple"
      }
    ],
    dataCollection: [
      {
        icon: "Smartphone",
        title: "Data on your phone",
        description: "Alarms, wake-up times, dreams, and settings are stored only on your phone."
      },
      {
        icon: "BarChart",
        title: "Usage statistics",
        description: "Only if you agree, Google Firebase Analytics processes feature usage and an installation ID. You can turn it off in Settings."
      },
      {
        icon: "Bug",
        title: "Crash reports",
        description: "Only if you agree, Google Firebase Crashlytics processes crash logs."
      },
      {
        icon: "Database",
        title: "Purchases",
        description: "Plus is processed by Google Play or Apple and validated by RevenueCat with a random ID. Your card details never reach us."
      }
    ],
    ogImageAlt: "A sleeping green creature under a blanket and the words Wake Lump. Keep its dream.",
    faqs: [
      {
        question: "What if I can’t wake the creature right now?",
        answer: "Tap “I can’t right now, turn it off”. The alarm stops at once, always for free."
      },
      {
        question: "Does it ring on silent?",
        answer: "Yes, when it has the alarm permission. Use “Test the alarm now” in Settings to hear it on your phone."
      },
      {
        question: "Is my voice recorded?",
        answer: "No. The phone only measures how loud it is while you call out. Nothing is saved or sent."
      },
      {
        question: "Which phones does it run on?",
        answer: "Android 8 or newer, and iPhones with iOS 26 or newer."
      },
      {
        question: "Is it free?",
        answer: "Yes. Unlimited alarms and all 60 dreams are free and without ads. Optional Plus adds more creatures and themes."
      }
    ]
  },
  {
    id: "ciltara",
    name: "Ciltara: Bookshelf Scanner",
    tagline: "Your bookshelf on your phone, from one photo.",
    description: "Take a photo of your bookshelf. Ciltara finds the books in it, cuts out each spine and puts them on a shelf on your phone. Search your books without internet, remember who borrowed one, and keep your reading time and page.",
    version: "1.0.0",
    icon: "/icons/ciltara.png",
    screenshots: ["shelf", "photo", "have", "lent", "reading", "year"].map((name) => `/screenshots/ciltara/en/${name}.webp`),
    screenshotAlts: [
      "Shelf screen with books shown by their own spines, one lent to Anna.",
      "Shelf photo with a yellow outline around each of the 12 books found.",
      "Search for Kafka showing two books that are already on the shelf.",
      "Page of Moby Dick, lent to Anna for 12 days, with a button to remind kindly.",
      "Reading screen with a timer at 24:36 and page 412 of Crime and Punishment.",
      "The books finished in 2026 lying in a stack, with its height."
    ],
    storeLinks: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.boaapps.ciltara",
      appStore: "#"
    },
    monetization: "Free • optional package",
    monetizationNote: "The free version holds 50 books in one bookcase. The optional package is one payment, not a subscription. It removes the limit on books and bookcases and opens all wall and shelf colors.",
    adNote: "There are no ads.",
    privacyPolicy: "/apps/ciltara/privacy",
    termsUrl: "/apps/ciltara/terms",
    deleteDataUrl: "/apps/ciltara/delete-data",
    packageName: "com.boaapps.ciltara",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "ANDROID",
    ogImage: "/og/ciltara.jpg",
    ogImageAlt: "A shelf of colorful books under the words: Your bookshelf, from one photo.",
    ogImageWidth: 1024,
    ogImageHeight: 500,
    locales: ["en", "tr"],
    features: [
      "Finds the books in one photo of your shelf",
      "Shows the real spines of your own books",
      "Search by title or author, without internet",
      "Lent books with a name, a reminder, and a kind message",
      "Reading time, page, and notes for each book",
      "The books you finished this year as a stack",
      "Backup to a file, export as a table, and import from Goodreads",
      "Wall and shelf colors, and a picture of your shelf to share"
    ],
    lastUpdated: "December 28, 2026",
    faqs: [
      {
        question: "Does it find every book?",
        answer: "Not always. It marks the spines it finds, and you can fix an edge or add a book it missed. Worn or decorated spines may need a name typed in by hand."
      },
      {
        question: "Does it work without internet?",
        answer: "Yes. Books are found and read on your phone. The app connects to the internet only for the store purchase."
      },
      {
        question: "Is there an iPhone version?",
        answer: "Not yet, but it is planned. Ciltara is on Google Play today, for phones with Android 7 or newer."
      },
      {
        question: "Is it free?",
        answer: "Yes, for 50 books in one bookcase, with two wall colors and two shelf colors. There are no ads. An optional one-time package removes the limits."
      },
      {
        question: "What happens when I change phones?",
        answer: "Your shelf is kept only on your phone, so save a backup to a file first. Then load it on the new phone."
      }
    ]
  },
  {
    id: "glowcrew",
    name: "Glowcrew: Idle RPG",
    tagline: "Draw neon. Catch ghosts. Light the city.",
    description: "Glowcrew is an idle RPG you play by drawing. Circle the ghosts with a neon line and they burst. Design your own neon sign and it fights for you. Your night shift crew keeps earning while you are away.",
    version: "1.0.0",
    icon: "/icons/glowcrew.png",
    screenshots: ["circle", "sign", "boss", "crew", "arena", "trail"].map((name) => `/screenshots/glowcrew/en/${name}.webp`),
    screenshotAlts: [
      "A red neon loop drawn around a crowd of ghosts on a street in Mexico City.",
      "The drawing board with a blue neon star, five colors and the Hang the sign button.",
      "The crew fights Kasa-obake, a giant umbrella ghost, in Tokyo.",
      "The crew of five on a street in Istanbul: courier, nurse, guard, baker and taxi driver, each with a level.",
      "An arena fight: your crew against the crew of a computer rival.",
      "The trail of lights: Mexico City, Tokyo and Istanbul, with a clue from each boss.",
    ],
    ogImage: "/og/glowcrew.jpg",
    ogImageAlt: "The word Glowcrew next to three ghosts inside a neon loop.",
    ogImageWidth: 1024,
    ogImageHeight: 500,
    storeLinks: {
      appStore: "#"
    },
    monetization: "Free • with ads • optional purchases",
    monetizationNote: "The game is free, and you can finish the story without paying. The shop sells tips, longer shifts while you are away, neon colors, a Night Ticket with a second row of rewards, and ad removal. None of them is a subscription.",
    adNote: "There are no ads during a fight and no loot boxes for money. One payment removes the ads that appear now and then after a boss.",
    privacyPolicy: "/apps/glowcrew/privacy",
    termsUrl: "/apps/glowcrew/terms",
    deleteDataUrl: "/apps/glowcrew/delete-data",
    packageName: "com.boaapps.glowcrew",
    applicationCategory: "GameApplication",
    operatingSystem: "ANDROID",
    locales: ["en", "tr"],
    features: [
      "Draw loops and lines with your finger to fight",
      "Design your own neon sign, and it joins the fight",
      "A crew of five night workers: courier, nurse, guard, baker, and taxi driver",
      "15 chapters in Mexico City, Tokyo, and Istanbul",
      "A boss at the end of each city, and a clue about who took the lights",
      "An arena with 49 computer rivals",
      "Your crew earns for up to 8 hours while you are away",
      "A power card of your choice for the crew after each boss"
    ],
    lastUpdated: "January 2, 2027",
    faqs: [
      {
        question: "Can I play without internet?",
        answer: "Yes. The fights, the story, and the arena work offline. You need internet only to buy something, restore a purchase, or watch a video for a reward."
      },
      {
        question: "Do I play against real people?",
        answer: "No. All 49 rivals in the arena are played by the computer. There is no chat and no account."
      },
      {
        question: "Is it free?",
        answer: "Yes. The whole story can be finished without paying. Purchases are optional, and the store shows the price before you confirm."
      },
      {
        question: "When can I download it?",
        answer: "It is not out yet. We are preparing it for Google Play and the App Store. The store links will appear on this page."
      },
      {
        question: "What happens when I change phones?",
        answer: "Your progress is kept on your phone, not on a server of ours. It moves to a new phone only if your phone’s own backup brings it along. Purchases other than tip packs can be restored with the same store account."
      }
    ]
  },

  // {
  //   id: "fake-low-battery",
  //   name: "Fake Low Battery",
  //   tagline: "Simulate low battery alerts to escape awkward situations.",
  //   description:
  //     "Fake Low Battery allows you to simulate realistic low battery alerts with customizable battery level, sound, and delay. Created purely for entertainment purposes to help you exit awkward or boring situations in a harmless and fun way.",
  //   version: "1.0.0",
  //   icon: "/icons/fake-low-battery.png",
  //   screenshots: [
  //     "/screenshots/fake-low-battery/1.webp",
  //     "/screenshots/fake-low-battery/2.webp",
  //     "/screenshots/fake-low-battery/3.webp",
  //     "/screenshots/fake-low-battery/4.webp",
  //     "/screenshots/fake-low-battery/5.webp",
  //     "/screenshots/fake-low-battery/6.webp"
  //   ],
  //   storeLinks: {
  //     googlePlay: "#",
  //     appStore: "#"
  //   },
  //   monetization: "Free • Ad-supported",
  //   privacyPolicy: "/privacy-policy/fake-low-battery",
  //   features: [
  //     "Fake low battery alert simulation",
  //     "Custom battery percentage",
  //     "Selectable alert sound",
  //     "Scheduled alert delay",
  //     "Works fully offline",
  //     "For entertainment purposes only"
  //   ],
  //   lastUpdated: "January 2026",
  //   privacyHighlights: [
  //     {
  //       icon: "CheckCircle",
  //       title: "No Data Selling",
  //       description:
  //         "We do not sell, rent, or share your personal data with third parties.",
  //       color: "emerald"
  //     },
  //     {
  //       icon: "Shield",
  //       title: "No Real System Changes",
  //       description:
  //         "The app does not affect your real battery status or system notifications.",
  //       color: "blue"
  //     },
  //     {
  //       icon: "Eye",
  //       title: "Transparent Behavior",
  //       description:
  //         "All app behavior is clearly explained and visible to the user.",
  //       color: "purple"
  //     }
  //   ],
  //   dataCollection: [
  //     {
  //       icon: "Ad",
  //       title: "Advertising Data",
  //       description:
  //         "The app may show ads provided by third-party advertising partners such as Google AdMob."
  //     },
  //     {
  //       icon: "Bug",
  //       title: "Crash Information",
  //       description:
  //         "Anonymous crash data may be collected to improve app stability and performance."
  //     }
  //   ]
  // },
  // {
  //   id: "balloon-pop-game-for-kids",
  //   name: "Balloon Pop Game for Kids",
  //   tagline: "A simple and fun balloon popping game for children.",
  //   description:
  //     "Balloon Pop Game for Kids is a simple and colorful game designed for young children. Kids can tap and pop balloons while enjoying cheerful visuals and sounds. The game is created purely for entertainment purposes and does not include complex mechanics or competitive elements.",
  //   version: "1.0.0",
  //   icon: "/icons/balloon-pop-game-for-kids.jpg",
  //   screenshots: [
  //     "/screenshots/balloon-pop-game-for-kids/1.webp",
  //     "/screenshots/balloon-pop-game-for-kids/2.webp",
  //     "/screenshots/balloon-pop-game-for-kids/3.webp",
  //     "/screenshots/balloon-pop-game-for-kids/4.webp",
  //     "/screenshots/balloon-pop-game-for-kids/5.webp"
  //   ],
  //   storeLinks: {
  //     googlePlay: "#",
  //     appStore: "#"
  //   },
  //   monetization: "Free • Ad-supported (child-friendly ads)",
  //   privacyPolicy: "/privacy-policy/balloon-pop-game-for-kids",
  //   features: [
  //     "Simple balloon popping gameplay",
  //     "Colorful balloons and animations",
  //     "Child-friendly sound effects",
  //     "No time limits or scoring pressure",
  //     "Works fully offline",
  //     "Designed for young children"
  //   ],
  //   lastUpdated: "January 2026",
  //   privacyHighlights: [
  //     {
  //       icon: "CheckCircle",
  //       title: "No Data Selling",
  //       description:
  //         "We do not sell, rent, or share personal data with third parties.",
  //       color: "emerald"
  //     },
  //     {
  //       icon: "Shield",
  //       title: "Kid-Safe Design",
  //       description:
  //         "The app is designed for children and does not include social features or external links.",
  //       color: "blue"
  //     },
  //     {
  //       icon: "Eye",
  //       title: "Transparent Experience",
  //       description:
  //         "The app experience is simple, clear, and easy for children to understand.",
  //       color: "purple"
  //     }
  //   ],
  //   dataCollection: [
  //     {
  //       icon: "Ad",
  //       title: "Advertising Data",
  //       description:
  //         "The app may display child-appropriate ads provided by Google AdMob using Families-compliant ad settings."
  //     },
  //     {
  //       icon: "Bug",
  //       title: "Crash Information",
  //       description:
  //         "Anonymous crash data may be collected to improve stability and performance."
  //     }
  //   ]
  // }
];
