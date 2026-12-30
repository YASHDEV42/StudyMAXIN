## Neden yalnızca gizlilik yetmez?

AEAD (Authenticated Encryption with Associated Data) bu haftanın her sisteminde (TLS, Signal, GPG) karşımıza çıkar. Klasik şifreleme yalnızca **gizlilik** sağlar: veriyi okunamaz yapar. Ama saldırgan şifreli metni değiştirebilir ve çözen taraf bunu fark etmeyebilir. AEAD tek bir işlemde iki şeyi birleştirir:

- **Gizlilik:** şifreleme.
- **Bütünlük ve kimlik doğrulama:** kurcalamayı yakalayan bir **etiket (authentication tag)**.

Ek olarak **ilişkili veri (associated data)** alanını kabul eder: bu alan **şifrelenmez ama bütünlüğü korunur.** Örnek: bir mesaj başlığı gizli değildir ama değiştirilmemelidir.

## Girdiler ve çıktılar

|       | Sembol | Açıklama                                                                                                  |
| ----- | ------ | --------------------------------------------------------------------------------------------------------- |
| Girdi | K      | Simetrik anahtar                                                                                          |
| Girdi | N      | Nonce: her mesajda farklı olması gereken tek kullanımlık sayı (gizli değildir, pakete eklenip gönderilir) |
| Girdi | M      | Düz metin                                                                                                 |
| Girdi | A      | İsteğe bağlı ilişkili veri                                                                                |
| Çıktı | C      | Şifreli metin                                                                                             |
| Çıktı | T      | Kimlik doğrulama etiketi                                                                                  |

Çözen taraf T'yi yeniden hesaplar. **Tek bir bit bile değişmişse çözme başarısız olur ve düz metin hiç açığa çıkmaz.**

## Doğru ve yanlış kullanım (Kod 11.1'in özü)

```python
# DOGRU: her mesaj icin taze, tekrar etmeyen nonce
def sifrele(anahtar, mesaj, baslik):
    nonce = rastgele_bytes(12)          # 96 bit, her cagrida yeni
    sifreli, etiket = AES_GCM_enc(anahtar, nonce, mesaj, iliskili=baslik)
    return nonce + sifreli + etiket     # nonce gizli degil, birlikte gonderilir

def coz(anahtar, paket, baslik):
    nonce, sifreli, etiket = paket_ayikla(paket)
    # etiket tutmazsa istisna -> kurcalama yakalanir
    return AES_GCM_dec(anahtar, nonce, sifreli, etiket, iliskili=baslik)

# YANLIS: sabit nonce -> ayni (anahtar, nonce) iki kez kullanilir
nonce = b"000000000000"
c1 = AES_GCM_enc(anahtar, nonce, mesaj1)
c2 = AES_GCM_enc(anahtar, nonce, mesaj2)   # gizlilik cokebilir
```

## Nonce tekrarı neden ölümcül?

AES-GCM gibi **sayaç kipli** AEAD'lerde **(anahtar, nonce) çifti asla tekrar etmemelidir.** Tekrar ederse:

1. Aynı anahtar akışı (keystream) üretilir; **C1 ⊕ C2 = M1 ⊕ M2** olur ve saldırgan düz metinler hakkında bilgi kazanır.
2. GCM'in **kimlik doğrulama anahtarı kurtarılabilir**; yani kurcalama koruması da çöker (sahte mesaj üretilebilir).

Çözüm yolları:

- Her mesajda kriptografik olarak taze bir nonce (rastgele 96 bit),
- veya asla tekrar etmeyen bir **sayaç**,
- en sağlamı: Signal'daki gibi **her mesaja taze anahtar veren cırcır** tasarımı. Kitap bunu, ileri gizliliğin yanında nonce tekrarını yapısal olarak imkânsız kılan bir "mühendislik zarafeti" olarak sunar (bkz. [Double Ratchet](topic:privacy-signal-double-ratchet)).

**İlişkili veri alanına mesaj başlığını** (gönderen, sıra numarası, DH açık anahtarı) koymak, saldırganın başlığı sessizce değiştirmesini engeller: başlık gizli değildir ama **dokunulmazdır.**

## Çözümlü alıştırma 1.3 — Nonce tekrarının bedeli

**Soru:** Bir geliştirici AES-GCM'de hız için nonce'u sabit tutuyor. Neden ölümcül, doğru çözüm ne?
**Çözüm:** AES-GCM bir sayaç kipidir; (anahtar, nonce) tekrar edince aynı anahtar akışı üretilir. İki şifreli metnin XOR'u iki düz metnin XOR'una eşit olur, saldırgan içerik hakkında bilgi kazanır; ayrıca GCM'in kimlik doğrulama anahtarı kurtarılabilir ve kurcalama koruması da çöker. Doğrusu: her mesajda taze rastgele 96 bit nonce ya da tekrar etmeyen sayaç; en sağlamı her mesaja taze anahtar veren cırcır yapısı.

**Ek açıklama (kaynak dışı):** Rastgele 96 bit nonce kullanıldığında NIST SP 800-38D, aynı anahtarla yaklaşık 2^32 mesajdan fazlasını şifrelememeyi önerir; çok yüksek hacimde sayaç ya da anahtar yenileme tercih edilir. Nonce hatasına dayanıklı AES-GCM-SIV gibi şemalar da vardır. Kitap AEAD'in "Signal'da ve GPG'de" de bulunduğunu söyler: Signal'ın mesaj şifrelemesi aslında AES-CBC + HMAC ile kurulan bir AEAD yapısıdır (bkz. [Şifrele-sonra-MAC](topic:encrypt-then-mac)); OpenPGP'de AEAD kipleri ise ancak yakın tarihli sürümlerde (RFC 9580, 2024) standartlaştı, eski PGP mesajları CFB + MDC kullanır.
