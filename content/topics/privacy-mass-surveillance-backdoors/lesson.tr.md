## 2013 ifşaları: alanı değiştiren olay

Mahremiyet teknolojilerinin neden bu kadar önemsendiğini anlamak için 2013'e bakmak gerekir. **Edward Snowden** adlı bir istihbarat müteahhidi, ABD ve müttefik istihbarat teşkilatlarının internet ve telefon trafiği üzerindeki geniş çaplı **kitlesel gözetim** (mass surveillance) programlarına ait çok sayıda gizli belgeyi gazetecilere sızdırdı. "Devlet beni izliyor mu?" endişesi soyut olmaktan çıktı; bu haftanın tekniklerinin yaygınlaşması kısmen bu dönemin ürünüdür. İfşalar ABD Ulusal Güvenlik Ajansı'nın (**NSA**) programlarıyla ilgiliydi.

## Öne çıkan iddialar

- İletişim **metadata**'sının toplu hâlde toplanması (bkz. [metadata](topic:privacy-metadata-traffic-analysis)).
- Büyük teknoloji şirketlerinin verilerine erişim sağlanması.
- **Şifreleme standartlarını zayıflatma** girişimleri. Özellikle bir rastgele sayı üretimi standardının, [Dual_EC_DRBG](glossary:dual-ec-drbg)'nin kasıtlı zafiyet içerdiğine dair güçlü kaygılar standardın terk edilmesine yol açtı ve "standartlara güvenebilir miyiz?" sorusunu doğurdu (bkz. [kriptografik rastgelelik](topic:cryptographic-randomness)).

## Sonrasında değişen manzara

Snowden tartışmalı bir figürdür: kimine göre kahraman‑ihbarcı, kimine göre hain. Ama teknoloji ve hukuk üzerindeki etkisi tartışılmazdır:

- web'de **varsayılan HTTPS** yaygınlaştı,
- mesajlaşma uygulamaları **E2EE**'yi standart yaptı,
- **mahremiyet mühendisliği** akademik ve ticari olarak ivme kazandı.

## Güvenlik–mahremiyet ikilemi

- **Bir yan:** kolluk ve istihbarat, terör ve ağır suçları önlemek için iletişime erişmek ister.
- **Öbür yan:** mahremiyet savunucuları, herkesi izleyen sistemin masum yurttaşları da kapsadığını, kötüye kullanıma açık olduğunu ve demokratik toplumun temelini aşındırdığını savunur.

## "İyilere açılan arka kapı" neden imkânsız?

Sık gelen öneri: "Kolluğun erişebileceği bir **arka kapı** bırakalım." **Bruce Schneier** gibi kriptografların ezici çoğunluğu, yalnızca iyi niyetli devletlere açık, kötülere kapalı bir arka kapının mümkün olmadığını vurgular:

- Bir kez zafiyet varsa, onu bulan **herkes** kullanabilir: düşman devletler, suçlular, iç tehditler.
- Şifreleme **ya herkes için sağlamdır ya hiç kimse için**; seçici zafiyet inşa etmenin bilinen bir yolu yoktur.
- Bu, [Clipper çipi](glossary:clipper-chip) tartışmasından (90'ların kripto savaşları, [anahtar emaneti](glossary:key-escrow)) beri değişmeyen bir gerçektir.
- "Arka kapının anahtarı" da çalınabilir, sızabilir, kötüye kullanılabilir bir **varlıktır**.

Sonuç: bu yalnızca bir mahremiyet tartışması değil, aynı zamanda bir **güvenlik** tartışmasıdır; zayıflatılmış şifreleme herkesin güvenliğini birden zayıflatır.

## "Saklayacak bir şeyim yok" yanılgısı

İlk bakışta makul görünen bu argüman, mahremiyetin ne olduğunu yanlış anlar. Kaynak iki temel gerekçe verir:

1. **Mahremiyet kötü bir şey saklamak değildir;** hangi bilginin kiminle paylaşılacağına **senin karar vermendir**. Banyoya perde çekmek suç işlediğin anlamına gelmez, sınır koyduğun anlamına gelir.
2. **Bugün zararsız olan yarın zararlı olabilir:** yasalar, yönetimler ve bağlamlar değişir; bir adres, üyelik veya konum geçmişi farklı bir rejimde yurttaşın aleyhine kullanılabilir. Mahremiyet, gelecekteki kötüye kullanıma karşı bugünden kurulan bir **sigortadır**.

Ek olarak mahremiyet **kolektiftir**: sen vazgeçtiğinde seninle iletişim kuran herkesin mahremiyetini de zayıflatırsın.

Yaygın aforizma: "Saklayacak bir şeyin olmadığı için mahremiyeti umursamamak, söyleyecek bir şeyin olmadığı için ifade özgürlüğünü umursamamak gibidir."

## Alıştırma 8.1 — Argümanı çürüt

**Soru:** Arkadaşın "Devlet tüm mesajları okuyabilsin, ben suç işlemiyorum ki" diyor. İki farklı gerekçeyle eleştir.

**Çözüm:**

1. **Teknik:** "Yalnızca iyilere açık" erişim mekanizması inşa edilemez; herkese açılan zafiyeti düşman devletler ve suçlular da kullanır, yani arkadaşın dâhil herkes daha güvensiz olur.
2. **Toplumsal:** Mahremiyet gelecekteki kötüye kullanıma karşı sigortadır; bugün masum veri değişen yasa ve bağlamlarda zararlı olabilir. Ayrıca mahremiyet kolektiftir; arkadaşının vazgeçişi onunla haberleşen herkesi etkiler.

**Ek açıklama (kaynak dışı):** Kaynak bir yerde arka kapının "matematiksel olarak imkânsız" olduğunu söyler; daha kesin ifade, kaynağın da kullandığı "seçici zafiyet inşa etmenin **bilinen** bir yolu yoktur" ifadesidir. Tartışma özünde teknik‑pratik bir risk tartışmasıdır: anahtar emaneti gibi sistemler kurulabilir, ancak anahtarın korunması, kimin erişeceği ve kötüye kullanım riskleri çözülemeyen sorunlar yaratır. Dual_EC_DRBG, NIST'in SP 800‑90A önerisinden 2014'te çıkarıldı.
