## E2EE'nin zor soruları

"İki uç anahtarları paylaşsın, gerisi kriptografi" kulağa basit gelir; gerçek dünyada üç zor soru vardır:

1. Hiç karşılaşmamış, güvenli kanalı olmayan iki kişi **nasıl ortak bir sır kurar?**
2. Karşı taraf **çevrimdışıyken** (telefonu kapalıyken) ilk mesaj nasıl şifreli gönderilir?
3. Bir gün cihaz ele geçirilip anahtarlar çalınırsa **geçmiş ve gelecek** konuşmalar nasıl korunur?

İlk iki soruyu **X3DH**, üçüncüsünü [Double Ratchet](topic:privacy-signal-double-ratchet) yanıtlar.

## Kısa tarihçe

Signal protokolünü **Moxie Marlinspike ve Trevor Perrin** geliştirdi. Kökleri 2010'ların başındaki açık kaynak **TextSecure** uygulamasına (Open Whisper Systems) dayanır; zamanla bugünkü Signal uygulamasına dönüştü. Belgeleri açık yayımlandı ve kriptografide alışılmadık biçimde bağımsız akademik incelemeye açıldı. Bugün Signal'ın yanında **WhatsApp, Google Messages, Facebook Messenger'ın gizli sohbetleri** ve başka ürünlerde çalışır. Açık, incelenmiş ve yaygın olması onu modern E2EE'nin **fiilî standardı** yapar.

## X3DH: çevrimdışı biriyle anahtar anlaşması

**X3DH (Extended Triple Diffie–Hellman)** protokolün ilk yarısıdır. Sorun: Ayşe, Barış'a yazmak istiyor ama Barış çevrimdışı, anlık el sıkışma yapılamaz. Çözüm: her kullanıcı kayıt olurken sunucuya **açık anahtar demeti (prekey bundle)** yükler. Hepsi açık anahtar olduğu için sunucuda durmaları zarar vermez.

| Anahtar                            | Ömür                                          | Rolü                                       |
| ---------------------------------- | --------------------------------------------- | ------------------------------------------ |
| Kimlik anahtarı **IK**             | Uzun ömürlü, kalıcı kimlik                    | Kimlik doğrulama                           |
| İmzalı ön-anahtar **SPK**          | Orta ömürlü, düzenli yenilenir; IK ile imzalı | Barış'ın bu anahtarı onayladığını kanıtlar |
| Tek seferlik ön-anahtarlar **OPK** | Her konuşmaya bir tane, kullanılınca atılır   | Taze rastgelelik, ileri gizliliğe katkı    |

Ayşe ayrıca o konuşmaya özgü bir **geçici anahtar EK_A** üretir. Notasyon: DH(X, Y) = X'in özel bileşeni ile Y'nin açık bileşeni arasındaki Diffie–Hellman (genellikle X25519 eğrisinde).

## Dört DH hesabı

"Üçlü" adına rağmen, OPK varsa **dört** DH birleştirilir:

| Hesap | Diffie–Hellman  | Ne sağlar?                                                |
| ----- | --------------- | --------------------------------------------------------- |
| DH1   | DH(IK_A, SPK_B) | Ayşe'nin kimliğini Barış'ın orta ömürlü anahtarına bağlar |
| DH2   | DH(EK_A, IK_B)  | Barış'ın kimliğini doğrular (yalnız Barış'ın IK'si)       |
| DH3   | DH(EK_A, SPK_B) | Taze geçici anahtarla ileri gizlilik                      |
| DH4   | DH(EK_A, OPK_B) | Tek seferlik anahtarla ek tazelik (varsa)                 |

Ana sır: **SK = KDF(DH1 ∥ DH2 ∥ DH3 ∥ DH4)**. Ayşe ilk mesajın başlığında IK_A ve EK_A açık anahtarlarını (ve kullanılan OPK'nin kimliğini) gönderir. Barış çevrimiçi olunca aynı dört DH'yi kendi özel anahtarlarıyla **ters yönden** hesaplar ve aynı SK'ye ulaşır; çünkü DH simetriktir: DH(IK_A, SPK_B) = DH(SPK_B, IK_A).

## Gönderen tarafın akışı (Kod 11.3'ün özü)

```python
def x3dh_gonderen(IK_A, demet):
    IK_B, SPK_B, imza, OPK_B = demet.ik, demet.spk, demet.spk_imzasi, demet.opk
    if not imza_dogrula(IK_B, SPK_B, imza):          # 1) ATLANAMAZ
        raise Exception("SPK imzasi gecersiz - ortadaki adam olabilir")
    EK_A = dh_anahtar_uret()                          # 2) taze gecici anahtar
    girdi = DH(IK_A.ozel, SPK_B) + DH(EK_A.ozel, IK_B) + DH(EK_A.ozel, SPK_B)
    if OPK_B is not None:
        girdi += DH(EK_A.ozel, OPK_B)                 # 3) dh4
    SK = HKDF(F + girdi, bilgi=b"X3DH")               # 4) F: sabit dolgu on-eki
    baslik = {"IK_A": IK_A.acik, "EK_A": EK_A.acik,
              "kullanilan_OPK": OPK_B.id if OPK_B else None}
    return SK, baslik
```

Üç güvenlik ayrıntısı:

1. **İmza doğrulaması atlanamaz.** Ayşe SPK_B'nin Barış tarafından imzalandığını doğrulamazsa, kötü niyetli sunucu kendi ürettiği ön-anahtarı "Barış'ın" diye sunar ve MITM kapıyı bulur. İmza, SPK_B'yi Barış'ın uzun ömürlü kimliğine **çıpalar**.
2. **EK_A her konuşmada taze üretilir ve sonra silinir**; ileri gizlilik buradan doğar.
3. **Dört DH birlikte kullanılır**: DH2 Barış'ın, DH1 Ayşe'nin kimliğini kanıtlar; DH3 ve DH4 tazelik ekler. Hiçbir tek DH hem kimlik doğrulama hem ileri gizlilik veremez.

## Sezgi: kilitli posta kutusu

Barış apartman girişine çok kilit delikli bir posta kutusu asar ve deliklerin "kalıplarını" (açık anahtarlar) herkese açık panoya (sunucu) koyar. Ayşe panodan kalıpları alıp yalnız ikisinin üretebileceği bileşik anahtarı hesaplar, mektubu kilitleyip kutuya atar; Barış'ın eve gelmesini beklemez. Barış gelince kendi özel parçalarıyla aynı anahtarı üretip mektubu açar. Tek seferlik ön-anahtarlar, her yeni gönderen için bir kez kullanılıp atılan taze bir kilit deliğidir.

## Çözümlü alıştırma 3.3 — Dört DH'nin rolü

**Soru:** X3DH'de yalnızca DH3 = DH(EK_A, SPK_B) kullansaydık (kimlik anahtarları hiç karışmasaydı) hangi özellik kaybolurdu?
**Kitabın çözümü:** **Kimlik doğrulama** kaybolurdu. DH3 hiçbir tarafın uzun ömürlü kimlik anahtarını içermez; ortadaki saldırgan kendi geçici anahtarlarıyla iki tarafla ayrı sırlar kurabilir: şifreli ama kimliksiz kanal. DH1 ve DH2 ortak sırrı iki tarafın kimlik anahtarına bağlayarak bunu engeller; bu yüzden dört DH birlikte kullanılır.

**Ek açıklama (kaynak dışı):** Kitabın cevabındaki ana sonuç (kimlik doğrulama kaybolur) doğrudur, ama bir inceliği vardır. Ayşe SPK_B üzerindeki imzayı doğruluyorsa, saldırgan SPK_B'nin özel anahtarını bilmeden Ayşe'ye karşı Barış'ı taklit edemez; yani Barış tarafı imza sayesinde dolaylı olarak doğrulanmış kalır. Asıl tamamen kaybolan **Ayşe'nin kimlik doğrulamasıdır**: SK'ye IK_A hiç girmediği için Barış mesajı kimin gönderdiğini bilemez ve herkes "Ayşe" olarak yazabilir. DH2 ise Barış'ın kimliğini doğrudan IK_B'ye bağlar; SPK orta ömürlü olduğundan ve sızabileceğinden yalnız imzaya güvenmek daha zayıftır.

**Ek açıklama (kaynak dışı):** Kod içindeki F, X25519 için 32 adet 0xFF baytından oluşan sabit bir önektir. Sunucudaki OPK'ler tükenirse protokol üç DH ile devam eder. Signal 2023'te X3DH'yi **PQXDH**'ye yükseltti: dört DH'ye ek olarak post-kuantum bir KEM (Kyber/ML-KEM) kapsüllemesi de SK'ye katılır; amaç "kaydet-şimdi-çöz-sonra" tehdidine karşı ilk anahtar anlaşmasını korumaktır.
