import type { AppData } from "./apps";
import { both } from "./ciltara-legal";

export const GLOWCREW_APP_ID = "glowcrew";
export const GLOWCREW_UPDATED = "2027-01-02";

export const glowcrewLegalPaths = {
  app: "/apps/glowcrew",
  privacy: "/apps/glowcrew/privacy",
  terms: "/apps/glowcrew/terms",
  deleteData: "/apps/glowcrew/delete-data",
} as const;

export const glowcrewLegalLinks = {
  en: [
    { href: glowcrewLegalPaths.privacy, label: "Privacy Policy" },
    { href: glowcrewLegalPaths.terms, label: "Terms of Use" },
    { href: glowcrewLegalPaths.deleteData, label: "Delete your data" },
  ],
  tr: [
    { href: glowcrewLegalPaths.privacy, label: "Gizlilik Politikası" },
    { href: glowcrewLegalPaths.terms, label: "Kullanım Koşulları" },
    { href: glowcrewLegalPaths.deleteData, label: "Verilerinizi silin" },
  ],
};

export const glowcrewDocs = {
  privacy: both({
    en: `# Privacy Policy: Glowcrew

Last updated: January 2, 2027

In short: your progress and your drawings stay on your phone. There is no account. The game shows ads from Google AdMob. Google Firebase is used for usage statistics and crash reports, which you can turn off, and RevenueCat is used to check purchases.

## Who is responsible
The data controller for Glowcrew (package \`com.boaapps.glowcrew\`) is Boa Apps Studio. This policy applies to the Android and iPhone versions. Write to support@boaappstudio.com with any question or request.

## What the app does
Glowcrew is a single-player game in which you draw neon lines to fight ghosts. The rivals in the arena are played by the computer. There is no chat, and we run no server that receives your progress.

## Information that stays on your phone
- Your progress: chapters, crew, upgrades, gold and chests
- The neon sign you draw
- Your language, sound and privacy choices

We do not see or receive any of this. Your phone's own backup may include it: Google backup on Android, or iCloud or computer backup on iPhone. Google or Apple provides that backup, and you control it in your phone's settings.

## What we do not ask for
The app does not ask for your name, email address, contacts, photos, camera or microphone, and it does not use GPS. Only your country or approximate location is worked out from your IP address, as explained below.

## Usage statistics and crash reports
On iPhone, both are off in every country until you agree. On Android, both are off until you agree in the European Economic Area, the United Kingdom and Switzerland. Everywhere, you can turn them off in the game's settings at any time.
- **Google Firebase Analytics** processes when the game is opened and played, which chapters are passed, whether the shop is opened and which steps of a purchase are reached, technical details such as phone model, system version, app version, language and country, a random ID of the app installation, and the random support ID that is also used for purchases (see below). Google works out the country (approximate location) from the IP address of the request. Because of the support ID, these statistics can be matched with your purchase record, but not with your name. Your drawings are never included.
- **Google Firebase Crashlytics** processes the crash record, the phone model and its state at that moment, the app version, and a random installation ID if the game crashes, so that we can fix the problem.

We use them to see where players get stuck and what to repair. We do not use them to choose the ads you see.

## Optional purchases
- **Payment** is taken by Google Play or the App Store. Your card and bank details never reach us.
- **Verification:** to verify and restore purchases we use RevenueCat, Inc., acting on our behalf. RevenueCat processes a random user ID that does not contain your name (the support ID at the bottom of the game's settings); your purchase history in this app (product, transaction record, status, time, country, currency, price); and basic technical data (app and system version, language, IP address of the request).
- **Country and sales statistics:** RevenueCat works out the country you are in (approximate location) from the IP address of the request. We also use the purchase records and the country to see what is sold and in which countries.
- This connection is made when the game opens, to check what you own, even if you have not bought anything.

## Advertising
The game shows ads from Google AdMob in two places:
- **Videos you choose to watch** for a reward. They start only when you tap a button that says so.
- **A full-screen ad now and then after a boss fight.** There are no ads in the middle of a fight. The one-time "Remove ads" purchase turns these off. The videos you choose to watch stay.

To show ads, measure them and prevent fraud, Google processes your IP address and the approximate location worked out from it, device and advertising identifiers, how you interact with the ads and the app, and diagnostic and performance data. Google may share this data with its advertising partners. Google explains it on the page [How Google uses data](https://policies.google.com/technologies/partner-sites).
- **Android:** the advertising ID is used, and ads may be personalized. You can reset or delete this ID in your phone's settings.
- **iPhone:** we do not ask for permission to track you, the advertising identifier (IDFA) is not read, and ads are not personalized.
- **European Economic Area, United Kingdom and Switzerland:** before any ad, Google's consent window asks for your choice, and you can refuse. You can change your choice in the game under Settings, "Ad privacy options".

## Legal bases
- Consent (GDPR Art. 6(1)(a)): usage statistics, crash reports and ads where you are asked first. You can withdraw it in the game's settings.
- Performance of a contract (GDPR Art. 6(1)(b); KVKK Art. 5(2)(c)): providing and restoring what you bought.
- Legitimate interests (GDPR Art. 6(1)(f); KVKK Art. 5(2)(f)): preventing purchase fraud, answering support requests, following sales as statistics and, where you are not asked first, keeping the game free with ads, and usage statistics and crash reports that you can turn off.
- Legal obligations (GDPR Art. 6(1)(c); KVKK Art. 5(2)(ç)): keeping records that tax and accounting rules require.

## Sharing and international transfers
Data is shared only with the store you use (Google or Apple), Google Firebase, Google AdMob and its advertising partners, and RevenueCat, for the purposes above. We do not sell or rent your personal data for money. We may disclose information if the law requires it. These companies may process data in other countries, including the United States. Transfers rely on safeguards such as Standard Contractual Clauses or an adequacy decision and, for users in Türkiye, on Article 9 of the KVKK.

## How long data is kept
- Information on your phone: until you delete it or uninstall the game.
- Usage statistics: for up to 14 months after you last play, or until we delete them at your request.
- Crash reports: Google Firebase Crashlytics keeps them for 90 days, then starts removing them.
- Advertising data: Google keeps it for the periods in its own privacy policy. We hold no copy linked to you.
- Purchase records: as long as needed to provide what you bought and meet legal obligations.
- Support emails: as long as needed to handle your request.

## Children
Glowcrew is not directed at children under 13, and we do not knowingly collect personal data from them. If you think a child has given us personal data, write to us and we will help delete it.

## Your rights
Depending on where you live, you may have the right to access, correct, delete or transfer your data and to object to its processing. Users in Türkiye have the rights in Article 11 of the KVKK. Write to support@boaappstudio.com and we will reply within 30 days. Because there is no account, please include your support ID, or your store order number if you ask about a purchase. You can also complain to your local data protection authority.

## Changes
If the way the app uses data changes, we will update this page and the date above.`,
    tr: `# Gizlilik Politikası: Glowcrew

Son güncelleme: 2 Ocak 2027

Kısaca: İlerlemeniz ve çizimleriniz telefonunuzda kalır. Hesap yoktur. Oyunda Google AdMob reklamları gösterilir. Kullanım istatistikleri ve çökme raporları için kapatabileceğiniz Google Firebase, satın almaları doğrulamak için RevenueCat kullanılır.

## Sorumlu kim
Glowcrew (paket \`com.boaapps.glowcrew\`) için veri sorumlusu Boa Apps Studio'dur. Bu politika Android ve iPhone sürümleri için geçerlidir. Sorularınız ve talepleriniz için support@boaappstudio.com adresine yazabilirsiniz.

## Uygulama ne yapar
Glowcrew, neon çizgiler çizerek hayaletlerle savaştığınız tek kişilik bir oyundur. Arenadaki rakipleri bilgisayar oynatır. Sohbet yoktur ve ilerlemenizi alan bir sunucumuz yoktur.

## Yalnızca telefonunuzda duran bilgiler
- İlerlemeniz: bölümler, ekip, güçlendirmeler, altın ve sandıklar
- Çizdiğiniz neon tabela
- Dil, ses ve gizlilik seçimleriniz

Bunları biz görmeyiz ve almayız. Telefonunuzun kendi yedeği bunları içerebilir: Android'de Google yedeği, iPhone'da iCloud ya da bilgisayar yedeği. Bu yedeği Google veya Apple sağlar, siz de telefonunuzun ayarlarından yönetirsiniz.

## Neleri istemeyiz
Uygulama adınızı, e-posta adresinizi, kişilerinizi, fotoğraflarınızı, kameranızı ve mikrofonunuzu istemez, GPS kullanmaz. Yalnızca ülkeniz ya da yaklaşık konumunuz, aşağıda anlatıldığı gibi IP adresinizden belirlenir.

## Kullanım istatistikleri ve çökme raporları
iPhone'da ikisi de siz kabul edene kadar her ülkede kapalıdır. Android'de Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de siz kabul edene kadar kapalıdır. Nerede olursanız olun, oyunun ayarlarından istediğiniz zaman kapatabilirsiniz.
- **Google Firebase Analytics:** Oyunun ne zaman açıldığını ve oynandığını, hangi bölümlerin geçildiğini, mağazanın açılıp açılmadığını ve satın almada hangi adıma gelindiğini, telefon modeli, işletim sistemi sürümü, uygulama sürümü, dil ve ülke gibi teknik bilgileri, uygulama kurulumuna ait rastgele bir kimliği ve satın almalarda da kullanılan rastgele destek kimliğini (aşağıda) işler. Google, ülkeyi (yaklaşık konum) isteğin IP adresinden çıkarır. Destek kimliği nedeniyle bu istatistikler satın alma kaydınızla eşleştirilebilir, adınızla eşleştirilemez. Çizimleriniz hiçbir zaman dahil edilmez.
- **Google Firebase Crashlytics:** Oyun çökerse sorunu düzeltebilmemiz için çökme kaydını, telefon modelini ve telefonun o anki durumunu, uygulama sürümünü ve rastgele bir kurulum kimliğini işler.

Bunları oyuncuların nerede takıldığını ve neyi onarmamız gerektiğini görmek için kullanırız. Size gösterilecek reklamları seçmek için kullanmayız.

## İsteğe bağlı satın almalar
- **Ödeme:** Google Play veya App Store tarafından alınır. Kart ve banka bilgileriniz bize ulaşmaz.
- **Doğrulama:** Satın almaları doğrulamak ve geri yüklemek için bizim adımıza çalışan RevenueCat, Inc. kullanılır. RevenueCat şunları işler: rastgele üretilen ve adınızı içermeyen bir kullanıcı kimliği (oyunun ayarlarının altındaki destek kimliği), bu uygulamadaki satın alma geçmişiniz (ürün, işlem kaydı, durum, zaman, ülke, para birimi, fiyat) ve temel teknik bilgiler (uygulama ve işletim sistemi sürümü, dil, isteğin IP adresi).
- **Ülke ve satış istatistiği:** RevenueCat, isteğin IP adresinden bulunduğunuz ülkeyi (yaklaşık konum) çıkarır. Satın alma kayıtlarını ve ülke bilgisini, neyin hangi ülkelerde satıldığını görmek için de kullanırız.
- Neye sahip olduğunuza bakmak için bu bağlantı, satın alma yapmasanız da oyun açılırken kurulur.

## Reklam
Oyunda iki yerde Google AdMob reklamı gösterilir:
- **Ödül için izlemeyi seçtiğiniz videolar.** Yalnızca bunu söyleyen bir düğmeye dokunduğunuzda başlar.
- **Patron savaşından sonra arada bir çıkan tam ekran reklam.** Savaşın ortasında reklam çıkmaz. Bir kez alınan "Reklamları kaldır" bunları kapatır. İzlemeyi seçtiğiniz videolar kalır.

Google; reklam göstermek, ölçmek ve sahteciliği önlemek için IP adresinizi ve ondan bulunan yaklaşık konumu, cihaz ve reklam kimliklerini, reklamlarla ve uygulamayla etkileşiminizi, teşhis ve performans verilerini işler. Google bu verileri reklam ortaklarıyla paylaşabilir. Ayrıntıları [Google verileri nasıl kullanır](https://policies.google.com/technologies/partner-sites?hl=tr) sayfasında anlatır.
- **Android:** Reklam kimliği kullanılır ve reklamlar kişiselleştirilebilir. Bu kimliği telefonunuzun ayarlarından sıfırlayabilir veya silebilirsiniz.
- **iPhone:** Sizi izlemek için izin istemeyiz, reklam kimliği (IDFA) okunmaz ve reklamlar kişiselleştirilmez.
- **Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre:** Reklamdan önce Google'ın izin penceresi seçiminizi sorar, izin vermeyebilirsiniz. Seçiminizi oyunda Ayarlar bölümündeki "Reklam gizliliği seçenekleri"nden değiştirebilirsiniz.

## Hukuki sebepler
- Açık rıza (GDPR m.6/1-a): önce size sorulan yerlerde kullanım istatistikleri, çökme raporları ve reklamlar. Rızanızı oyunun ayarlarından geri alabilirsiniz.
- Sözleşmenin ifası (GDPR m.6/1-b, KVKK m.5/2-c): satın aldıklarınızı sağlamak ve geri yüklemek.
- Meşru menfaat (GDPR m.6/1-f, KVKK m.5/2-f): satın almalarda sahteciliği önlemek, destek taleplerini yanıtlamak, satışları istatistik olarak izlemek ve önce sorulmayan yerlerde, oyunu reklamla ücretsiz tutmak ile kapatabileceğiniz kullanım istatistikleri ve çökme raporları.
- Hukuki yükümlülük (GDPR m.6/1-c, KVKK m.5/2-ç): vergi ve muhasebe kurallarının gerektirdiği kayıtları saklamak.

## Paylaşım ve yurt dışına aktarım
Veriler yalnızca yukarıdaki amaçlarla, kullandığınız mağaza (Google veya Apple), Google Firebase, Google AdMob ve reklam ortakları ile RevenueCat'le paylaşılır. Kişisel verilerinizi para karşılığında satmayız ve kiralamayız. Yasanın gerektirdiği durumlarda bilgi açıklayabiliriz. Bu şirketler verileri Amerika Birleşik Devletleri dahil başka ülkelerde işleyebilir. Aktarımlar standart sözleşme hükümleri veya yeterlilik kararı gibi güvencelere, Türkiye'deki kullanıcılar için KVKK'nın 9. maddesine dayanır.

## Ne kadar saklanır
- Telefonunuzdaki bilgiler: siz silene veya oyunu kaldırana kadar.
- Kullanım istatistikleri: son oynadığınız tarihten sonra en fazla 14 ay ya da talebinizle biz silene kadar.
- Çökme raporları: Google Firebase Crashlytics bunları 90 gün tutar, sonra silmeye başlar.
- Reklam verileri: Google bunları kendi gizlilik politikasındaki süreler boyunca tutar. Sizinle bağlantılı bir kopyası bizde yoktur.
- Satın alma kayıtları: satın aldıklarınızı sağlamak ve yasal yükümlülükleri yerine getirmek için gereken süre boyunca.
- Destek e-postaları: talebinizi sonuçlandırmak için gereken süre boyunca.

## Çocuklar
Glowcrew 13 yaşından küçük çocuklara yönelik değildir ve onlardan bilerek kişisel veri toplamayız. Bir çocuğun bize kişisel veri verdiğini düşünüyorsanız yazın, silinmesine yardımcı olalım.

## Haklarınız
Yaşadığınız yere göre verilerinize erişme, düzeltilmesini veya silinmesini isteme, işlemeye itiraz etme ve verilerinizi taşıma haklarınız olabilir. Türkiye'deki kullanıcılar KVKK'nın 11. maddesindeki haklara sahiptir. support@boaappstudio.com adresine yazın, 30 gün içinde yanıt veririz. Hesap olmadığı için, destek kimliğinizi ya da bir satın alma hakkında yazıyorsanız mağaza sipariş numaranızı ekleyin. Bulunduğunuz yerdeki veri koruma kurumuna da şikâyette bulunabilirsiniz.

## Değişiklikler
Uygulamanın veri kullanımı değişirse bu sayfayı ve üstteki tarihi güncelleriz.`,
  }),
  terms: both({
    en: `# Terms of Use: Glowcrew

Last updated: January 2, 2027

Glowcrew is provided by Boa Apps Studio. By using the app you accept these terms.

## The game
Glowcrew is a single-player game for entertainment. The rivals in the arena are played by the computer. The story, its ghosts and its characters are fiction. New versions may change the balance, the chapters and the rewards.

## Free game and optional purchases
The game is free and the story can be finished without paying. Gold, chests and other rewards can be earned by playing.
- The store shows the price before you confirm. No purchase is a subscription and none renews by itself.
- **Bought once:** the First Shift pack, the Night Ticket, Overtime, Neon colours and Remove ads are paid once, have no end date and stay with the store account you bought them with. The restore option in the game's shop brings them back with the same store account. A purchase made on Google Play does not carry over to the App Store, or the other way round.
- **Bought again and again:** the tip packs are added to your progress when you buy them. They cannot be restored after you use them or delete your progress.
- **Remove ads** turns off the full-screen ads after boss fights. Videos you choose to watch for a reward stay, because they start only when you tap them.
- Chests are not sold for money, and no purchase contains one.
- The store you bought from handles payments and refunds under its own terms. What you received may be taken back if a purchase is refunded.

Gold, chests and other items exist only in the game. They have no value in money and cannot be exchanged, sold or transferred.

## Your progress
Your progress is kept on your phone. We hold no copy, so we cannot bring it back if you lose your phone, delete the app or start over in the game.

## Rules of use
Do not use the app unlawfully, change it to gain rewards, or try to get around the purchase check.

## Our rights
The game, its drawings, story, music and name belong to Boa Apps Studio. The sign you draw is yours. You may share pictures and videos of the game you play.

## Liability
The app is provided as is. To the extent the law allows, we are not liable for indirect damage, including loss of progress. Nothing in these terms limits consumer rights that cannot be waived.

## Changes and contact
If these terms change, we will update this page and the date above. Questions: support@boaappstudio.com`,
    tr: `# Kullanım Koşulları: Glowcrew

Son güncelleme: 2 Ocak 2027

Glowcrew'u Boa Apps Studio sunar. Uygulamayı kullanarak bu koşulları kabul edersiniz.

## Oyun
Glowcrew eğlence amaçlı, tek kişilik bir oyundur. Arenadaki rakipleri bilgisayar oynatır. Hikâye, hayaletler ve kişiler kurgudur. Yeni sürümlerde oyunun dengesi, bölümleri ve ödülleri değişebilir.

## Ücretsiz oyun ve isteğe bağlı satın almalar
Oyun ücretsizdir ve hikâye para ödemeden bitirilebilir. Altın, sandık ve diğer ödüller oynayarak kazanılabilir.
- Fiyat, siz onaylamadan önce mağazada gösterilir. Hiçbir satın alma abonelik değildir ve kendiliğinden yenilenmez.
- **Bir kez alınanlar:** İlk Vardiya paketi, Gece Bileti, Uzun mesai, Neon renkleri ve Reklamları kaldır bir kez ödenir, süresi dolmaz ve satın aldığınız mağaza hesabında kalır. Oyunun mağazasındaki geri yükleme seçeneği bunları aynı mağaza hesabıyla geri getirir. Google Play'den alınan App Store'da, App Store'dan alınan Google Play'de geçmez.
- **Tekrar alınabilenler:** Bahşiş paketleri satın aldığınızda ilerlemenize eklenir. Kullandıktan ya da ilerlemenizi sildikten sonra geri yüklenemez.
- **Reklamları kaldır**, patron savaşından sonraki tam ekran reklamları kapatır. Ödül için izlemeyi seçtiğiniz videolar kalır, çünkü yalnızca siz dokununca başlar.
- Sandıklar parayla satılmaz ve hiçbir satın almanın içinde sandık yoktur.
- Ödeme ve iadeleri satın aldığınız mağaza kendi koşullarına göre yürütür. İade edilen bir satın almayla gelenler geri alınabilir.

Altın, sandık ve diğer öğeler yalnızca oyunun içinde vardır. Para karşılığı yoktur; değiştirilemez, satılamaz ve devredilemez.

## İlerlemeniz
İlerlemeniz telefonunuzda durur. Bizde kopyası olmadığı için telefonunuz kaybolursa, uygulamayı silerseniz ya da oyunda baştan başlarsanız geri getiremeyiz.

## Kullanım kuralları
Uygulamayı yasalara aykırı biçimde kullanmayın, ödül kazanmak için değiştirmeyin, satın alma denetimini aşmaya çalışmayın.

## Haklarımız
Oyun, çizimleri, hikâyesi, müziği ve adı Boa Apps Studio'ya aittir. Çizdiğiniz tabela sizindir. Oynadığınız oyunun resimlerini ve videolarını paylaşabilirsiniz.

## Sorumluluk
Uygulama olduğu gibi sunulur. Yasanın izin verdiği ölçüde, ilerleme kaybı dahil dolaylı zararlardan sorumlu değiliz. Bu koşullar, tüketici olarak vazgeçilemeyecek yasal haklarınızı sınırlamaz.

## Değişiklikler ve iletişim
Koşullar değişirse bu sayfayı ve üstteki tarihi güncelleriz. Sorularınız için: support@boaappstudio.com`,
  }),
  deleteData: both({
    en: `# Delete your data: Glowcrew

Last updated: January 2, 2027

Glowcrew has no account, and we run no server that holds your progress. You can delete what is on your phone right away. For the records at Google Firebase and RevenueCat, write to us.

## Data on your phone
- **Android:** Settings > Apps > Glowcrew > Storage > Clear data. Uninstalling the game also deletes everything.
- **iPhone:** delete the game from the Home Screen.

Deleted progress cannot be brought back by us. A copy may remain in your phone's own backup, at Google or in iCloud. You can delete it in your phone's backup settings.

## Usage statistics and crash reports
Turn them off in the game's settings to stop new records. Existing records are not linked to your name.
- **Usage statistics** are linked to the random support ID at the bottom of the game's settings. Copy it before you uninstall the game and email it to support@boaappstudio.com with the subject "Glowcrew data deletion". Without this ID we cannot tell which records are yours.
- **Crash reports** do not contain the support ID, so we cannot find the ones that came from your phone. Google Firebase Crashlytics keeps them for 90 days, then starts removing them.

## Advertising data
Ads come from Google AdMob. We hold no advertising data linked to you, so we cannot delete it for you.
- **Android:** reset or delete the advertising ID in Settings > Google > Ads. The place of this menu can differ between phones.
- **iPhone:** the game does not read the advertising identifier.
- **Europe:** change your choice in the game under Settings, "Ad privacy options".

You can see and manage what Google keeps at [My Ad Center](https://myadcenter.google.com).

## Purchase record
To check purchases, the game keeps a record at RevenueCat under the same support ID. To have it deleted, email support@boaappstudio.com with the subject "Glowcrew data deletion" and include your support ID, or your store order number if you have one. Without either we may not be able to tell which record is yours.

We will reply within 30 days. Records that the law requires us to keep may remain for as long as needed. Google and Apple keep your order history in their stores, and we cannot delete it. Having the record deleted is not a refund.`,
    tr: `# Verilerinizi silin: Glowcrew

Son güncelleme: 2 Ocak 2027

Glowcrew'da hesap yoktur, ilerlemenizi tutan bir sunucumuz da yoktur. Telefonunuzdakileri hemen silebilirsiniz. Google Firebase ve RevenueCat'teki kayıtlar için bize yazın.

## Telefonunuzdaki veriler
- **Android:** Ayarlar > Uygulamalar > Glowcrew > Depolama > Verileri temizle. Oyunu kaldırmak da hepsini siler.
- **iPhone:** Oyunu ana ekrandan silin.

Silinen ilerlemeyi biz geri getiremeyiz. Telefonunuzun kendi yedeğinde, Google'da veya iCloud'da bir kopya kalabilir. Bunu telefonunuzun yedekleme ayarlarından silebilirsiniz.

## Kullanım istatistikleri ve çökme raporları
Yeni kayıt oluşmaması için oyunun ayarlarından kapatın. Var olan kayıtlar adınıza bağlı değildir.
- **Kullanım istatistikleri**, oyunun ayarlarının altında görünen rastgele destek kimliğine bağlıdır. Oyunu kaldırmadan önce bu kimliği kopyalayın ve "Glowcrew veri silme" konusuyla support@boaappstudio.com adresine gönderin. Bu kimlik olmadan hangi kayıtların size ait olduğunu bulamayız.
- **Çökme raporları** destek kimliğini içermez, bu yüzden sizin telefonunuzdan gelenleri bulamayız. Google Firebase Crashlytics bunları 90 gün tutar, sonra silmeye başlar.

## Reklam verileri
Reklamlar Google AdMob'dan gelir. Bizde sizinle bağlantılı reklam verisi olmadığı için bunu sizin adınıza silemeyiz.
- **Android:** Reklam kimliğini Ayarlar > Google > Reklamlar bölümünden sıfırlayın veya silin. Bu menünün yeri telefona göre değişebilir.
- **iPhone:** Oyun reklam kimliğini okumaz.
- **Avrupa:** Seçiminizi oyunda Ayarlar bölümündeki "Reklam gizliliği seçenekleri"nden değiştirin.

Google'ın tuttuklarını [Reklam Merkezim](https://myadcenter.google.com) sayfasında görüp yönetebilirsiniz.

## Satın alma kaydı
Oyun, satın almaları denetlemek için RevenueCat'te aynı destek kimliğiyle bir kayıt tutar. Bu kaydı sildirmek için support@boaappstudio.com adresine "Glowcrew veri silme" konulu bir e-posta gönderin ve destek kimliğinizi ya da varsa mağaza sipariş numaranızı ekleyin. İkisi de yoksa hangi kaydın size ait olduğunu bulamayabiliriz.

30 gün içinde yanıt veririz. Yasaların saklamamızı istediği kayıtlar gereken süre boyunca kalabilir. Google Play ve App Store'daki sipariş geçmişinizi Google ve Apple tutar, biz silemeyiz. Kaydı sildirmek para iadesi anlamına gelmez.`,
  }),
};

export const glowcrewTr: Partial<AppData> = {
  screenshots: ["circle", "sign", "boss", "crew", "arena", "trail"].map((name) => `/screenshots/glowcrew/tr/${name}.webp`),
  screenshotAlts: [
      "Meksiko sokağında bir hayalet kalabalığının çevresine çizilen kırmızı neon çember.",
      "Mavi neon yıldızın çizildiği tahta, beş renk ve Tabelayı as düğmesi.",
      "Ekip, Tokyo’da dev bir şemsiye hayaleti olan Kasa-obake ile savaşıyor.",
      "İstanbul sokağında beş kişilik ekip: kurye, hemşire, güvenlik, fırıncı ve taksici, her birinin seviyesi yazıyor.",
      "Arena savaşı: senin ekibin, bilgisayar rakibin ekibine karşı.",
      "Işıkların yolu: Meksiko, Tokyo ve İstanbul, her patrondan bir ipucuyla.",
    ],
  ogImageAlt: "Glowcrew yazısı ve neon çemberin içinde üç hayalet.",
  tagline: "Neon çiz. Hayalet yakala. Şehri aydınlat.",
  description:
    "Glowcrew, çizerek oynadığın bir idle RPG. Hayaletleri neon bir çizgiyle çembere al, patlasınlar. Kendi neon tabelanı tasarla, senin için savaşsın. Gece vardiyası ekibin sen yokken de kazanmaya devam eder.",
  monetization: "Ücretsiz • reklamlı • isteğe bağlı satın alma",
  monetizationNote:
    "Oyun ücretsizdir ve hikâyeyi para ödemeden bitirebilirsin. Mağazada bahşiş, sen yokken daha uzun vardiya, neon renkleri ve ikinci bir ödül sırası açan Gece Bileti ve reklamları kaldırma satılır. Hiçbiri abonelik değildir.",
  adNote: "Savaşın ortasında reklam ve parayla satılan şans kutusu yoktur. Patron savaşından sonra arada bir çıkan reklamları tek bir ödemeyle kaldırabilirsin.",
  features: [
    "Parmağınla çember ve çizgi çizerek savaş",
    "Kendi neon tabelanı tasarla, savaşa katılsın",
    "Beş kişilik gece ekibi: kurye, hemşire, güvenlik, fırıncı ve taksici",
    "Meksiko, Tokyo ve İstanbul’da 15 bölüm",
    "Her şehrin sonunda bir patron ve ışıkları kimin aldığına dair bir ipucu",
    "49 bilgisayar rakibin olduğu bir arena",
    "Ekibin sen yokken 8 saate kadar kazanır",
    "Yendiğin her patrondan sonra ekibin için seçtiğin bir güç kartı",
  ],
  lastUpdated: "2 Ocak 2027",
  faqs: [
    {
      question: "İnternetsiz oynanır mı?",
      answer: "Evet. Savaşlar, hikâye ve arena internetsiz çalışır. İnternet yalnızca bir şey satın alırken, satın aldığını geri yüklerken ya da ödül için video izlerken gerekir.",
    },
    {
      question: "Gerçek kişilere karşı mı oynuyorum?",
      answer: "Hayır. Arenadaki 49 rakibin hepsini bilgisayar oynatır. Sohbet ve hesap yoktur.",
    },
    {
      question: "Ücretsiz mi?",
      answer: "Evet. Bütün hikâyeyi para ödemeden bitirebilirsin. Satın almalar isteğe bağlıdır, fiyatı onaylamadan önce mağazada görürsün.",
    },
    {
      question: "Ne zaman indirebilirim?",
      answer: "Henüz çıkmadı. Google Play ve App Store için hazırlıyoruz. Mağaza bağlantıları bu sayfada görünecek.",
    },
    {
      question: "Telefon değiştirince ne olur?",
      answer: "İlerlemen bizim bir sunucumuzda değil, telefonunda durur. Yeni telefona ancak telefonunun kendi yedeğiyle geçer. Bahşiş paketleri dışındaki satın almaları aynı mağaza hesabıyla geri yükleyebilirsin.",
    },
  ],
};
