## Sınav özeti

- Kimlik = kilit, ağ segmentasyonu = duvar; birlikte derinlemesine savunma. Müşteri donanımı değil mantıksal sınırları görür.
- **VPC:** diğer müşterilerden mantıksal olarak yalıtılmış özel ağ; kendi IP aralığı (ör. `10.0.0.0/16`), yönlendirme, alt ağlar.
- **Genel alt ağ:** web sunucusu (80/443). **Özel alt ağ:** veritabanı, yalnız ağ içi trafik; internetten doğrudan yol yok.

|          | Güvenlik grubu                    | Ağ ACL'si |
| -------- | --------------------------------- | --------- |
| Düzey    | Kaynak                            | Alt ağ    |
| Durum    | Stateful (dönüş trafiği otomatik) | Stateless |
| Benzetme | Zırh                              | Duvar     |

- İkisi katmanlı kullanılır. Kaynak dışı: SG yalnız izin kuralı; NACL izin + ret, numaralı sıra, dönüş için ayrı kural.
- En yaygın hata: SSH 22 / RDP'yi `0.0.0.0/0`'a açmak → botlar dakikalar içinde bulur. Çözüm: güvenilir IP aralığı veya atlama noktası (bastion).
- **Metadata servisi:** `169.254.169.254`, yalnız makine içinden; yapılandırma + **rolün geçici kimlik bilgisi**. Faydası: imaja anahtar gömmeye gerek yok.
- Zincir: **SSRF → metadata → geçici kimlik bilgisi → rolle hesaba giriş.** Rol fazla yetkiliyse felaket.
- IMDSv1: basit GET ile `.../iam/security-credentials/<rol>` → `AccessKeyId`, `SecretAccessKey`, `Token`, `Expiration`.
- **IMDSv2:** önce `PUT /latest/api/token` ile oturum jetonu, sonra `X-aws-ec2-metadata-token` başlığı. GET tabanlı basit SSRF jeton alamaz → **zorunlu kıl**.
- **Capital One 2019:** yanlış yapılandırılmış WAF → SSRF → metadata → WAF rolünün kimlik bilgisi → geniş yetkili rol S3'ü okudu → 100 milyonu aşkın kişinin verisi.
- Ders: WAF doğru olsaydı / IMDSv2 zorunlu olsaydı / rol en az yetkili olsaydı — herhangi biri zinciri kırardı; üçü birden zayıftı.
- Savunma üçlüsü: SSRF'yi önle + IMDSv2 zorunlu + rollere en az yetki.
