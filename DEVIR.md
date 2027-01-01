# Devir notu: yeni site (28 Aralık 2026)

Bu iş artık "boa app studio app idea" projesinde sürüyor. Dal: `claude/keen-edison-w76sdn`.
`main`'e birleştirilmedi, pull request açılmadı, canlıya çıkmadı.

## Değişmez kural

Yayındaki adresler değişmez, çünkü mağazalar bu sayfalara link veriyor. `?lang=tr` adresleri ve yönlendirmeler de buna dahil.

## Biten

- Ana sayfa, `/apps`, 7 uygulama sayfası (İngilizce ve Türkçe), destek sayfası
- Gizlilik, koşullar, veri silme ve çerez sayfalarının görünümü. Metinleri aynı kaldı, yalnızca dil düğmesi "EN / TR" yerine "English / Türkçe" oldu
- A ikonu: `public/icon.svg`, `logo.png`, `logo-wordmark.webp`, favicon'lar, `apple-touch-icon.png`, `android-chrome-*`, `og-image.jpg`
- SEO: Türkçe sayfalara kendi canonical adresi ve hreflang, iki dilli site haritası, düzeltilmiş JSON-LD (`lib/seo.ts`)
- AEO: `/llms.txt` uygulama verisinden üretiliyor (`app/llms.txt/route.ts`), SSS yanıtları bütün uygulamalar için doğru (`data/faq.ts`)
- `.agent/rules/development.md` yeni tasarıma göre güncellendi

Yarım kalan sayfa yok.

## Tasarım kararları

- Kullanıcı tasarımı Claude Design'da onayladı ve A ikonunu seçti: https://claude.ai/artifact/CKHSQPt5Qx62zcrT7wZC75
- Fikir: "Seven apps. One hungry boa." Boa, uygulama ikonlarını yutmuş. Çizim `components/BoaHero.tsx`, ikon `components/BoaMark.tsx`
- Her uygulamanın renkleri, kısa adı ve üç adımı `data/app-themes.ts` içinde. Yeni uygulama buraya da eklenmeli
- Başlıklar Gabarito, metin Onest. Stüdyo renkleri `app/globals.css` içinde

## main ile durum

Dal `0c6f787` üzerinden açıldı. PR 27 (Kasetro sayfaları) ve PR 28 (mağaza linkleri) dalda var.
PR 29 (reklam bilgisi) ve PR 30 (Kasetro'nun Türkçe ekran görüntüleri) yok. Birleştirirken iki çakışma çıkıyor:

- `data/faq.ts`: iki taraf da "her uygulamada reklam yok" düzeltmesini yaptı. Bu daldaki sürüm yeni SSS'nin tamamı
- `public/llms.txt`: main'de düzeltildi, bu dalda silindi. Geri gelmemeli, yerini `app/llms.txt/route.ts` aldı

PR 30'un görselleri çakışmıyor.

## 92 referans adresi

`docs/devir/eski-site-92-adres.json`: yeniden tasarımdan önceki kodun (`0c6f787`) yerel derlemesinden alındı, canlı siteden değil.
Her adresin durum kodu, yönlendirmesi, başlığı, linkleri, bölüm kimlikleri ve metni var: 81 adres 200, 9 adres 308, 2 adres bilerek 404.

Yeniden karşılaştırmak için:

```bash
npx next build
npx next start -p 3111
```

Sonra ikinci bir terminalde:

```bash
node docs/devir/tara.mjs yeni.json 3111
node docs/devir/karsilastir.mjs docs/devir/eski-site-92-adres.json yeni.json
```

`BAD 0` beklenir. `TEXT` satırlarında yalnızca EN/TR düğmesinin değişen yazısı görünmeli.

## Son kontroller

Derleme, tip kontrolü ve lint temiz, `npm test` 8/8 geçti, adres karşılaştırması `BAD 0`.
70 sayfa 320 ve 360 piksel genişlikte denendi, yana taşan yok.

## İkinci tasarım turu (28 Aralık 2026)

Kullanıcı pembeyi ve genel renkleri beğenmedi, uygulama sayfalarının tanıtım sayfası gibi olmasını ve "Nasıl çalışır?" bölümünün denenebilmesini istedi. Yukarıdaki "Seven apps. One hungry boa." fikri bırakıldı.

- Ana sayfa "Boa Sokağı": `components/Street.tsx` (kayan sokak), `components/Shopfront.tsx` (bir dükkân), `components/ShopGrid.tsx` (alttaki liste), metinler `data/home-copy.ts` (EN/TR, sayılar uygulama listesinden gelir). Kullanıcı üç çizimi de beğendi ve yeni uygulama eklemeye hangisinin uygun olduğunu sordu, sokak bu yüzden seçildi. Kullanıcının kesin onayı bekleniyor
- Yeni uygulama eklemek: `data/apps.ts` (kayıt ve mağaza linki) yeterli, dükkân ikonla açılır. Kısa ad, cümle ve renk için `data/app-themes.ts`, vitrin için `data/shops.ts`, "Bugün neye ihtiyacın var?" cümlesi için `data/home-copy.ts` içindeki `needs`. Google Play linki yoksa dükkânda "Yakında" kepengi çıkar. 8 ve 12 uygulamayla denendi
- Menü ve sayfa altı `?lang=tr` olan sayfalarda Türkçe (`components/LocaleText.tsx`). `/apps` ve `/support` da iki dilli. Yalnızca sitenin genel yasal sayfaları İngilizce
- Uygulama sayfasının üstündeki animasyon: `components/ScreenLoop.tsx`. Klasör, ölçü ve kare açıklamaları `data/app-themes.ts` içindeki `loop` alanında (3 veya 4 kare), dosyalar `public/screenshots/<uygulama>/<dil>/loop-N.webp`. Gerçek mağaza ekranlarından kesildi. Vitrindeki parçalar (`stand`) uygulamaların kendi çizimleri. Durdurma düğmesi `components/MotionButton.tsx`
- Denemeler: `components/AppDemo.tsx`, yedi uygulama, EN/TR, her biri `data/app-themes.ts` içindeki üç adımla aynı
- Uygulama sayfası: `components/AppPitchPage.tsx`, metinler `data/pitch/`, liste `data/app-pitch.ts`. Yedi uygulamanın hepsi bu düzende. Kaydı olmayan yeni uygulama eski düzeni (`AppLanding.tsx`) kullanır
- Kasetro'nun yayın sürümünde radyo yok: tanıtım metinlerinden ve görsellerden çıkarıldı, yasal metinlere dokunulmadı
- Kullanıcı Boa Sokağı'nı 28 Aralık 2026'da onayladı ("evet guzel bu skeidle yapalim"). Pembe; ikon, favicon, logo ve paylaşım görsellerinden de kalktı. Paylaşım görseli iki dilde: `og-image.jpg`, `og-image-tr.jpg`
- Kasetro'nun ikinci görseli artık Raf ekranı. İzin ekranı galerinin sonunda. Bir görsel değişince dosyaya yeni ad ver, yoksa önbellek eskisini gösterir
- Dil seçimi başlıkta, bayraklı açılır menü: `components/LanguageMenu.tsx`. Yalnızca iki dilli sayfalarda görünür (sitenin genel yasal sayfaları İngilizce)

- Ciltara eklendi: yasal sayfalar 28 Aralık 2026'da yayında, metinler `data/ciltara-legal.ts` içinde ve uygulamanın `docs/web/` taslaklarıyla aynı kalmalı. Dükkânı ve sayfası `data/pitch/ciltara.ts`, görseller Ciltara'nın mağaza ekranları ve kendi kitap çizimleri.

- Glowcrew (oyun) eklendi: `data/glowcrew-legal.ts`, `data/pitch/glowcrew.ts`, denenebilir oyun `components/GlowcrewDemo.tsx`, çizimler oyunun kendi `art.js` dosyasından (`public/shops/glowcrew`). Mağazada değil, mağaza bağlantısı yok. İlk sürüm 15 bölüm ve 3 şehir, arena rakipleri bilgisayar. Renkler oyunun lunapark takımı: nane, kırmızı tente, krem. Eksik: yeni görünümdeki ekran görüntüleri, ikon ve paylaşım görseli (şu ankiler eski koyu görünümden, bunlarla yayınlanmaz), gizlilik metninin yayın sürümüyle karşılaştırılması

## Kalan işler

`main` alındı, çakışma yok. Yılan küçüldü, destek adresi her yerde support@boaappstudio.com oldu. Bu yüzden karşılaştırmada e-posta satırları da değişmiş görünür.

1. Kullanıcı "How it works / Nasıl çalışır?" adımlarını okusun (`data/app-themes.ts`). Uygulama verisinden yazıldı, kullanıcı henüz onaylamadı
2. Kullanıcının onayıyla birleştir ve yayınla
3. Yayından sonra mağazalardaki linkleri canlıda dene ve site haritasını Search Console'da kontrol et

## Bilinen eksikler

- Türkçe sayfalarda Google Play rozetinin görseli İngilizce
- Canlı sitede art arda istek atınca Vercel 403 güvenlik sayfası çıktı, aralıklı üç istek 200 döndü. Arama botlarının erişimi test edilmedi
