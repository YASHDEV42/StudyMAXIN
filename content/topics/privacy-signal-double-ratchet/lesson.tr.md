## Cırcır fikri: her mesaja yeni anahtar

[X3DH](topic:privacy-signal-x3dh) yalnızca konuşmayı başlatır ve ilk ortak sırrı **SK** üretir. Asıl güzellik, konuşma boyunca anahtarların sürekli tazelenmesidir: bunu **Double Ratchet (Çift Cırcır)** sağlar. **Cırcır (ratchet)** yalnız tek yöne dönen, geri çevrilemeyen bir dişlidir (bisikletteki "tık tık" parçası). Her mesajdan sonra anahtar tek yönlü bir fonksiyondan geçirilerek bir sonrakine çevrilir ve eskisi geri hesaplanamayacak biçimde silinir: K0 → K1 → K2 → K3, her anahtar tek bir mesajı şifreler, tersi imkânsızdır.

"Çift" denmesinin nedeni iki iç içe cırcırdır:

| Cırcır                       | Ne zaman döner?                                                           | Ne sağlar?                                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Simetrik anahtar cırcırı** | Her mesajda                                                               | Her mesaj kendi taze anahtarıyla şifrelenir; bir anahtarın sızması yalnız tek mesajı riske atar → **ileri gizlilik** |
| **DH cırcırı**               | Taraflar sıra değiştirip konuştukça, yeni DH değerleri değiş tokuş edilir | Dışarıdan taze rastgelelik enjekte eder, zincire yeni tohum ekler → **geleceği onarır**                              |

## Üç anahtar türü: kök, zincir, mesaj

- **Kök anahtarı (root key) RK:** konuşmanın omurgası; yalnızca DH cırcırı döndüğünde güncellenir.
- **Zincir anahtarı (chain key) CK:** tek yönde ilerleyen bir sayaç gibi; her mesajda bir adım çevrilir.
- **Mesaj anahtarı (message key) MK:** zincir anahtarından tek bir mesaj için türetilir, kullanıldıktan hemen sonra atılır.

İki temel işlem vardır ve ikisi de birer KDF çağrısıdır (Kod 11.4):

```python
# SIMETRIK CIRCIR: her mesajda
def zincir_cevir(CK):
    MK      = HMAC(CK, b"\x01")   # bu mesaj icin tek kullanimlik anahtar
    CK_yeni = HMAC(CK, b"\x02")   # sonraki adimin zincir anahtari
    return MK, CK_yeni            # eski CK silinir -> geri hesaplanamaz

# DH CIRCIRI: sira degisince
def dh_circir(RK, dh_sonucu):
    malzeme = HKDF(RK + dh_sonucu, bilgi=b"dh-ratchet", uzunluk=64)
    return malzeme[:32], malzeme[32:]   # (RK_yeni, CK_yeni)
```

- `zincir_cevir` her mesajda çağrılır; HMAC tek yönlü olduğundan MK ve yeni CK eski CK'den üretilir ama eski CK yeniden bulunamaz. Eski CK ve kullanılmış MK silinince o mesajları çözecek hiçbir sır cihazda kalmaz: **ileri gizlilik.**
- `dh_circir` yalnız sıra değişince çağrılır ve zincire taze DH sonucu enjekte eder; saldırganın bir an ele geçirmiş olabileceği durumu geçersiz kılar: **gelecek gizliliği (self-healing).**

## Mesaj başlığı ve adım adım bir konuşma

Her mesajın şifreli gövdesinin yanında bir **başlık** vardır: gönderenin o anki **DH açık anahtarı**, önceki zincirdeki mesaj sayısı **PN** ve mesajın zincirdeki sıra numarası **N**. Başlık gizli değildir ama AEAD'in **ilişkili veri** alanına konarak bütünlüğü korunur ([AEAD](topic:privacy-aead-nonce-discipline)). X3DH'deki SK ilk kök anahtar **RK0** olur:

1. **Ayşe M1'i gönderir.** Taze DH çifti üretir, Barış'ın ön-anahtarıyla DH yapar; `dh_circir` ile RK0 → RK1 ve gönderme zinciri CK_A0. `zincir_cevir(CK_A0)` → MK1 ve CK_A1. M1'i MK1 ile şifreler, MK1'i siler; başlık Ayşe'nin DH açık anahtarını taşır.
2. **Ayşe M2'yi gönderir.** Sıra hâlâ Ayşe'de, DH cırcırı dönmez; yalnız `zincir_cevir(CK_A1)` → MK2, CK_A2. Farklı anahtar, aynı gönderme zinciri.
3. **Barış yanıt verir (sıra değişir).** Başlıktaki yeni DH açık anahtarını görür, kendi taze DH çiftini üretir; `dh_circir` ile RK1 → RK2 ve kendi gönderme zinciri CK_B0. Yanıtı bu zincirden türettiği MK ile şifreler. Her sıra değişiminde zincire yeni DH rastgeleliği girer.
4. **Ayşe yanıtı çözer.** Barış'ın başlığındaki yeni DH açık anahtarıyla aynı `dh_circir` adımını yapar, RK2 ve CK_B0'ı kendi tarafında üretir ve mesajı çözer.

Basitleştirilmiş oturum iskeletinin (Kod 11.5) kritik satırı alıcı tarafındaki kontroldür:

```python
def al(self, baslik, sifreli):
    if baslik.dh != self.DH_karsi:          # yeni DH acik anahtari goruldu mu?
        self._dh_circir(baslik)              # -> DH circiri doner (self-healing)
    self.CKa, MK = self._cevir(self.CKa)     # alma zincirini cevir
    return AEAD_dec(MK, sifreli, iliskili=baslik)
```

Gerçek Signal uygulaması **sıra dışı (geç) gelen mesajlar** için atlanan mesajların anahtarlarını geçici olarak saklar ki geç gelen mesaj da çözülebilsin; ama bu anahtarlar **sınırlı sayıda ve sürede** tutulur, yoksa ileri gizlilik zayıflar.

## İleri gizlilik ve gelecek gizliliği: iki ayrı vaat

Bu ayrım sınav sorusu düzeyinde önemlidir:

| Özellik                                                                         | Koruduğu şey                                     | Sağlayan cırcır               |
| ------------------------------------------------------------------------------- | ------------------------------------------------ | ----------------------------- |
| **İleri gizlilik (forward secrecy)**                                            | Bugünkü sızıntıya karşı **geçmiş** mesajlar      | Simetrik (tek yön)            |
| **Gelecek gizliliği / kendini onarma (post-compromise security, self-healing)** | Geçmiş bir sızıntıdan sonra **gelecek** mesajlar | DH cırcırı (taze rastgelelik) |

Statik anahtarlı klasik şifrelemede tek sızıntı geçmişi ve geleceği açar; Double Ratchet hasarı dar bir pencereye, çoğu zaman tek mesaja indirir. Bu, [PGP gibi statik anahtarlı sistemlere](topic:privacy-pgp-gpg-in-practice) göre devrimsel bir iyileşmedir.

## Grup sohbetleri ve güvenlik numaraları

- Her mesajı her alıcıya ayrı şifrelemek ölçeklenmez. Signal **gönderen anahtarları (sender keys)** kullanır: her katılımcının grup için bir anahtar zinciri vardır, mesaj **bir kez** şifrelenip dağıtılır.
- **Güvenlik numarası** (bazı uygulamalarda "güvenlik kodu" veya QR): MITM'e karşı son savunma. İki taraf bunu yüz yüze QR okutarak veya başka güvenli kanaldan karşılaştırırsa araya kimsenin girmediğini teyit eder; PGP parmak izi doğrulamasının kullanıcı dostu karşılığıdır.
- **MLS (Messaging Layer Security):** IETF'in standartlaştırdığı protokol; büyük gruplarda anahtar güncellemesini **ağaç yapısıyla logaritmik maliyete** indirir.

## Güncel radar: E2EE'nin genişleyen dünyası (2024–2025)

- Apple **Advanced Data Protection** ile iCloud yedekleri için isteğe bağlı E2EE (Apple bile okuyamaz).
- Zoom, Microsoft Teams, Google Meet belirli çağrılarda E2EE seçeneği.
- **RCS** standardı, Signal protokolü temelli E2EE'yi Android–iOS arasına taşımaya çalışıyor.
- Yasa koyucular "kolluk için erişim kapısı" (lawful access) istiyor; kriptografların neredeyse oybirliğiyle yanıtı: "yalnız iyilere açılan arka kapı" matematiksel olarak mümkün değil; **bir kapı varsa herkese açıktır** (bkz. [kitlesel gözetim](topic:privacy-mass-surveillance-backdoors)).

## Signal'da yaygın yanlış anlamalar

1. **"Signal protokolü telefon numaramı gizler."** Protokol içeriği korur; telefon numarasıyla kayıt ayrı bir mahremiyet (metadata) sorunudur.
2. **"E2EE olduğu için cihazım da güvenli."** E2EE mesajı yolda korur; cihaz kötücül yazılımla ele geçirilirse saldırgan mesajı ekranda gördüğün anda okur, çünkü uç noktadadır.
3. **Güvenlik numarasını hiç doğrulamamak.** Doğrulanmazsa kusursuz protokol bile teoride MITM'e açık kalır.

## Çözümlü alıştırmalar (11.3.7)

**Alıştırma 3.1 — Sızıntının kapsamı.** Saldırgan Ayşe'nin telefonundan şu anki mesaj anahtarını çaldı. (a) Geçen haftaki mesajları, (b) bir sonraki DH turundan sonraki mesajları okuyabilir mi?
**Çözüm:** (a) Hayır: ileri gizlilik; geçmiş anahtarlar tek yönlü cırcırla yok edildi, mevcut anahtardan geri hesaplanamaz. (b) Hayır: sonraki DH turu taze rastgelelik enjekte edince çalınan anahtar geçersizleşir (self-healing). Saldırgan yalnız çaldığı andaki dar pencereyi görür.

**Alıştırma 3.2 — Neden iki cırcır?** Yalnız simetrik cırcır olsaydı ne kaybederdik?
**Çözüm:** **Gelecek gizliliğini.** Simetrik cırcır tek yönlü ilerleyerek ileri gizlilik verir ama dışarıdan taze rastgelelik almaz; saldırgan zinciri bir kez ele geçirirse ondan türeyen tüm gelecek anahtarları hesaplar. DH cırcırı düzenli olarak öngörülemez taze girdi katarak ele geçirme sonrası onarımı mümkün kılar.

**Ek açıklama (kaynak dışı):** Alıştırma 3.1 kesin olarak okunursa: yalnız bir **mesaj anahtarı** çalındıysa saldırgan sadece o tek mesajı çözer; **zincir anahtarı** (veya cihazın tüm durumu) çalındıysa, bir sonraki DH cırcırına kadar o zincirin sonraki mesajlarını da çözebilir. Kendini onarma ayrıca saldırganın erişiminin bitmiş olmasını ve sonraki DH değişimine aktif olarak (MITM ile) karışmamasını varsayar; cihazda kalıcı kötücül yazılım varsa onarım olmaz. Gönderen anahtarlarında kendini onarma ancak anahtarlar yenilenince gelir; MLS bu yenilemeyi verimli kılar ve 2023'te RFC 9420 olarak yayımlandı. Signal 2025'te Double Ratchet'e post-kuantum bir cırcır (SPQR, "triple ratchet") eklendiğini duyurdu.
