## Haftanın sorusu: şifreli, ama kime karşı?

11\. hafta (Kısım V · Mahremiyet ve Yapay Zekâ) 2–3. haftalarda kurulan kriptografi araçlarını (simetrik/asimetrik şifreleme, anahtar değişimi, imza, PKI) gerçek mahremiyet sistemlerinde nasıl birleştirildikleriyle ele alır. Haftanın sloganı: **şifreleme içeriği gizler; mahremiyet izleri de gizlemeyi gerektirir.** Bu konu, haftanın ilk bölümünü (11.1) kapsar.

Bir uygulamanın "mesajların şifreli" demesi tek başına bir şey söylemez. Belirleyici soru şifrenin varlığı değil, **şifreyi kimin çözebildiğidir.** Tarayıcıdaki asma kilit yalnızca senin cihazınla sunucu arasındaki yolun korunduğunu gösterir; sunucu mesajı çözer, okuyabilir, saklayabilir, başka sistemlere (ör. bir yapay zekâ modeline) verebilir ve alıcıya giderken yeniden şifreler. Yani mesajın en savunmasız olduğu yer, en çok güvendiğin aracı şirketin sunucusudur. Onlarca yıl internetin varsayılan güven modeli buydu: başka seçenek olmadığı için aracıya güvenmek.

## Mahremiyet ile güvenlik aynı şey değildir

- **Güvenlik:** bir varlığı **yetkisiz** erişime karşı korumak. Genellikle "dışarıdaki düşmana" karşı bir problemdir.
- **Mahremiyet (privacy):** **yetkili** tarafların bile kişisel veriyi hangi amaçla, ne kadar ve ne süreyle işleyebileceğini sınırlamak. Çoğu zaman "içerideki meşru aktöre" karşı bir tasarım problemidir.

Kitabın örneği: kırılamayan, çok güvenli bir hastane veritabanı, çalışanlar gereksiz yere hasta kayıtlarını okuyorsa yine mahremiyeti ihlal eder. Sonuç: güvenlik açısından kusursuz bir sistem, veriyi gereğinden fazla topluyor, süresiz saklıyor ya da üçüncü taraflara satıyorsa mahremiyet açısından felakettir. Tersine, hiç toplanmayan veri en güçlü korumadır, çünkü **var olmayan veri çalınamaz.** Bu ilke haftanın altın kuralı olan **veri minimizasyonudur** (bkz. [GDPR ve KVKK](topic:privacy-gdpr-kvkk-principles)).

## Taşıma şifrelemesinin anatomisi

`https://` bağlantısında tarayıcı ile sunucu arasında [TLS](topic:tls-13) çalışır. TLS 1.3 (2018) el sıkışması:

1. Taraflar sürüm ve şifre takımında anlaşır.
2. Sunucu sertifikasıyla kimliğini kanıtlar (3. haftadaki PKI).
3. Genellikle geçici (ephemeral) Diffie–Hellman ile yalnızca o oturuma özgü simetrik anahtar üretilir.
4. Sonraki tüm veri bu anahtarla bir **AEAD** şemasıyla (AES-GCM veya ChaCha20-Poly1305) hem şifrelenir hem bütünlüğü korunur (ayrıntı: [AEAD ve nonce disiplini](topic:privacy-aead-nonce-discipline)).

Bu, ağdaki pasif dinleyicilere (kafe Wi-Fi'si, internet servis sağlayıcısı, ağdaki saldırgan) karşı mükemmel bir kalkandır. Ama TLS yalnızca **cihaz ↔ sunucu bacağını** korur. Bir mesajlaşma uygulamasında mesaj sunucuda düz metne döner; sunucudan alıcıya giden ikinci bacak ayrı bir TLS tüneliyle korunur, fakat **iki tünelin ortasında, sunucunun içinde veri açıktır.** Uçtan uca şifrelemenin kapattığı boşluk tam olarak budur.

## Uçtan uca şifreleme: sunucu kör bir postacı

**Uçtan uca şifrelemede (end-to-end encryption, E2EE)** anahtarlar yalnızca konuşan iki uçta bulunur. Sunucu şifreli paketi bir uçtan alıp diğerine iletir ama içine bakamaz; artık güvenilen bir sır sahibi değil, yalnızca bir postacıdır.

| Model              | Sunucunun rolü                                   |
| ------------------ | ------------------------------------------------ |
| Taşıma şifrelemesi | Sunucu içeriği düz metin olarak görür ("okur")   |
| E2EE               | Sunucu yalnızca kör aktarıcıdır, içeriği göremez |

Pratik sonuç: taşıma modelinde mahkeme kararı gelirse veya sunucu ele geçirilirse tüm içerik okunabilir durumdadır. E2EE'de sunucuda yalnızca anlamsız şifreli veri vardır; sağlayıcı "çözebileceğimiz içerik yok" diyebilir, çünkü gerçekten yoktur. Kitap buna "sıfır-bilgi mimarisi" veya "sağlayıcının bile göremediği tasarım" da der. WhatsApp, Signal, iMessage ve Google Messages'ın RCS uygulaması mesaj içeriğini bu modelle korur. Ancak **E2EE yalnızca içeriği korur**; kimin kiminle ne zaman konuştuğu, yani metadata, çoğu zaman sunucuda görünür kalır (bkz. [Metadata](topic:privacy-metadata-traffic-analysis)).

## Üç güven modelinin karşılaştırması

| Ölçüt                                    | Şifresiz | Taşıma (TLS) | Uçtan uca (E2EE)   |
| ---------------------------------------- | -------- | ------------ | ------------------ |
| Ağdaki dinleyici okur mu?                | Evet     | Hayır        | Hayır              |
| Sunucu içeriği okur mu?                  | Evet     | Evet         | Hayır              |
| Mahkeme kararıyla içerik verilebilir mi? | Evet     | Evet         | Hayır (içerik yok) |
| Metadata korunur mu?                     | Hayır    | Kısmen       | Genelde hayır      |
| Kullanım/kurulum kolaylığı               | En kolay | Kolay        | Değişken           |

Belirleyici eksenler: sağlayıcı içeriği görüyor mu, geçmiş bir anahtar sızıntısında korunuyor mu, kullanımı ne kadar kolay. En çarpıcı satır mahkeme kararı satırıdır: E2EE'de sağlayıcının verecek içeriği yoktur. Bu hem kullanıcı için güçlü bir koruma hem de yasa koyucularla süren tartışmanın (kripto savaşları) kaynağıdır.

## "Şifreli" pazarlama tuzağı: dört yanılgı

1. **"Şifreli" her zaman E2EE demektir.** Hayır. Çoğu platform yalnızca taşıma katmanını şifreler ve içeriği sunucuda düz metin işler (arama, reklam, yedekleme için). Ayırt edici soru: **"Sağlayıcı isteseydi mesajımı okuyabilir miydi?"** Yanıt "teoride evet" ise bu E2EE değildir.
2. **E2EE her zaman açıktır.** Birçok uygulamada varsayılan değildir veya yalnızca "gizli sohbet" modunda çalışır.
3. **Yedekler de korunur.** Bulut yedeklemesi çoğu zaman E2EE'yi baypas eder; sohbetin düz metin ya da sağlayıcının çözebildiği bir anahtarla yedeklenmesi tüm korumayı boşa çıkarabilir.
4. **E2EE metadata'yı da gizler.** Hayır; içeriği gizler, "kim kime ne zaman" bilgisini genelde gizlemez.

## Çözümlü alıştırmalar (11.1.7)

**Alıştırma 1.1 — Güven modelini teşhis et.** Kurumsal e-posta sistemi gelen kutularını sunucuda saklıyor ve yöneticiye "içerik arama" sunuyor. E2EE olabilir mi?
**Çözüm:** Hayır. Sunucu tarafında içerik araması için sunucunun mesajları düz metin olarak (veya sağlayıcının çözebildiği bir anahtarla) görebilmesi gerekir; E2EE'de sunucu içeriği göremez. Sistem en fazla taşıma şifrelemesi + sunucuda şifreli depolama sunar; anahtar sağlayıcıda olduğu için E2EE değildir.

**Alıştırma 1.2 — Tehdit modeline göre seçim.** (a) E-ticaret ödeme sayfası, (b) gazetecinin gizli kaynakla haberleşmesi.
**Çözüm:** (a) Karşı taraf zaten sunucudur (satıcı) ve ödemeyi işlemek için veriyi görmelidir; amaç ağdaki dinleyiciye karşı korumaktır, doğru araç taşıma şifrelemesidir (HTTPS). (b) Tehdit, sağlayıcıya gelen yasal talepler ve sunucu ele geçirmeleridir; sağlayıcının bile içeriği görememesi gerekir, yani E2EE şarttır. **Tehdit modeli aracı belirler.**

Alıştırma 1.3 (nonce tekrarı) [AEAD konusunda](topic:privacy-aead-nonce-discipline) çözülmüştür.

**Ek açıklama (kaynak dışı):** Tablodaki "metadata: TLS kısmen" satırı şöyle okunmalıdır: TLS ağdaki dinleyiciden URL yolu ve içerik gibi bilgileri gizler, ama bağlanılan IP adresi, zamanlama ve trafik boyutu görünür kalır; sunucu ise her şeyi görür. Kitabın "sıfır-bilgi mimarisi" dediği şey, [sıfır-bilgi ispatı](topic:privacy-zero-knowledge-mpc) adlı kriptografik protokolle karıştırılmamalıdır. Ayrıca Alıştırma 1.1'deki sonuç "sunucu tarafı" arama içindir: bazı E2EE sistemler aramayı istemcide, cihazdaki çözülmüş kopya üzerinde yapar.
