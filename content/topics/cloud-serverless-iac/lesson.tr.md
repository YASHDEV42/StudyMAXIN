## Sunucusuz bilişim: kaybolan sunucu, kalan sorumluluk

**Sunucusuz bilişim** (serverless computing), bulutun soyutlama merdiveninin en üst basamaklarındandır; en yaygın biçimi **hizmet olarak fonksiyondur** (Function as a Service, **FaaS**). Sunucu görmezsin; küçük bir fonksiyon yazarsın, bir **olay** (web isteği, dosya yüklemesi, zamanlayıcı) tetiklediğinde sağlayıcı kodu çalıştırır ve söner. Ölçekleme, yamalama, İS bakımı tümüyle sağlayıcıdadır; kullandığın milisaniye kadar ödersin. Ad yanıltıcıdır: sunucular vardır, sadece sen görmez ve yönetmezsin.

Sorumluluk ortadan kalkmaz, **yer değiştirir**: İS ve çalışma zamanı yaması artık senin değil; ama **fonksiyonun kodu**, **ona atanan izinler** ve **onu tetikleyen girdi** tümüyle senindir.

### Güvenlik dengesi

Kazanç — saldırı yüzeyi daralır: kalıcı sunucu olmadığından yamalanmamış İS, açık yönetim portu, uzun süre çalışıp ele geçirilen süreç gibi klasik sorunlar büyük ölçüde kalkar; fonksiyonlar **kısa ömürlü ve durumsuzdur**.

Yeni riskler:

1. **Aşırı yetki (en önemlisi):** her fonksiyona bir kimlik (rol) atanır; geliştiriciler kolaylık için bu role geniş izin verir. Ele geçirilen tek fonksiyon, fazla yetkili rolüyle tüm bulut hesabına köprü olabilir — [metadata senaryosundaki](topic:ssrf-cloud-metadata) gibi.
2. **Olay enjeksiyonu (event injection):** fonksiyonlar yalnızca web isteğiyle değil; dosya yüklemeleri, kuyruk mesajları, veritabanı değişiklikleriyle de tetiklenir. Bu güvenilmez girdilerin her biri, 6. haftadaki [enjeksiyon](glossary:injection) açıkları gibi doğrulanmalıdır.
3. **Tedarik zinciri:** çoğu sunucusuz uygulama düzinelerce açık kaynak bağımlılığı paketleyip dağıtır; [tedarik zinciri riski](topic:cloud-software-supply-chain) burada da tam geçerlidir.

### Savunma

- Her fonksiyona **kendi en az yetkili rolü** (asla paylaşılan, geniş rol değil)
- Tüm tetikleyici girdilerini güvenilmez kabul edip **doğrulamak**
- Bağımlılıkları **taramak ve imzalamak**
- Sırları koda değil **sır yönetim sistemine** koymak
- Fonksiyon çağrılarını **denetim günlüğüne** yazıp izlemek

Sunucu kaybolur; ama **kimlik, girdi ve bağımlılık** üçlüsünün sorumluluğu olduğu gibi kalır.

## Altyapı kod olarak (IaC)

Modern bulut ortamları panelde tıklanarak kurulmaz: bu hataya açık, tekrarlanamaz ve büyük ölçekte imkânsızdır. **Altyapı-Kod-Olarak** (Infrastructure as Code, **IaC**) yaklaşımında altyapı metin dosyalarında tanımlanır — yaygın araçlardan biri **Terraform**'dur. Dosyalar hangi sunucu, ağ, izin ve depolamanın oluşturulacağını kod olarak betimler; araç bunu okuyup gerçek altyapıyı kurar. Altyapı artık sürüm kontrolünde tutulan, gözden geçirilebilen, test edilebilen ve her seferinde aynı biçimde kurulabilen bir yazılımdır.

## Sola kaydırma (shift left)

IaC'nin güvenlikteki en değerli yanı, hatayı **üretime çıkmadan** yakalamaktır. Bir Terraform dosyası kovayı herkese açıyor ya da güvenlik grubunu tüm internete açıyorsa, hata henüz bir metin satırıyken — gerçek kaynak oluşmadan — otomatik tarayıcıyla bulunabilir.

[Sola kaydırma](glossary:shift-left-security): süreci soldan (tasarım) sağa (üretim) uzanan bir çizgi gibi düşün; hatayı ne kadar sola (erken) yakalarsan düzeltmesi o kadar ucuz, etkisi o kadar küçüktür. Üretimdeki açık kovayı kapatmak **kriz yönetimidir**; aynı hatayı kod incelemesinde yakalamak **sıradan bir düzeltmedir**. Soldaki denetimler: kod yazımı, bağımlılık taraması, IaC taraması, imaj taraması. Genel çerçeve için bkz. [güvenli SDLC ve DevSecOps](topic:secure-sdlc-devsecops).

Olgun ekipler IaC dosyalarını uygulama kodu gibi tarar, [güvenli varsayılanlar](glossary:secure-defaults) dayatır ve riskli yapılandırmaları boru hattında bloklar.

**Politika-kod-olarak** (policy as code): "hiçbir kova genel olamaz", "hiçbir güvenlik grubu SSH'yi tüm internete açamaz" gibi kurallar makinece okunabilir politikalara çevrilir; ihlal eden her değişiklik otomatik reddedilir. Güvenlik, insanların hatırlamasına bağlı disiplinden sisteme gömülü bir korkuluğa dönüşür.

## Terraform: güvensiz ve güvenli

Güvensiz yapılandırma, bulut çağının iki klasik felaketini birleştirir — herkese açık kova ve tüm dünyaya açık SSH:

```hcl
resource "aws_s3_bucket" "yedek" {
  bucket = "sirket-yedekleri"
}

resource "aws_s3_bucket_acl" "yedek" {
  bucket = aws_s3_bucket.yedek.id
  acl    = "public-read"          # tüm internete okuma izni
}

resource "aws_security_group" "web" {
  name = "web-sg"
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]   # SSH tüm dünyaya açık
  }
}
```

Güvenli sürüm üç şey yapar:

```hcl
resource "aws_s3_bucket_public_access_block" "yedek" {
  bucket                  = aws_s3_bucket.yedek.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "yedek" {
  bucket = aws_s3_bucket.yedek.id
  rule {
    apply_server_side_encryption_by_default { sse_algorithm = "aws:kms" }
  }
}

resource "aws_security_group" "web" {
  name = "web-sg"
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["203.0.113.0/24"]  # yalnız güvenilir yönetim ağı
  }
}
```

| Güvensiz              | Güvenli                                                      |
| --------------------- | ------------------------------------------------------------ |
| `acl = "public-read"` | `public_access_block` ile genel erişim (dört bayrak) engelli |
| Şifreleme tanımsız    | Dinlenirken şifreleme, KMS ile (`aws:kms`)                   |
| SSH `0.0.0.0/0`       | SSH yalnızca bilinen yönetim aralığı (`203.0.113.0/24`)      |

Bir **IaC tarayıcısı** (ör. `trivy config`, **tfsec**, **checkov**) güvensiz sürümü boru hattında satır numarasıyla işaretler ve sıfırdan farklı çıkış koduyla dağıtımı durdurur:

```bash
trivy config .
# CRITICAL: S3 kovası genel okumaya açık
# HIGH:     Güvenlik grubu 22 portunu 0.0.0.0/0'a açıyor
echo $?   # 1 → gerçek kaynak hiç oluşmadı
```

"Ne kadar sola, o kadar ucuz" ilkesinin kod hâli budur.

**Ek açıklama (kaynak dışı):** AWS, Nisan 2023'ten beri yeni kovalarda genel erişim engelini ve ACL'lerin kapalı olmasını varsayılan yapmıştır; bu nedenle kitaptaki güvensiz örnek bugün ek ayar olmadan doğrudan uygulanamayabilir. Ders değişmez: varsayılanı gevşeten satırları IaC taraması yakalamalıdır. Ayrıca tfsec'in geliştirilmesi Trivy'ye taşınmıştır.
