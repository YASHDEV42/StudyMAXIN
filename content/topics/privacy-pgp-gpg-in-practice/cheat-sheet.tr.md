## Sınav özeti

- **PGP = Pretty Good Privacy**, **Phil Zimmermann, 1991**. Güçlü kripto ABD ihracatında **mühimmat** sayılıyordu → yıllarca federal soruşturma, sonunda **düşürüldü**.
- **Kripto savaşları (1990'lar)**; **Clipper çipi** = **anahtar emaneti (key escrow)** önerisi, teknik zafiyet + kamuoyu tepkisiyle terk edildi. Ders: kriptoyu zayıflatmak herkesi güvensiz kılar.
- Zimmermann: "Mahremiyet saklayacak değil, **koruyacak** bir şeyin olmasıyla ilgilidir."
- **GnuPG/GPG** = PGP'nin özgür yazılım uygulaması. Hibrit: rastgele oturum anahtarı ile simetrik şifreleme + oturum anahtarı alıcının açık anahtarıyla kilitlenir.
- İmza: özel anahtarla özet imzalanır, açık anahtarla doğrulanır → **gizlilik + kimlik doğrulama + inkâr edilemezlik**.
- Anahtar demeti: **birincil anahtar** (kimlik, imzalar/sertifikalar, uzun ömürlü, çevrimdışı tutulabilir) + **alt anahtarlar** (şifreleme ayrı, imzalama ayrı; kimliği kaybetmeden yenilenir/iptal edilir) + **user ID** (ad + e-posta) + **son kullanma** + **parmak izi** (açık anahtarın özeti).
- Yetenek harfleri: **[S]** imzala, **[C]** sertifikala, **[E]** şifrele. ed25519 (imza), cv25519 (şifreleme).

| Komut                          | Amaç                                             |
| ------------------------------ | ------------------------------------------------ |
| `--full-generate-key`          | Anahtar üret (parola özel anahtarı diskte korur) |
| `--armor --export`             | Açık anahtarı ASCII olarak paylaş                |
| `--fingerprint`                | Parmak izini göster/teyit et                     |
| `--import`                     | Başkasının açık anahtarını al                    |
| `--export-secret-keys`         | Özel anahtar yedeği (asla paylaşma)              |
| `--encrypt --sign --recipient` | Şifrele + imzala                                 |
| `--decrypt`                    | Çöz                                              |
| `--clearsign`                  | Okunabilir metin + imza                          |
| `--detach-sign`                | Ayrık .asc imza (yazılım dağıtımı)               |
| `--verify`                     | İmzayı doğrula                                   |
| `--sign-key`                   | Doğrulanmış anahtarı imzala (güven ağı)          |
| `--send-keys`                  | Anahtar sunucusuna gönder                        |

- Kritik adım: içe alınan anahtarın parmak izini **bağımsız kanaldan** teyit et.
- "Good signature" = matematik geçerli; anahtarın **kime ait olduğu** ayrı soru → güven ağı.
- **Güven ağı:** merkezsiz; doğruladığın anahtarı imzalarsın, sana güvenen dolaylı güvenir. PKI ise merkezî CA.
- E-posta şifreleme neden zor: (1) anahtar yönetimi ("Johnny neden şifreleyemiyor?", 1990'ların sonu); (2) **ileri gizlilik yok**; (3) metadata/konu satırı açık.
- PGP vs Signal: ileri gizlilik Yok/Var; gelecek gizliliği Yok/Var; kullanım Zor/Kolay; alan e-posta-dosya-imza / anlık mesajlaşma.
- **4.1:** PGP anahtarı çalınırsa **10 yıllık arşiv** açılır; Signal'da geçmiş korunur.
- **4.2:** herkese açık dosya, yalnız kimlik + bütünlük → `--detach-sign`; kullanıcı parmak izini doğrulayıp `gpg --verify surum.tar.gz.asc surum.tar.gz`.
- (Kaynak dışı) GPG geçerlilik kuralı varsayılanı: **1 tam** veya **3 kısmi** güvenilen imza; kitaptaki `--send-keys` örneği Barış'ın değil Zeynep'in kimliğini kullanır.
