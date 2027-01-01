import type { AppData } from "@/data/apps";
import type { LegalBlock, LegalDoc, LegalLocale } from "@/data/rollbye-legal";

export const CILTARA_APP_ID = "ciltara";
export const CILTARA_UPDATED = "2026-12-28";

export const ciltaraLegalPaths = {
  app: "/apps/ciltara",
  privacy: "/apps/ciltara/privacy",
  terms: "/apps/ciltara/terms",
  deleteData: "/apps/ciltara/delete-data",
} as const;

export const ciltaraLegalLinks = {
  en: [
    { href: ciltaraLegalPaths.privacy, label: "Privacy Policy" },
    { href: ciltaraLegalPaths.terms, label: "Terms of Use" },
    { href: ciltaraLegalPaths.deleteData, label: "Delete your data" },
  ],
  tr: [
    { href: ciltaraLegalPaths.privacy, label: "Gizlilik Politikası" },
    { href: ciltaraLegalPaths.terms, label: "Kullanım Koşulları" },
    { href: ciltaraLegalPaths.deleteData, label: "Verilerinizi silin" },
  ],
};

/** The texts are kept as they are in docs/web of the app, only the date is filled in. */
const texts = {
  privacy: {
    en: `# Privacy Policy: Ciltara

Last updated: December 28, 2026

In short: your shelf photos and your books stay on your phone. There is no account, no advertising and no tracking of how you use the app. The app connects only to the store and to RevenueCat, so that you can buy and restore the package.

## Who is responsible
The data controller for Ciltara (package \`com.boaapps.ciltara\`) is Boa Apps Studio. Write to support@boaappstudio.com with any question or request.

## What the app does
Ciltara finds the book spines in a photo of your shelf, reads their titles and lines your books up on a shelf on screen. All of this happens on your phone. The photo is not sent to any server.

## Information that stays on your phone
- Shelf photos and the spine pictures cut from them
- Titles and authors, your notes, reading status, page and reading time
- The name you type for a person who borrowed a book, and the reminder date
- Your libraries and your choice of wall and shelf

We do not see or receive any of this.

## Permissions
- **Camera:** on iPhone, asked for during the introduction or when you first take a photo, so that you can photograph your shelf. On Android the phone's own camera app takes the photo, so no camera permission is needed.
- **Photos:** no permission is asked for. The phone's own photo picker opens and the app receives only the photo you choose.
- **Notifications:** asked for during the introduction or with your first reminder about a lent book, and used only for these reminders. Your phone shows the reminder, which contains the book's title and the person's name.

The app also works without these permissions: you can choose a photo from your gallery and lend a book without a reminder. You can change them at any time in your phone's settings.

The app does not ask for your contacts or your location.

## Backup, export and sharing
A backup file, a book list or a shelf picture is made only when you ask for it. You choose where it is saved or who receives it. A backup file contains your photos, notes and lending records and is not encrypted, so keep it somewhere you trust.

The app keeps your photos and shelf information out of your phone's automatic cloud backups: Google backup on Android and iCloud Backup on iPhone. On iPhone, only settings such as the wall colour and the date of your last backup may be part of your device backup. This is why you need to make a backup yourself, in the app's settings, before you change phones.

## Optional purchase: the Ciltara package
The package is paid once. It is not a subscription.
- **Payment** is taken by Google Play or the App Store. Your card and bank details never reach us.
- **Verification:** to verify and restore your purchase we use RevenueCat, Inc., acting on our behalf. RevenueCat processes a random, anonymous user ID; your purchase record for this app (product, transaction record, status, time, country, currency, price); and basic technical data (app and system version, language, IP address of the request).
- **Country and sales statistics:** RevenueCat works out the country you are in (approximate location) from the IP address of the request. We also use the purchase records and the country to see how many times the package is sold and in which countries.
- This connection is made when the app opens, to check whether you own the package, even if you have not bought anything.
- No photo, book title, note, person's name or email address is sent to RevenueCat.

## Advertising and tracking
The app has no ads and does not read an advertising ID. What you tap in the app and which books you add are not tracked, and no automatic crash reports are sent. The only statistics come from the purchase records described above.

## Legal bases
- Performance of a contract (GDPR Art. 6(1)(b); KVKK Art. 5(2)(c)): providing and restoring the package you bought.
- Legitimate interests (GDPR Art. 6(1)(f); KVKK Art. 5(2)(f)): preventing purchase fraud, answering support requests and following the sales of the package as statistics.
- Legal obligations (GDPR Art. 6(1)(c); KVKK Art. 5(2)(ç)): keeping records that tax and accounting rules require.

## Sharing and international transfers
Purchase information is shared only with the store you use (Google or Apple) and RevenueCat. We do not sell or rent your personal data. We may disclose information if the law requires it. These companies may process data in other countries, including the United States. Transfers rely on safeguards such as Standard Contractual Clauses or an adequacy decision and, for users in Türkiye, on Article 9 of the KVKK.

## How long data is kept
- Information on your phone: until you delete it or uninstall the app.
- Purchase records: as long as needed to provide the package and meet legal obligations.
- Support emails: as long as needed to handle your request.

## Your rights
Depending on where you live, you may have the right to access, correct, delete or transfer your data and to object to its processing. Users in Türkiye have the rights in Article 11 of the KVKK. Write to support@boaappstudio.com and we will reply within 30 days. Because there is no account, please include your order number so that we can find a purchase record. You can also complain to your local data protection authority.

## Changes
If the way the app uses data changes, we will update this page and the date above.`,
    tr: `# Gizlilik Politikası: Ciltara

Son güncelleme: 28 Aralık 2026

Kısaca: Raf fotoğraflarınız ve kitaplarınız telefonunuzda kalır. Hesap yoktur, reklam yoktur, uygulama içi kullanım takibi yoktur. Uygulama yalnızca paketi satın almanız ve geri yüklemeniz için mağazaya ve RevenueCat'e bağlanır.

## Sorumlu kim
Ciltara (paket \`com.boaapps.ciltara\`) için veri sorumlusu Boa Apps Studio'dur. Sorularınız ve talepleriniz için support@boaappstudio.com adresine yazabilirsiniz.

## Uygulama ne yapar
Ciltara raf fotoğrafınızdaki kitap sırtlarını bulur, adlarını okur ve kitaplarınızı ekranda bir rafa dizer. Bu işlemin tamamı telefonunuzda yapılır. Fotoğraf hiçbir sunucuya gönderilmez.

## Yalnızca telefonunuzda duran bilgiler
- Raf fotoğrafları ve onlardan kesilen sırt resimleri
- Kitap ve yazar adları, notlarınız, okuma durumunuz, sayfanız ve okuma süreniz
- Kitap ödünç verdiğiniz kişinin sizin yazdığınız adı ve hatırlatma tarihi
- Kitaplıklarınız, duvar ve raf seçiminiz

Bunları biz görmeyiz ve almayız.

## Telefonunuzdan istenen izinler
- **Kamera:** iPhone'da raf fotoğrafı çekebilmeniz için ilk açılıştaki tanıtımda veya ilk çekimde sorulur. Android'de fotoğrafı telefonun kendi kamera uygulaması çeker, bu yüzden kamera izni istenmez.
- **Fotoğraflar:** İzin istenmez. Telefonun kendi fotoğraf seçicisi açılır ve uygulamaya yalnızca seçtiğiniz fotoğraf gelir.
- **Bildirim:** İlk açılıştaki tanıtımda veya ilk ödünç hatırlatmasında sorulur ve yalnızca bu hatırlatmalar için kullanılır. Hatırlatmayı telefonunuz gösterir ve bildirimde kitabın ve kişinin adı yazar.

İzin vermeseniz de uygulama çalışır: fotoğrafı galeriden seçebilir, kitabı hatırlatmasız ödünç verebilirsiniz. İzinleri telefonunuzun ayarlarından istediğiniz zaman değiştirebilirsiniz.

Rehberiniz ve konumunuz istenmez.

## Yedek, dışa aktarma ve paylaşma
Yedek dosyası, kitap listesi ve raf resmi yalnızca siz istediğinizde hazırlanır. Dosyanın nereye kaydedileceğini veya kiminle paylaşılacağını siz seçersiniz. Yedek dosyasında fotoğraflarınız, notlarınız ve ödünç kayıtlarınız vardır ve dosya şifreli değildir. Bu yüzden güvendiğiniz bir yerde saklayın.

Uygulama fotoğraflarınızı ve raf bilgilerinizi telefonun otomatik bulut yedeklerinin dışında tutar: Android'de Google yedeği, iPhone'da iCloud yedeği. iPhone'da yalnızca duvar rengi ve son yedek tarihi gibi ayarlar cihaz yedeğinize girebilir. Bu yüzden telefon değiştirmeden önce uygulamanın ayarlarından kendiniz yedek almanız gerekir.

## İsteğe bağlı satın alma: Ciltara paketi
Paket bir kez ödenir, abonelik değildir.
- **Ödeme:** Google Play veya App Store tarafından alınır. Kart ve banka bilgileriniz bize ulaşmaz.
- **Doğrulama:** Satın almanızı doğrulamak ve geri yüklemek için bizim adımıza çalışan RevenueCat, Inc. kullanılır. RevenueCat şunları işler: rastgele üretilen anonim bir kullanıcı kimliği, bu uygulamadaki satın alma kaydınız (ürün, işlem kaydı, durum, zaman, ülke, para birimi, fiyat) ve temel teknik bilgiler (uygulama ve işletim sistemi sürümü, dil, isteğin IP adresi).
- **Ülke ve satış istatistiği:** RevenueCat, isteğin IP adresinden bulunduğunuz ülkeyi (yaklaşık konum) çıkarır. Satın alma kayıtlarını ve ülke bilgisini, paketin kaç kez ve hangi ülkelerde satıldığını görmek için de kullanırız.
- Paketinizin olup olmadığına bakmak için bu bağlantı, satın alma yapmasanız da uygulama açılırken kurulur.
- RevenueCat'e fotoğraf, kitap adı, not, kişi adı veya e-posta gönderilmez.

## Reklam ve ölçüm
Uygulamada reklam yoktur ve reklam kimliği okunmaz. Uygulamada neye dokunduğunuz, hangi kitapları eklediğiniz izlenmez ve otomatik çökme raporu gönderilmez. Tek istatistik, yukarıda anlatılan satın alma kayıtlarından çıkar.

## Hukuki sebepler
- Sözleşmenin ifası (GDPR m.6/1-b, KVKK m.5/2-c): satın aldığınız paketi sağlamak ve geri yüklemek.
- Meşru menfaat (GDPR m.6/1-f, KVKK m.5/2-f): satın almalarda sahteciliği önlemek, destek taleplerini yanıtlamak ve paketin satışlarını istatistik olarak izlemek.
- Hukuki yükümlülük (GDPR m.6/1-c, KVKK m.5/2-ç): vergi ve muhasebe kurallarının gerektirdiği kayıtları saklamak.

## Paylaşım ve yurt dışına aktarım
Satın alma bilgileri yalnızca kullandığınız mağaza (Google veya Apple) ve RevenueCat ile paylaşılır. Kişisel verilerinizi satmayız ve kiralamayız. Yasanın gerektirdiği durumlarda bilgi açıklayabiliriz. Bu şirketler verileri Amerika Birleşik Devletleri dahil başka ülkelerde işleyebilir. Aktarımlar standart sözleşme hükümleri veya yeterlilik kararı gibi güvencelere, Türkiye'deki kullanıcılar için KVKK'nın 9. maddesine dayanır.

## Ne kadar saklanır
- Telefonunuzdaki bilgiler: siz silene veya uygulamayı kaldırana kadar.
- Satın alma kayıtları: paketi sağlamak ve yasal yükümlülükleri yerine getirmek için gereken süre boyunca.
- Destek e-postaları: talebinizi sonuçlandırmak için gereken süre boyunca.

## Haklarınız
Yaşadığınız yere göre verilerinize erişme, düzeltilmesini veya silinmesini isteme, işlemeye itiraz etme ve verilerinizi taşıma haklarınız olabilir. Türkiye'deki kullanıcılar KVKK'nın 11. maddesindeki haklara sahiptir. support@boaappstudio.com adresine yazın, 30 gün içinde yanıt veririz. Hesap olmadığı için satın alma kaydınızı bulmamıza yarayacak sipariş numaranızı ekleyin. Bulunduğunuz yerdeki veri koruma kurumuna da şikâyette bulunabilirsiniz.

## Değişiklikler
Uygulamanın veri kullanımı değişirse bu sayfayı ve üstteki tarihi güncelleriz.`,
  },
  terms: {
    en: `# Terms of Use: Ciltara

Last updated: December 28, 2026

Ciltara is provided by Boa Apps Studio. By using the app you accept these terms.

## The app
Ciltara builds a personal library from a photo of your shelf. It recognises spines and titles automatically on your phone. Recognition can be wrong, and you can check and correct the results. The app does not provide the books themselves or their contents.

## Free version and package
The free version includes 50 books, 1 library, two wall colours and two shelf colours. The Ciltara package removes the limits on books and libraries and unlocks all wall and shelf colours.
- The package is paid once. It is not a subscription and does not renew.
- The store shows the price before you confirm.
- The package belongs to the store account you bought it with. "Restore my purchase" in the app's settings brings it back with the same store account. A package bought on Google Play does not carry over to the App Store, or the other way round.
- The store you bought from handles payments and refunds under its own terms. If a package is refunded it is switched off, but the books on your shelf are not deleted.

## Your books and backups
Your photos, notes and records belong to you and stay on your phone. We hold no copy, so we cannot bring them back if you lose your phone or delete the app. Making regular backups is your responsibility.

## Rules of use
Add only photos you have the right to use. Do not use the app unlawfully or try to get around the purchase check.

## Third-party names
Book titles, cover designs and spine designs belong to their owners. Goodreads is a trademark of its owner. Ciltara is not affiliated with Goodreads and only reads a file that you exported yourself.

## Liability
The app is provided as is. To the extent the law allows, we are not liable for indirect damage, including loss of data. Nothing in these terms limits consumer rights that cannot be waived.

## Changes and contact
If these terms change, we will update this page and the date above. Questions: support@boaappstudio.com`,
    tr: `# Kullanım Koşulları: Ciltara

Son güncelleme: 28 Aralık 2026

Ciltara'yı Boa Apps Studio sunar. Uygulamayı kullanarak bu koşulları kabul edersiniz.

## Uygulama
Ciltara, raf fotoğrafından kişisel bir kitaplık oluşturur. Kitap sırtlarını ve adlarını telefonunuzda otomatik tanır. Tanıma yanılabilir, sonuçları kontrol edip düzeltebilirsiniz. Uygulama kitapların kendisini veya içeriklerini sunmaz.

## Bedava sürüm ve paket
Bedava sürümde 50 kitap, 1 kitaplık, iki duvar ve iki raf rengi vardır. Ciltara paketi kitap ve kitaplık sınırını kaldırır, bütün duvar ve raf renklerini açar.
- Paket bir kez ödenir, abonelik değildir ve kendiliğinden yenilenmez.
- Fiyat, siz onaylamadan önce mağazada gösterilir.
- Paket, satın aldığınız mağaza hesabına bağlıdır. Aynı mağaza hesabıyla ayarlardaki "Satın aldığımı geri yükle" ile geri gelir. Google Play'den alınan paket App Store'da, App Store'dan alınan paket Google Play'de geçmez.
- Ödeme ve iadeleri satın aldığınız mağaza kendi koşullarına göre yürütür. İade edilen paket kapanır, raftaki kitaplarınız silinmez.

## Kitaplarınız ve yedeğiniz
Fotoğraflar, notlar ve kayıtlar size aittir ve telefonunuzda durur. Bizde kopyası olmadığı için telefonunuz kaybolursa veya uygulamayı silerseniz geri getiremeyiz. Düzenli yedek almak sizin sorumluluğunuzdadır.

## Kullanım kuralları
Yalnızca kullanma hakkınız olan fotoğrafları ekleyin. Uygulamayı yasalara aykırı biçimde kullanmayın, satın alma denetimini aşmaya çalışmayın.

## Üçüncü taraf adları
Kitap adları, kapak ve sırt tasarımları sahiplerine aittir. Goodreads, sahibinin markasıdır. Ciltara'nın Goodreads ile bağlantısı yoktur, yalnızca sizin dışa aktardığınız dosyayı okur.

## Sorumluluk
Uygulama olduğu gibi sunulur. Yasanın izin verdiği ölçüde, veri kaybı dahil dolaylı zararlardan sorumlu değiliz. Bu koşullar, tüketici olarak vazgeçilemeyecek yasal haklarınızı sınırlamaz.

## Değişiklikler ve iletişim
Koşullar değişirse bu sayfayı ve üstteki tarihi güncelleriz. Sorularınız için: support@boaappstudio.com`,
  },
  deleteData: {
    en: `# Delete your data: Ciltara

Last updated: December 28, 2026

Ciltara has no account, and we run no server that holds your books or photos. Almost all of your data is on your phone, and you can delete it right away.

## Data on your phone
- **One book:** open the book and choose "Take off the shelf".
- **Everything, Android:** Settings > Apps > Ciltara > Storage > Clear data. Uninstalling the app also deletes everything.
- **Everything, iPhone:** delete the app from the Home Screen.

A deleted shelf cannot be brought back. If you want to keep it, make a backup in the app's settings first.

## Copies you saved yourself
Backup files, exported lists and pictures you shared must be deleted where you saved them. The app keeps your shelf and photos out of your phone's automatic cloud backups. On iPhone, only settings such as the wall colour may remain in your device backup. You can manage this in your iCloud settings.

## Purchase record
To check the package, the app keeps an anonymous record at RevenueCat. To have it deleted, email support@boaappstudio.com with the subject "Ciltara data deletion" and include your store order number if you have one. Without an order number we may not be able to tell which anonymous record is yours. We will reply within 30 days.

Records that the law requires us to keep may remain for as long as needed. Google and Apple keep your order history in their stores, and we cannot delete it. Having the record deleted is not a refund.`,
    tr: `# Verilerinizi silin: Ciltara

Son güncelleme: 28 Aralık 2026

Ciltara'da hesap yoktur, kitaplarınızı ve fotoğraflarınızı tutan bir sunucumuz da yoktur. Verilerinizin neredeyse tamamı telefonunuzdadır ve hemen silebilirsiniz.

## Telefonunuzdaki veriler
- **Tek kitap:** Kitabı açın ve "Raftan kaldır"ı seçin.
- **Hepsi, Android:** Ayarlar > Uygulamalar > Ciltara > Depolama > Verileri temizle. Uygulamayı kaldırmak da hepsini siler.
- **Hepsi, iPhone:** Uygulamayı ana ekrandan silin.

Silinen raf geri getirilemez. Saklamak istiyorsanız önce ayarlardan yedek alın.

## Sizin kaydettiğiniz kopyalar
Yedek dosyalarını, dışa aktardığınız listeleri ve paylaştığınız resimleri kaydettiğiniz yerden sizin silmeniz gerekir. Uygulama, rafınızı ve fotoğraflarınızı telefonun otomatik bulut yedeklerinin dışında tutar. iPhone'da yalnızca duvar rengi gibi ayarlar cihaz yedeğinizde kalabilir, bunu iCloud ayarlarından yönetebilirsiniz.

## Satın alma kaydı
Uygulama, paketi denetlemek için RevenueCat'te anonim bir kayıt tutar. Bu kaydı sildirmek için support@boaappstudio.com adresine "Ciltara veri silme" konulu bir e-posta gönderin ve varsa mağaza sipariş numaranızı ekleyin. Sipariş numarası olmadan anonim kaydın size ait olduğunu bulamayabiliriz. 30 gün içinde yanıt veririz.

Yasaların saklamamızı istediği kayıtlar gereken süre boyunca kalabilir. Google Play ve App Store'daki sipariş geçmişinizi Google ve Apple tutar, biz silemeyiz. Kaydı sildirmek para iadesi anlamına gelmez.`,
  },
};

/** A document is a title, a date line, a summary, then "## " sections of paragraphs and "- " lists. */
function parse(text: string): LegalDoc {
  const [head, ...rest] = text.split("\n## ");
  const [title, updatedLabel, ...summary] = head.split("\n\n");
  return {
    title: title.replace("# ", ""),
    updatedLabel,
    summary: summary.join(" ").trim(),
    sections: rest.map((section): LegalBlock => {
      const [heading, ...lines] = section.trim().split("\n");
      const body: (string | string[])[] = [];
      for (const line of lines.filter(Boolean)) {
        const last = body.at(-1);
        if (!line.startsWith("- ")) body.push(line);
        else if (Array.isArray(last)) last.push(line.slice(2));
        else body.push([line.slice(2)]);
      }
      return { heading, body };
    }),
  };
}

/** Also used by data/glowcrew-legal.ts. */
export const both = (text: Record<LegalLocale, string>) => ({ en: parse(text.en), tr: parse(text.tr) });

export const ciltaraDocs = {
  privacy: both(texts.privacy),
  terms: both(texts.terms),
  deleteData: both(texts.deleteData),
};

export const ciltaraTr: Partial<AppData> = {
  name: "Ciltara: Kitaplık Tarayıcı",
  tagline: "Kitaplığın telefonunda, tek fotoğrafla.",
  description:
    "Kitaplığının fotoğrafını çek. Ciltara fotoğraftaki kitapları bulur, her birinin sırtını keser ve telefonundaki rafa dizer. Kitaplarını internetsiz ara, ödünç verdiğini unutma, okuma süreni ve kaldığın sayfayı tut.",
  screenshots: ["shelf", "photo", "have", "lent", "reading", "year"].map((name) => `/screenshots/ciltara/tr/${name}.webp`),
  screenshotAlts: [
    "Raf ekranı: kendi sırtlarıyla duran kitaplar, biri Elif’te.",
    "Raf fotoğrafı: bulunan 12 kitabın her biri sarı çizgiyle çevrili.",
    "Kafka araması: rafta zaten duran iki kitap.",
    "Moby Dick’in sayfası: 12 gündür Elif’te, kibarca hatırlatma düğmesi var.",
    "Okuma ekranı: süre 24:36, Suç ve Ceza’nın 412. sayfası.",
    "2026’da biten kitaplar, yüksekliğiyle birlikte bir yığın halinde.",
  ],
  monetization: "Ücretsiz • isteğe bağlı paket",
  monetizationNote:
    "Ücretsiz sürüm bir kitaplıkta 50 kitap tutar. İsteğe bağlı paket tek ödemedir, abonelik değildir; kitap ve kitaplık sınırını kaldırır, bütün duvar ve raf renklerini açar.",
  adNote: "Reklam yoktur.",
  ogImageAlt: "Renkli kitaplarla dolu bir raf ve “Kitaplığın, tek fotoğrafla” yazısı.",
  features: [
    "Rafının tek fotoğrafından kitapları bulur",
    "Kendi kitaplarının gerçek sırtlarını gösterir",
    "Kitap ya da yazar adıyla internetsiz arama",
    "Ödünç kitaplar için isim, hatırlatma ve kibar bir mesaj",
    "Her kitap için okuma süresi, sayfa ve not",
    "Bu yıl bitirdiğin kitaplar bir yığın olarak",
    "Dosyaya yedek, tablo olarak dışa aktarma, Goodreads’ten getirme",
    "Duvar ve raf renkleri, paylaşmak için raf resmi",
  ],
  lastUpdated: "28 Aralık 2026",
  faqs: [
    {
      question: "Her kitabı bulur mu?",
      answer: "Her zaman değil. Bulduğu sırtları işaretler; kenarını düzeltebilir, kaçırdığı kitabı ekleyebilirsin. Yıpranmış ya da süslü sırtlarda adı elle yazman gerekebilir.",
    },
    {
      question: "İnternetsiz çalışır mı?",
      answer: "Evet. Kitaplar telefonunda bulunur ve okunur. Uygulama internete yalnızca mağazadaki satın alma için bağlanır.",
    },
    {
      question: "iPhone’da var mı?",
      answer: "Henüz yok ama planlanıyor. Ciltara bugün Google Play’de, Android 7 ve üstü telefonlar için.",
    },
    {
      question: "Ücretsiz mi?",
      answer: "Evet. Bir kitaplıkta 50 kitap, iki duvar ve iki raf rengi ücretsizdir. Reklam yoktur. İsteğe bağlı, tek ödemelik paket sınırları kaldırır.",
    },
    {
      question: "Telefon değiştirince ne olur?",
      answer: "Rafın yalnızca telefonunda durur, bu yüzden önce dosyaya yedek al. Sonra yeni telefonda o yedeği yükle.",
    },
  ],
};
