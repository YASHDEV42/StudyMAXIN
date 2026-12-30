## Sınav özeti

- **Serverless / FaaS:** olay (web isteği, dosya yükleme, zamanlayıcı) tetikler, sağlayıcı çalıştırır ve söner; ölçek, yama, İS bakımı sağlayıcıda; milisaniye başına ödeme. Sunucular vardır, sen görmezsin.
- Sorumluluk **yer değiştirir**: İS/çalışma zamanı yaması sağlayıcıda; **kod, izinler, tetikleyici girdi** müşteride.
- Kazanç: kalıcı sunucu yok → yamasız İS, açık yönetim portu, uzun ömürlü ele geçirilmiş süreç büyük ölçüde yok; fonksiyonlar kısa ömürlü ve durumsuz.
- Riskler: (1) **aşırı yetkili fonksiyon rolü** → tüm hesaba köprü (en önemlisi); (2) **olay enjeksiyonu** (dosya, kuyruk, DB değişikliği girdileri); (3) paketlenen bağımlılıklar → tedarik zinciri.
- Savunma: fonksiyon başına ayrı en az yetkili rol, tüm tetikleyici girdisini doğrula, bağımlılık tarama + imza, sır yönetim sistemi, çağrıları denetim günlüğüne yaz.
- Özet cümle: sunucu kaybolur; **kimlik, girdi, bağımlılık** sorumluluğu kalır.
- **IaC:** altyapı metin dosyalarında (ör. **Terraform**); sürüm kontrolü, inceleme, test, tekrarlanabilir kurulum.
- **Shift left:** hata ne kadar erken (solda) yakalanırsa o kadar ucuz. Üretimde açık kova = kriz; kod incelemesinde = sıradan düzeltme.
- Soldaki denetimler: kod, bağımlılık taraması, IaC taraması, imaj taraması.
- **Policy as code:** "hiçbir kova genel olamaz", "SSH tüm internete açılamaz" → ihlal eden değişiklik otomatik reddedilir; disiplin → korkuluk.
- Güvensiz Terraform: `acl = "public-read"` + SSH (22) `0.0.0.0/0`.
- Güvenli Terraform: `aws_s3_bucket_public_access_block` (dört bayrak `true`), `sse_algorithm = "aws:kms"` ile dinlenirken şifreleme, SSH yalnız `203.0.113.0/24`.
- IaC tarayıcıları: `trivy config`, tfsec, checkov → bulguyu satır numarasıyla verir, çıkış kodu 1 → dağıtım durur, gerçek kaynak hiç oluşmaz.
