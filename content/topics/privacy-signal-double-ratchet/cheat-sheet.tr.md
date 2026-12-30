## Sınav özeti

- X3DH → ilk sır **SK**; SK = ilk kök anahtar **RK0**. Sonrasını **Double Ratchet** yönetir.
- **Cırcır (ratchet):** tek yönlü dişli; anahtar tek yönlü fonksiyonla ilerler, eskisi silinir ve geri hesaplanamaz; her anahtar tek mesaj.
- İki cırcır: **simetrik** (her mesajda; ileri gizlilik) + **DH** (sıra değişince taze DH; self-healing).
- Anahtarlar: **RK** kök (yalnız DH cırcırında güncellenir), **CK** zincir (her mesajda bir adım), **MK** mesaj (tek kullanımlık, hemen silinir).
- Simetrik adım: `MK = HMAC(CK, 0x01)`, `CK_yeni = HMAC(CK, 0x02)`.
- DH adımı: `HKDF(RK + dh_sonucu)` → 64 bayt → `RK_yeni` (ilk 32) + `CK_yeni` (son 32).
- Başlık: **DH açık anahtarı, PN** (önceki zincirdeki mesaj sayısı), **N** (zincirdeki sıra no); gizli değil, AEAD ilişkili verisinde korunur.
- Akış: Ayşe M1 (DH cırcırı + zincir) → M2 (yalnız zincir) → Barış yanıt (yeni DH, RK1 → RK2) → Ayşe aynı DH adımıyla çözer.
- Alıcı: başlıkta **yeni DH açık anahtarı** görürse DH cırcırı döner.
- Geç gelen mesajlar: atlanan MK'ler **sınırlı sayı ve süre** saklanır.

| Özellik                               | Korur                              | Cırcır   |
| ------------------------------------- | ---------------------------------- | -------- |
| İleri gizlilik                        | Bugünkü sızıntıya karşı **geçmiş** | Simetrik |
| Gelecek gizliliği (PCS, self-healing) | Sızıntı sonrası **gelecek**        | DH       |

- Statik anahtar: tek sızıntı her şeyi açar; Double Ratchet hasarı çoğu zaman **tek mesaja** daraltır.
- Gruplar: **sender keys** (mesaj bir kez şifrelenir); **güvenlik numarası/QR** karşılaştırması = MITM'e son savunma (PGP parmak izinin kolay karşılığı); **MLS** (IETF) ağaçla **logaritmik** güncelleme.
- Radar: Apple ADP (iCloud yedek E2EE), Zoom/Teams/Meet E2EE seçenekleri, RCS E2EE; "lawful access" → "kapı varsa herkese açık".
- Yanılgılar: protokol telefon numarasını gizlemez; E2EE cihazı korumaz (uç nokta malware); güvenlik numarasını doğrulamamak MITM riski.
- **3.1:** mevcut anahtar çalındı → geçmiş **hayır**, sonraki DH turundan sonrası **hayır**; yalnız dar pencere.
- **3.2:** yalnız simetrik cırcır → **gelecek gizliliği** kaybolur.
