## Kimlik kilitse, ağ duvardır

Bulutta güvenliğin kimliğe kaydığını söylemek ağın önemsizleştiği anlamına gelmez. İyi tasarlanmış bir bulut ağı en az yetkiyi **kaynakların birbirine erişiminde** de uygular ve [derinlemesine savunmanın](glossary:defense-in-depth) kritik katmanıdır. Kimlik bir kilitse ağ segmentasyonu duvarlardır; ikisi birlikte çok daha güçlüdür. Bulutun fiziksel gerçekliği dev, paylaşımlı veri merkezleridir; müşteri bu donanımı hiç görmez, yalnızca üzerine çizilmiş **mantıksal sınırları** görür.

## VPC ve alt ağlar

**VPC (Virtual Private Cloud):** müşterinin diğer müşterilerden mantıksal olarak yalıtılmış, kendi IP adres aralığına (ör. `10.0.0.0/16`), yönlendirme kurallarına ve alt ağlarına sahip özel ağ alanı.

| Alt ağ                           | Ne konur?                                                               | Erişim                 |
| -------------------------------- | ----------------------------------------------------------------------- | ---------------------- |
| **Genel alt ağ (public subnet)** | Dışarıdan erişilmesi gereken bileşenler, ör. web sunucusu (80/443 açık) | İnternetten            |
| **Özel alt ağ (private subnet)** | Asla doğrudan internete açılmaması gerekenler, ör. veritabanı           | Yalnızca ağ içi trafik |

Bu, derinlemesine savunmanın ağ katmanındaki uygulamasıdır: en değerli varlık (veri) en derinde, en korunaklı katmanda durur. İnternet → (443) web sunucusu → (yalnız ağ içi) veritabanı; internetten veritabanına doğrudan yol yoktur.

## Güvenlik grupları ve ağ ACL'leri

|          | **Güvenlik grubu (security group)** | **Ağ ACL'si (Network ACL)**          |
| -------- | ----------------------------------- | ------------------------------------ |
| Düzey    | Tek tek kaynağın etrafı             | Alt ağın çevresi                     |
| Durum    | **Durum bilgisi tutar (stateful)**  | **Durum bilgisi tutmaz (stateless)** |
| Benzetme | Kaynağı saran zırh                  | Alt ağı saran duvar                  |

- Güvenlik grubu, hangi kaynaktan, hangi porta, hangi protokolle trafik gelebileceğini tanımlayan sanal güvenlik duvarıdır ve trafiği asıl düzenleyen kontroldür. **Stateful** olması: bir bağlantıya izin verilirse dönüş trafiğine otomatik izin verilir (bkz. [durum bilgili güvenlik duvarı](glossary:stateful-firewall)).
- İkisi **katmanlı** birlikte kullanılır. Geleneksel donanım güvenlik duvarı kutusunun işlevi bulutta yazılım tanımlı gruplara geçmiştir: aynı "hangi trafiğe izin var?" mantığı artık bir yapılandırma dosyasında yaşar. Genel segmentasyon için [güvenlik duvarları ve segmentasyon](topic:firewalls-segmentation).

**En yaygın hata:** SSH (22) ya da uzak masaüstü gibi bir yönetim portunu `0.0.0.0/0` kaynağına (herkese) açık bırakmak. Tarama botları bu portları dakikalar içinde bulur ve aralıksız parola denemesine başlar. Doğrusu: yönetim portlarını yalnızca bilinen güvenilir IP aralıklarına açmak ya da internetten tümüyle kaldırıp yalnızca güvenli bir **atlama noktası** (jump host/bastion) üzerinden erişmek.

## Metadata servisi: bulutun görünmez kapısı

Her bulut sanal makinesi, kendi yapılandırmasını ve — kritik olarak — **kendisine atanmış rolün geçici kimlik bilgilerini** öğrenmek için yalnızca makine içinden erişilebilen özel bir adrese istek atabilir: klasik olarak **`169.254.169.254`** ([link-local adres](glossary:link-local-address)). Normalde faydalıdır: uygulama sabit anahtar taşımadan geçici kimlik bilgisi alır, anahtarı imaja gömmeye gerek kalmaz.

## SSRF + metadata = hesap ele geçirme köprüsü

6. haftadaki [SSRF](glossary:ssrf) (Server-Side Request Forgery) ile birleşince bu servis yıkıcı bir köprüye dönüşür:

1. Saldırgan, SSRF açığı olan web uygulamasına "şu adrese istek at" der.
1. Sunucu kendi adına metadata servisine sorar.
1. Servis rolün geçici kimlik bilgisini döndürür.
1. Saldırgan çalınan rolle bulut hesabına girer.

Rol fazla yetkiliyse (aşırı izin yayılması) etki felakete varır. Savunmasız **sürüm 1 (IMDSv1)**'e karşı:

```bash
# 1) Makineye atanmis rolun adini ogren
curl http://169.254.169.254/latest/meta-data/iam/security-credentials/
# -> uygulama-rolu
# 2) O role ait GECICI kimlik bilgilerini cek
curl http://169.254.169.254/latest/meta-data/iam/security-credentials/uygulama-rolu
# {"AccessKeyId": "ASIA...EXAMPLE", "SecretAccessKey": "wJalr...EXAMPLE",
#  "Token": "IQoJb3...EXAMPLE", "Expiration": "2026-08-29T18:00:00Z"}
```

Saldırgan artık rolün tüm izinlerini kullanabilir. Bu senaryo o kadar yaygındı ki sağlayıcılar **oturum jetonu gerektiren korumalı sürümü (IMDSv2)** zorunlu kılmaya başladı:

```bash
# IMDSv2: once PUT ile oturum jetonu al, sonra baslikla oku
TOKEN=$(curl -s -X PUT "http://169.254.169.254/latest/api/token" \
  -H "X-aws-ec2-metadata-token-ttl-seconds: 3600")
curl -s -H "X-aws-ec2-metadata-token: $TOKEN" \
  http://169.254.169.254/latest/meta-data/iam/security-credentials/uygulama-rolu
```

Jeton yalnızca **PUT** isteğiyle alınır; tipik SSRF ise saldırgana yalnızca basit **GET** attırabilir → kimlik bilgisi okunamaz. Bu yüzden IMDSv2 zorunlu kılınmalıdır.

## Gerçek dünyadan: Capital One (2019)

- Saldırgan, bankanın **yanlış yapılandırılmış WAF**'ındaki (web uygulaması güvenlik duvarı) açıkla SSRF yaptı.
- `169.254.169.254` metadata servisine ulaşıp **WAF'a atanmış rolün** geçici kimlik bilgilerini aldı.
- Rol gereğinden genişti: S3 kovalarını listeleyip okuyabiliyordu → **yüz milyondan fazla** kişinin başvuru ve hesap verisi sızdı.

Ders: her katman zinciri tek başına kırabilirdi — WAF doğru yapılandırılsaydı SSRF olmazdı; IMDSv2 zorunlu olsaydı basit istek kimlik bilgisi çekemezdi; role en az yetki uygulansaydı çalınan kimlik kovalara erişemezdi. Felaketi, tek kontrolün değil **üçünün birden** zayıf olması mümkün kıldı.

## 6. haftaya köprü: katmanlı savunma

Bulut güvenliği ile web güvenliği ayrılamaz: teoride öğrenilen SSRF, bulutta doğrudan hesap ele geçirme aracı olur. Üç katman birlikte kurulmalı:

1. Uygulama düzeyinde **SSRF'yi önlemek**,
2. Metadata servisinin **korumalı sürümünü (IMDSv2) zorunlu kılmak**,
3. Makinelere atanan rollere **en az yetki** — kimlik bilgisi çalınsa bile zarar sınırlı kalır.

Ayrıntılı SSRF savunmaları için [SSRF ve bulut metadata](topic:ssrf-cloud-metadata); rol izinleri için [bulut IAM politikaları](topic:cloud-iam-policies).

**Ek açıklama (kaynak dışı):**

- AWS'de güvenlik grupları yalnızca **izin** kuralı içerir (açık ret yazılamaz, eşleşmeyen trafik reddedilir) ve tüm kurallar birlikte değerlendirilir. Ağ ACL'leri ise hem izin hem **ret** kuralı içerir, numaralı kurallar küçükten büyüğe sırayla değerlendirilir ve stateless oldukları için dönüş trafiğine (geçici/ephemeral portlar) ayrıca izin yazılması gerekir.
- IMDSv2 ayrıca jetonlu yanıtların IP paketindeki atlama sınırını (hop limit, varsayılan 1) kullanır; böylece konteyner veya proxy arkasından erişim zorlaşır. Ancak saldırgan isteğin yöntemini ve başlıklarını da denetleyebiliyorsa (tam istek kontrolü olan SSRF) IMDSv2 tek başına yetmez; SSRF düzeltmesi ve en az yetki yine gereklidir. Azure ve Google Cloud da metadata isteklerinde özel bir başlık (`Metadata: true`, `Metadata-Flavor: Google`) zorunlu tutar.
- Capital One olayında etkilenen kişi sayısı ABD'de yaklaşık 100 milyon, Kanada'da yaklaşık 6 milyon olarak açıklanmıştır.
