## Bu alıştırmalar nasıl çalışılmalı?

Aşağıdaki on iki alıştırma 10. haftanın kavramlarını gerçek senaryolarda birbirine bağlar: önce kendin çöz, sonra çözümü oku. Alıştırma 1, 2 ve 6 haftanın ilk yarısına ([paylaşılan sorumluluk](topic:cloud-shared-responsibility), [IAM politikaları](topic:cloud-iam-policies), [metadata servisi](topic:cloud-networking-metadata)), diğerleri konteyner, Kubernetes ve tedarik zinciri konularına dayanır.

## Alıştırma 1 — Sorumluluğu yerine koymak

**Soru:** Bir girişim müşteri belgelerini bir SaaS bulut depolama hizmetinde tutuyor. Yanlış paylaşım ayarı yüzünden bir müşterinin belgeleri başka bir müşteri tarafından görülebiliyor. Kimin hatası ve neden?

**Çözüm:** **Müşterinin** (girişimin). SaaS'ta bile "kimlik ve erişim" ile "veri paylaşım ayarları" her zaman müşteride kalır (sorumluluk matrisinin alt satırları). Sağlayıcı güvenli paylaşım araçlarını sunar; hangi belgenin kime açık olacağına müşteri karar verir. Kök neden **yanlış yapılandırmadır** — bulut ihlallerinin en yaygın türü. Ders: hizmet ne kadar "yukarı" olursa olsun, verinin kime açık olduğunu belirlemek devredilemez.

## Alıştırma 2 — SSRF'den hesap ele geçirmeye

**Soru:** Bir web uygulaması kullanıcının verdiği URL'den görsel indiriyor ve bu işlevde SSRF açığı var. Uygulama bir bulut sanal makinesinde çalışıyor ve makineye `storage:*` yetkili rol atanmış. Saldırgan adım adım ne yapar, hangi üç savunma zinciri kırar?

**Çözüm:** Zincir:

1. Uygulamayı metadata adresine (`169.254.169.254`) istek atmaya kandırır.
2. Makinenin rolüne ait **geçici kimlik bilgilerini** çalar.
3. Fazla yetkili rolle tüm depolamayı okur/siler.

Üç bağımsız savunma: (a) uygulama düzeyinde SSRF'yi engellemek (girdi olarak verilen adresleri kısıtlamak); (b) metadata servisinin **oturum jetonu gerektiren korumalı sürümünü** zorunlu kılmak; (c) role en az yetki (`storage:*` yerine yalnızca tek kovaya yazma). Üçü derinlemesine savunmanın ayrı katmanlarıdır; biri düşse diğerleri hasarı sınırlar. Bkz. [SSRF ve bulut metadata](topic:ssrf-cloud-metadata).

## Alıştırma 3 — Silinmeyen sır

**Soru:** Geliştirici Dockerfile'da API anahtarını bir dosyaya yazıyor, kullanıyor, sonraki komutla siliyor ve "anahtar imajda yok" diyor. Neden yanılıyor?

**Çözüm:** İmaj katmanları **kalıcı ve değişmezdir**. Anahtarı yazan komut bir katman, silen komut ayrı ve sonraki bir katman oluşturur. Silme dosyayı yalnızca en üst görünümden kaldırır; anahtarın yazıldığı katman imajda durur ve imajı inceleyen herkes çıkarabilir. Doğrusu sırrı imaja hiç sokmamak, çalışma zamanında sır yönetim sisteminden veya güvenli bir ortam değişkeninden vermektir. Bkz. [konteyner sertleştirme](topic:cloud-container-hardening).

## Alıştırma 4 — Kolaylığın bedeli

**Soru:** Ekip bir işi hızlı çalıştırmak için Kubernetes'te internete açık bir web uygulaması çalıştıran Pod'a `cluster-admin` veriyor. Neden özellikle tehlikeli, hangi iki ilke ihlal ediliyor?

**Çözüm:** İnternete açık uygulama en olası ilk ihlal noktasıdır. Pod ele geçirilirse `cluster-admin` sayesinde saldırgan **tüm kümeyi devralır**: her Pod'u okur, her secret'ı alır, yeni iş yükleri çalıştırır. İhlal edilen ilkeler: **en az yetki** (iş için küme yöneticiliği gerekmiyordu) ve **segmentasyon/derinlemesine savunma** (dışa açık bileşene bu kadar geniş yetki, tek açığı felakete çevirir). Doğrusu: dar bir rol + ağ politikalarıyla erişimi kısıtlamak. Bkz. [Kubernetes güvenliği](topic:cloud-kubernetes-security).

## Alıştırma 5 — İmza neden yetmedi?

**Soru:** SolarWinds'te zararlı güncelleme geçerli imzalıydı. İmzalar işe yaramaz mı? SBOM ve SLSA ne fark yaratırdı?

**Çözüm:** İmzalar işe yarar ama yalnızca "bu eser imzalayan tarafından üretildi ve değişmedi" der, "içeriği güvenli" demez. Sorun imzanın geçersizliği değil, imzalanan şeyin yapı sürecinde **zaten zehirlenmiş** olmasıydı. **SBOM**, güncellemedeki bileşenleri görünür kılarak beklenmedik bir eklentiyi fark etme şansı verirdi. **SLSA** asıl çözümdür: yapının kurcalamaya dirençli, izole ve doğrulanabilir olmasını şart koşarak zararlı kodun boru hattına sızmasını çok zorlaştırırdı. Ders: imza **gerekli ama yeterli değil**; köken ve sürecin bütünlüğü de güvenceye alınmalı.

## Alıştırma 6 — Politikadaki tehlikeyi ayıklamak

**Soru:** Bir görsel yükleme uygulaması için yazılmış politika:

```json
{
  "Effect": "Allow",
  "Action": ["s3:*"],
  "Resource": "*"
}
```

İki sorunu bul ve en az yetkiyle düzelt.

**Çözüm:**

1. `"s3:*"` tüm depolama eylemlerini (okuma, yazma, silme, kova politikasını değiştirme) açar; uygulamanın yalnızca **yazmaya** ihtiyacı var.
2. `"Resource": "*"` izni **tüm kovalara** uygular; uygulamanın tek kovası var.

Düzeltme:

```json
{
  "Effect": "Allow",
  "Action": ["s3:PutObject"],
  "Resource": "arn:aws:s3:::yuklenen-gorseller/*"
}
```

Kimlik ele geçirilse bile saldırgan yalnızca o kovaya dosya yazabilir; okuyamaz, silemez, başka kovaya dokunamaz.

## Alıştırma 7 — Güvensiz Dockerfile'ı sertleştirmek

**Soru:** En az üç güvenlik sorununu adlandır ve düzelt:

```dockerfile
FROM ubuntu:latest
ENV DB_PASS=canli-parola-42
RUN apt-get update && apt-get install -y python3 python3-pip build-essential
COPY . /app
CMD ["python3", "/app/app.py"]
```

**Çözüm:**

| #   | Sorun                                   | Düzeltme                                                                    |
| --- | --------------------------------------- | --------------------------------------------------------------------------- |
| 1   | `latest` öngörülemez                    | Sabit sürüm (ör. `python:3.12-slim`)                                        |
| 2   | `ENV` ile gömülü parola katmanda kalır  | Sır imaja girmez; çalışma zamanında verilir                                 |
| 3   | Tam İS + build-essential → devasa yüzey | Çok aşamalı yapı + minimal/distroless taban; derleme aracı son imaja girmez |
| 4   | `USER` yok → root çalışır               | `USER` ile root olmayan kullanıcı                                           |

Düzeltilmiş sürüm, konteyner sertleştirme konusundaki güvenli çok aşamalı Dockerfile'a benzer.

## Alıştırma 8 — Tarayıcı çıktısıyla karar vermek

**Soru:** CI/CD'de imaj taraması bir kütüphanede CRITICAL açık buluyor, "düzeltilmiş sürüm" dolu. Boru hattı ne yapmalı? Ya boş olsaydı?

**Çözüm:** Dolu ise çözüm net: bağımlılığı (veya taban imajı) o sürüme yükselt, yeniden inşa et; kritik eşiği aşan bulguda boru hattı **sıfırdan farklı çıkış koduyla durmalı**, imaj üretime çıkmamalı. Boşsa (yama yok) karar bağlama taşınır: bileşen kaldırılabilir mi, geçici azaltma (ilgili işlevi kapatmak, ağ erişimini kısmak) uygulanabilir mi, yoksa risk bilinçli ve belgeli kabul mü edilecek? Kilit ilke: karar **otomatik ve tutarlı** olmalı, "birinin fark etmesine" bırakılmamalı.

## Alıştırma 9 — Varsayılan-ret ağ politikası

**Soru:** Kümede hiç ağ politikası yok; saldırgan dışa açık web Pod'unu ele geçiriyor. Neden doğrudan veritabanına ulaşabilir, hangi iki politika engellerdi?

**Çözüm:** Varsayılan "düz ağ"dır: politika yoksa her Pod her Pod ile konuşur. Engelleyen iki politika: (1) ad alanındaki tüm Pod'lara giriş/çıkışı reddeden **varsayılan-ret**; (2) yalnızca `rol: web` etiketli Pod'lardan veritabanı portuna (ör. 5432) giriş açan dar **izin** politikası. Birlikte yanal hareketi tek bir koridora hapseder.

**Ek açıklama (kaynak dışı):** Varsayılan-ret çıkışı (Egress) da kapattığından, web Pod'larına veritabanına 5432 çıkış izni (ve DNS) veren bir kural da gerekir.

## Alıştırma 10 — SLSA düzeyini değerlendirmek

**Soru:** Ekip imajlarını cosign ile imzalıyor ama yapıyı bir geliştiricinin dizüstünde elle derliyor; köken (provenance) üretilmiyor. Hangi SLSA düzeyinde ve SolarWinds tarzı saldırıya karşı asıl eksik ne?

**Çözüm (kaynağa göre):** İmzalama tek başına köken üretmez; köken olmadığı için ekip kabaca **L0/L1 arasındadır**. İmza "kimden geldi"yi söyler, "nasıl, hangi izole süreçle üretildi"yi söylemez. Asıl eksik, yapının kurcalamaya dirençli, izole, doğrulanabilir bir platformda üretilmesidir (L2–L3). Çözüm: derlemeyi barındırılan, güçlendirilmiş yapı platformuna taşımak ve sahtelenemez köken üretmek.

**Ek açıklama (kaynak dışı):** SLSA tanımına göre L1'in tek şartı köken üretmektir; köken hiç üretilmiyorsa ekip kesin olarak **L0**'dadır ("L0/L1 arası" diye bir ara düzey yoktur).

## Alıştırma 11 — İmza doğrulaması neden başarısız oldu?

**Soru:** Kabul kontrolörü `cosign verify` ile "no matching signatures" hatası veriyor, Pod başlamıyor. İyi mi kötü mü? İki olası neden?

**Çözüm:** Bağlama göre **iyi haber**: doğrulama, imzasız ya da beklenen kimliğe uymayan bir imajı üretime çıkmadan durdurdu. Olası nedenler: (1) imaj gerçekten imzasız ya da saldırganın soktuğu sahte imaj — ret doğru davranış; (2) imaj meşru ama boru hattı imzalama adımını atladı ya da doğrulama yanlış kimlik/issuer ile yapılandırıldı — süreç hatası; imzalama düzeltilip imaj yeniden imzalanmalı. Her iki durumda doğru tepki kontrolörü "geçici kapatmak" değil, **kök nedeni bulmaktır**.

## Alıştırma 12 — Log4Shell gecesinde SBOM

**Soru:** Gece yarısı Log4Shell benzeri kritik bir açık açıklanıyor; tüm imajların CycloneDX SBOM'ları elinde. Hangi adımları izlersin, SBOM olmasaydı ne fark ederdi?

**Çözüm:** SBOM envanterini savunmasız bileşen ve **sürüm aralığı** için sorgularsın (ör. log4j-core sürümü belirli eşiğin altındaki tüm SBOM'lar) → etkilenen imajlar saniyeler içinde listelenir. Sonra önceliklendir (özellikle internete açık olanlar), yamalı sürüme yükselt, yeniden dağıt. SBOM yoksa yüzlerce sistem elle taranır, günler sürer ve saldırganlar sömürmeye devam eder. SBOM'un değeri en çok bu "kriz saatinde" ortaya çıkar. Bkz. [yazılım tedarik zinciri](topic:cloud-software-supply-chain).

## Kendini sına (cevap anahtarıyla)

1. **SaaS e-postaya geçişte müşteride kalanlar?** Kendi verisi, kullanıcı hesapları, erişim/paylaşım ayarları, kimlik yönetimi (güçlü parola, MFA, kimin neye eriştiği). Altyapı, platform ve uygulamanın kendisi sağlayıcıda.
2. **`"Action": "*"` ve `"Resource": "*"` neden tehlike işareti? "Ret önce gelir" ne demek?** Joker izinler o kimliğe her kaynakta her eylemi açar; ele geçirilirse tüm hesap yönetilebilir — en az yetkinin tam tersi. "Ret önce gelir": açık bir ret her zaman izni ezer; hiç açık izin yoksa varsayılan sonuç rettir.
3. **Konteyner–VM yalıtım farkı ve ayrıcalıklı konteyner riski?** Konteyner ana çekirdeği paylaşır (hafif, ince yalıtım); VM kendi çekirdeğini çalıştırır (ağır, güçlü yalıtım). Ayrıcalıklı konteyner bu ince yalıtımı da kaldırıp ana sisteme kaçışı kolaylaştırır.
4. **Dockerfile'a sır yazıp silmek neden yetmez?** Katmanlar kalıcı ve değişmez; silme ayrı katmandır, sır önceki katmanda kalır ve çıkarılabilir. Sır imaja hiç girmemeli, çalışma zamanında verilmeli.
5. **SolarWinds'te SBOM ve SLSA ne fark yaratır?** İmza yalnızca "kimden geldi, değişti mi"yi söyler; zararlı kod meşru anahtarla imzalanmıştı. SBOM içeriği görünür kılar; SLSA yapı sürecinin kurcalamaya direncini güvenceye alıp zararlının boru hattına sızmasını zorlaştırır.
6. **Kolaylık için `cluster-admin` vermek?** En az yetki ilkesini ihlal eder; ele geçirilen hesap/Pod tüm kümeyi devralabilir.
7. **"Sola kaydırma" ve IaC taraması?** Güvenlik denetimini sürecin başına (tasarım/kod) çekmek; IaC taraması açık kova gibi hataları henüz dosya satırıyken, üretime çıkmadan yakalayıp düzeltmeyi ucuzlatır.

## Haftanın özeti

- **Paylaşılan sorumluluk:** sağlayıcı bulutun kendisini, müşteri bulutun içindekini korur; sınır IaaS'ten SaaS'e sağlayıcıya kayar ama **veri ve erişim her modelde müşteride**. İhlallerin çoğu yanlış yapılandırmadan doğar.
- Bulutta çevre güvenliğinin yerini büyük ölçüde **IAM** alır; en az yetki yaşamsaldır. Joker (`*`) izinler ve "ret önce gelir" kritik; aşırı izin yayılması ve açık S3 kovaları en yaygın felaketler.
- VPC, güvenlik grupları, ağ ACL'leri, özel/genel alt ağlar ağ katmanında en az yetkiyi uygular; **metadata servisi + SSRF** hesap ele geçirme köprüsüdür ve katmanlı savunmayla kırılır.
- Konteynerler çekirdeği paylaşır (hafif, ince yalıtım), VM'ler kendi çekirdeğini çalıştırır. Kalıcı katmanlar güncel taban imajı ve sır gömmemeyi zorunlu kılar. Konteyner güvenliği: minimal taban, imaj tarama (Trivy), imza, root olmayan çalışma, sır yönetimi.
- Kubernetes güvenliği: RBAC, ağ politikaları, Pod güvenliği, sır yönetimi; en yaygın hata aşırı geniş yetki (`cluster-admin`). IaC taraması ve politika-kod-olarak güvenliği sola kaydırır.
- Tedarik zinciri saldırıları (SolarWinds; typosquatting, bağımlılık karışıklığı) güven ağının bir halkasını hedefler; imza tek başına yetmez. Savunma: SBOM, SLSA, imzalama (Sigstore/cosign), sağlam CI/CD — "asla güvenme, daima doğrula"nın uzantısı.
- CSPM/CWPP/CNAPP bulut duruşunu sürekli denetler; [SASE ve sıfır güven](topic:cloud-security-posture) bulut–kimlik–ağ yakınsamasının güncel çerçevesidir.
