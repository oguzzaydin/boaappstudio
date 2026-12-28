import type { AppPitch } from "@/data/app-pitch";
import type { LegalLocale } from "@/data/rollbye-legal";

export const fakeCallPitch: Record<LegalLocale, AppPitch> = {
  en: {
    headline: "Your phone rings. You get to leave.",
    lead: "Stuck in a long meeting or on a bad date? Pick who calls and when. Your phone rings with a call screen that looks real, and you have a reason to get up.",
    facts: [
      "Free",
      "No ads during a call",
      "No account",
      "Works offline"
    ],
    tryIt: "Try it on this phone. Nobody is called.",
    why: "Why Fake Call",
    reasons: [
      { title: "It looks like your own phone", text: "There are 14 call screen styles. Auto picks the one that matches your phone." },
      { title: "Someone talks to you", text: "A voice speaks when you answer. You can also record your own voice or a friend’s." },
      { title: "You know what to say", text: "Lines on the screen tell you what to say after you answer." },
      { title: "Nobody sees you start it", text: "Use the widget on your home screen. With the app open, you can also shake the phone or press the volume keys." }
    ],
    goodTitle: "Who it is for",
    good: [
      "You want a polite way out of a meeting or a date",
      "You want a harmless joke with friends",
      "You find it hard to say “I have to go”"
    ],
    notTitle: "Who it is not for",
    notFor: [
      "You need real help: this is not an emergency service",
      "You want to call another phone: only your own phone rings",
      "You have an iPhone: that version is not out yet"
    ],
    questions: [
      {
        title: "Using it",
        known: [0, 3, 2, 4, 6],
        more: [
          { question: "Which permissions does it need?", answer: "Notifications and alarms, so the call can ring at the time you chose. The microphone, only if you record your own voice." }
        ]
      },
      {
        title: "Price",
        known: [1],
        more: [
          { question: "What does the purchase add?", answer: "Where it is available, one payment removes all ads and unlocks extras. It is not a subscription. Google Play shows the price before you confirm." }
        ]
      },
      {
        title: "Your data",
        known: [5],
        more: [
          { question: "What do you collect?", answer: "Callers, recordings, and settings stay on your phone. Google Firebase is used for usage statistics and crash reports, and Google AdMob shows the ads." },
          { question: "How do I delete everything?", answer: "Uninstall the app, and Android deletes its data. You can also clear the app’s storage in Android settings." }
        ]
      }
    ]
  },
  tr: {
    headline: "Telefonun çalar, sen de kalkar gidersin.",
    lead: "Uzayan bir toplantıda ya da kötü bir buluşmada mı kaldın? Kimin ne zaman arayacağını seç. Telefonun gerçeğe benzeyen bir arama ekranıyla çalsın, kalkmak için bir sebebin olsun.",
    facts: [
      "Ücretsiz",
      "Arama sırasında reklam yok",
      "Hesap yok",
      "İnternetsiz çalışır"
    ],
    tryIt: "Bu telefonda dene. Kimse aranmaz.",
    why: "Neden Sahte Arama?",
    reasons: [
      { title: "Kendi telefonun gibi görünür", text: "14 farklı arama ekranı var. Otomatik seçeneği telefonuna uyanı bulur." },
      { title: "Karşında biri konuşur", text: "Aramayı açınca bir ses konuşur. İstersen kendi sesini ya da bir arkadaşının sesini kaydedersin." },
      { title: "Ne diyeceğini bilirsin", text: "Arama açılınca ekranda ne diyeceğini gösteren cümleler çıkar." },
      { title: "Başlattığını kimse görmez", text: "Ana ekrandaki widget’ı kullan. Uygulama açıkken telefonu sallayabilir ya da ses tuşlarına basabilirsin." }
    ],
    goodTitle: "Kimler için?",
    good: [
      "Toplantıdan veya buluşmadan kibarca kalkmak isteyenler",
      "Arkadaşlarına zararsız bir şaka yapmak isteyenler",
      "“Benim kalkmam lazım” demekte zorlananlar"
    ],
    notTitle: "Kimler için değil?",
    notFor: [
      "Gerçek yardıma ihtiyacı olanlar: bu bir acil yardım hizmeti değil",
      "Başka bir telefonu aramak isteyenler: yalnızca kendi telefonun çalar",
      "iPhone kullananlar: o sürüm henüz çıkmadı"
    ],
    questions: [
      {
        title: "Kullanım",
        known: [0, 3, 2, 4, 6],
        more: [
          { question: "Hangi izinleri ister?", answer: "Arama seçtiğin saatte çalabilsin diye bildirim ve alarm izni. Mikrofonu yalnızca kendi sesini kaydedersen ister." }
        ]
      },
      {
        title: "Ücret",
        known: [1],
        more: [
          { question: "Satın alma ne ekler?", answer: "Sunulduğu yerlerde tek bir ödeme bütün reklamları kaldırır ve ek özellikleri açar. Abonelik değildir. Fiyatı onaylamadan önce Google Play’de görürsün." }
        ]
      },
      {
        title: "Verilerin",
        known: [5],
        more: [
          { question: "Hangi verileri topluyorsunuz?", answer: "Arayanlar, kayıtlar ve ayarlar telefonunda kalır. Kullanım istatistikleri ve çökme raporları için Google Firebase, reklamlar için Google AdMob kullanılır." },
          { question: "Her şeyi nasıl silerim?", answer: "Uygulamayı kaldır, Android verilerini siler. Uygulamanın depolamasını Android ayarlarından da temizleyebilirsin." }
        ]
      }
    ]
  }
};
