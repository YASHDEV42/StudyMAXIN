## PGP'nin doğuşu ve kripto savaşları

Bugün mesajlaşma uygulamaları E2EE'yi kullanıcı fark etmeden yapar; bu kolaylık yeni bir kazanımdır. Hikâye **1991**'de **Phil Zimmermann**'ın **PGP (Pretty Good Privacy)** programını yazıp internete bırakmasıyla başlar. Amacı politikti: sıradan insanların devletlerin ve büyük kurumların gözünden uzak, gerçekten özel iletişim kurabilmesi. Sözü: **"Mahremiyet, saklayacak bir şeyin olmasıyla değil, koruyacak bir şeyin olmasıyla ilgilidir."**

- O dönemde güçlü kriptografi ABD ihracat düzenlemelerinde **mühimmat** gibi sınıflandırılıyordu; belirli bir anahtar uzunluğunun üzerindeki şifreleme yurt dışına "ihraç edilemeyen" savaş malzemesiydi.
- PGP'nin internetle dünyaya yayılması Zimmermann'ı yıllar süren bir **federal ceza soruşturmasının** hedefi yaptı; soruşturma sonunda **düşürüldü**.
- Bu mücadele 1990'ların **kripto savaşlarının (crypto wars)** simgelerinden biri oldu.
- Aynı dönemde ABD hükümeti, cihazlara devletin çözebileceği bir anahtar emaneti yerleştiren **Clipper çipini** önerdi: **anahtar emaneti (key escrow)** fikrinin en bilinen örneği. Teknik zafiyetler ve kamuoyu tepkisi yüzünden başarısız olup terk edildi.
- Kalıcı ders: güçlü kriptografiyi kısıtlama/zayıflatma çabaları uzun vadede hem uygulanamaz hem herkesi daha güvensiz kılar.

## PGP/GPG nasıl çalışır?

PGP ve özgür yazılım uygulaması **GnuPG/GPG (GNU Privacy Guard)** [hibrit şifrelemeye](topic:privacy-crypto-building-blocks) dayanır. Herkesin dünyaya dağıtılan bir **açık anahtarı** ve asla paylaşılmayan bir **özel anahtarı** vardır.

- **Şifreleme:** gönderen rastgele bir **oturum anahtarı** üretir, mesajı onunla simetrik (ör. AES) şifreler, oturum anahtarını alıcının açık anahtarıyla kilitler. Paket = şifreli mesaj + kilitli oturum anahtarı. Yalnız alıcı özel anahtarıyla oturum anahtarını, dolayısıyla mesajı açabilir.
- **İmza:** sen özel anahtarınla mesajın özetini imzalarsın; herkes açık anahtarınla imzayı doğrulayıp mesajın senden geldiğini ve değişmediğini görür.

Böylece PGP tek araçta **gizlilik, kimlik doğrulama ve inkâr edilemezlik** sunar.

## Anahtar yapısı: birincil anahtar ve alt anahtarlar

Bir GPG anahtarı tek sayı değil, küçük bir demettir:

- **Birincil anahtar (primary key):** kimliği temsil eder, uzun ömürlüdür; asıl işi diğer anahtarları ve kimlikleri **imzalamak/sertifikalamaktır**.
- **Alt anahtarlar (subkeys):** birincile bağlı; tipik olarak **şifreleme için ayrı, imzalama için ayrı**.
- **Kullanıcı kimliği (user ID):** ad + e-posta (bir veya daha fazla) ve bir **son kullanma tarihi**.
- **Parmak izi (fingerprint):** açık anahtarın kriptografik özeti; anahtarı benzersiz tanımlar.

Ayrımın güvenlik nedeni: alt anahtarı düzenli yenilemek veya cihaz kaybında iptal etmek **birincil kimliği kaybetmeden** mümkündür. Birincil anahtar güvenli (hatta çevrimdışı) bir yerde tutulur, günlük iş alt anahtarlarla yapılır.

## GPG komutları: baştan sona

Anahtar üretme ve listeleme:

```bash
gpg --full-generate-key        # sihirbaz: tur (RSA/ECC), boyut (4096), son kullanma,
                               # ad, e-posta ve PAROLA (ozel anahtari diskte sifreler)
gpg --list-keys                # acik anahtarlar
gpg --list-secret-keys --keyid-format long   # ozel anahtarlar + uzun ID

pub  ed25519/0xA1B2C3D4E5F60718 2026-01-10 [SC]
uid  Zeynep Orhun <zeynep@ornek.com>
sub  cv25519/0x0718F6E5D4C3B2A1 2026-01-10 [E]
```

**[SC]:** birincil anahtarın **imzalama (Sign)** ve **sertifika (Certify)** yeteneği; **[E]:** alt anahtarın **şifreleme (Encrypt)** yeteneği. **ed25519 / cv25519** modern eliptik eğrilerdir: kısa anahtarla yüksek güvenlik. Kimliği teyit ederken e-postadaki adı değil **parmak izini** karşılaştırırsın.

Paylaşma, içe alma, yedekleme:

```bash
gpg --armor --export zeynep@ornek.com > zeynep_acik.asc   # ACIK anahtar (paylas)
gpg --fingerprint zeynep@ornek.com                         # parmak izi (teyit icin)
gpg --import baris_acik.asc                                # baskasinin acik anahtari
gpg --fingerprint baris@ornek.com     # Baris'in telefonda okudugu degerle KARSILASTIR
gpg --armor --export-secret-keys zeynep@ornek.com > zeynep_ozel.asc   # YEDEK, asla paylasma
```

- `--armor`: ikili anahtarı e-postayla gönderilebilen ASCII metne çevirir.
- **En kritik adım:** içe alınan açık anahtarın parmak izini **bağımsız bir kanaldan** (telefon, yüz yüze, güvenilen bir site) teyit etmek. Teyitsiz kullanmak sahte anahtarı gerçek sanma riskidir.
- `--export-secret-keys` çıktısı dijital kimliğinin tamamıdır: asla paylaşılmaz, yalnız çevrimdışı ve şifreli ortamda yedeklenir.

Şifreleme, çözme, imzalama, doğrulama:

```bash
gpg --encrypt --sign --armor --recipient baris@ornek.com mesaj.txt   # -> mesaj.txt.asc
gpg --decrypt mesaj.txt.asc > mesaj_cozulmus.txt     # kendi ozel anahtarinla (parola)
gpg --clearsign duyuru.txt                           # metin + okunabilir imza bir arada
gpg --detach-sign --armor surum.tar.gz               # ayri .asc imza dosyasi
gpg --verify surum.tar.gz.asc surum.tar.gz           # imzalayanin acik anahtariyla
# gpg: Good signature from "Zeynep Orhun <zeynep@ornek.com>"
```

| Komut              | Sağladığı                                                  |
| ------------------ | ---------------------------------------------------------- |
| `--encrypt --sign` | Gizlilik (yalnız alıcı okur) + kimlik doğrulama + bütünlük |
| `--decrypt`        | Alıcının özel anahtarıyla çözme                            |
| `--clearsign`      | Gizlilik yok; okunabilir metin + imza                      |
| `--detach-sign`    | Ayrık imza; yazılım dağıtımında kritik                     |
| `--verify`         | İmzanın matematiksel geçerliliği                           |

`--detach-sign` yazılım dağıtımında hayatidir: kullanıcı kurulum dosyasını çalıştırmadan önce üreticiden geldiğini ve değişmediğini doğrular. Kitap SolarWinds dersini hatırlatır: imzalama zinciri ele geçirilmediği sürece bu güçlü bir savunmadır. **Dikkat:** "Good signature" yalnız imzanın matematiksel olarak geçerli olduğunu söyler; **o anahtarın gerçekten Zeynep'e ait olup olmadığı ayrı bir sorudur**, onu güven ağı yanıtlar.

## Güven ağı: merkezsiz doğrulama

Asimetrik kriptografinin can alıcı zorluğu matematik değil **güvendir**: "Barış'ın anahtarı" etiketli anahtar gerçekten Barış'ın mı? [PKI](topic:pki-certificates) bunu merkezî sertifika otoriteleriyle yanıtlar. PGP merkezsiz **güven ağını (web of trust)** seçti: Barış'ı tanıyıp anahtarını doğruladıysan onu imzalarsın; senin imzana güvenen biri seni köprü kabul ederek Barış'ın anahtarına güvenebilir. Güven tanışıklık ağıyla elden ele yayılır.

```bash
gpg --sign-key baris@ornek.com     # dogruladiktan SONRA imzala (koprulu guven)
gpg --send-keys KEY_ID             # imzali anahtari anahtar sunucusuna gonder
```

- Pratik teyit yolu **parmak izidir**: tüm anahtarı karakter karakter karşılaştırmak yerine kısa özet telefonda veya yüz yüze karşılaştırılır. Kriptografik özet olduğu için sahte anahtarın aynı parmak izini üretmesi pratikte imkânsızdır.
- GPG, anahtarlara verdiğin **güven düzeyini** ("tam", "kısmen") kaydeder ve birden çok kısmi güvenden bir anahtarın **geçerliliğini** çıkarır.

## E-posta şifreleme neden hâlâ zor?

1. **Anahtar yönetimi:** üretmek, güvenli saklamak, doğru anahtarı bulup imzalamak, parmak izi teyit etmek ortalama kullanıcı için ürkütücüdür. 1990'ların sonundaki **"Johnny neden şifreleyemiyor?"** çalışması teknik olmayan kullanıcıların basit bir şifreli e-posta bile gönderemediğini gösterdi; güvenlik kullanılabilirliği alanının klasiğidir.
2. **İleri gizlilik yok:** özel anahtar bir gün çalınırsa o anahtara şifrelenmiş tüm geçmiş e-postalar açılır ([Double Ratchet](topic:privacy-signal-double-ratchet) tam bunu çözer).
3. **Metadata sızar:** konu satırı çoğu zaman şifrelenmez; kimden/kime/ne zaman başlıkları açıktır.

| Ölçüt              | PGP/GPG (güven ağı)          | Signal (X3DH + Ratchet)            |
| ------------------ | ---------------------------- | ---------------------------------- |
| Kimlik doğrulama   | Merkezsiz güven ağı, imzalar | Güvenlik numarası, telefon tabanlı |
| İleri gizlilik     | Yok (statik anahtar)         | Var (cırcır)                       |
| Gelecek gizliliği  | Yok                          | Var (DH cırcırı)                   |
| Kullanım kolaylığı | Zor (uzman kullanıcı)        | Kolay (arka planda)                |
| Kullanım alanı     | E-posta, dosya, imza         | Anlık mesajlaşma                   |

Bu yüzden mahremiyet dünyası e-postayı "düzeltmek" yerine baştan E2EE düşünülmüş mesajlaşmaya yöneldi. PGP yine de gazetecilerin kaynak koruması, imzalı yazılım dağıtımı ve uzun ömürlü belge imzalamada değerlidir; ayrıca açık/özel anahtar, imza, doğrulama ve güven kavramlarını elle deneyimletir.

## Çözümlü alıştırmalar (11.4.7)

**Alıştırma 4.1 — Anahtar sızıntısının kapsamı.** Gazeteci on yıldır PGP ile şifreli e-posta alıp arşivliyor; özel anahtarı bugün çalınırsa? Signal'da olsa?
**Çözüm:** PGP'de ileri gizlilik olmadığından o anahtara şifrelenmiş **on yıllık arşivin tamamı** çözülebilir. Signal'da Double Ratchet sayesinde geçmiş mesaj anahtarları çoktan silinmiştir; saldırgan yalnız çaldığı andaki dar pencereyi görür, geçmiş korunur. İleri gizliliğin değerinin en somut örneği.

**Alıştırma 4.2 — Hangi komut?** Açık kaynak proje, herkese açık kurulum dosyasının kendisinden geldiğini ve değişmediğini kanıtlamak istiyor; içerik gizli değil.
**Çözüm:** Yalnız kimlik + bütünlük gerektiği için `--detach-sign` ile **ayrık imza**; `surum.tar.gz` ve `surum.tar.gz.asc` birlikte yayımlanır. Kullanıcı önce projenin açık anahtarını içe alıp **parmak izini güvenilir kanaldan doğrular**, sonra `gpg --verify surum.tar.gz.asc surum.tar.gz` çalıştırır. "Good signature" + doğrulanmış anahtar, dosyanın gerçek ve bozulmamış olduğunu gösterir.

**Ek açıklama (kaynak dışı):** Kitaptaki güven ağı örneğinde `gpg --send-keys 0xA1B2C3D4E5F60718` yazılıdır; bu Zeynep'in **kendi** anahtar kimliğidir. Barış'ın anahtarını imzaladıktan sonra yayımlanması gereken **Barış'ın** anahtarıdır (onun anahtar kimliğiyle `--send-keys`), ya da imzalı anahtar `--export` ile doğrudan Barış'a gönderilir. Ayrıca 2019'daki imza seli (signature flooding) saldırılarından sonra eski SKS sunucu ağı büyük ölçüde bırakıldı; keys.openpgp.org gibi yeni sunucular üçüncü taraf imzalarını dağıtmaz, bu da güven ağının pratik kullanımını azalttı. GPG geçerliliği "istatistiksel" değil kural tabanlı hesaplar: varsayılan olarak bir anahtar, **tam güvendiğin 1** veya **kısmen güvendiğin 3** kişinin imzasıyla geçerli sayılır (en fazla 5 adımlık zincir). `--list-secret-keys` çıktısında birincil satır `pub` değil `sec` olarak görünür; kitabın örnek kimlik ve parmak izi değerleri yalnızca açıklama amaçlıdır. Kısa (32 bit) anahtar kimlikleri kolayca çakıştırılabildiği için doğrulamada her zaman **tam parmak izi** kullanılmalıdır. Kitabın "mühimmat" ve soruşturma anlatımına tarih eklemek gerekirse: soruşturma 1996'da kapatıldı, Clipper çipi 1993'te önerildi.
