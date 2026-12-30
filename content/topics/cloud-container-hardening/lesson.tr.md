## Neyi inşa ettiğine dikkat et

Konteynerin taşınabilirliğinin bedeli şudur: imaja koyduğun her şey — her kütüphane, her araç, yanlışlıkla bırakılmış her dosya — imajla birlikte her yere gider ve kalıcı olur. Konteyner güvenliği, imajın nasıl **inşa edildiğinden** çalışma zamanında nasıl **kısıtlandığına** kadar uzanan kararların toplamıdır. Kitap kuralları şu sırayla verir: minimal taban imaj (birinci), imaj tarama (ikinci), imza ve doğrulama (üçüncü), çalışma zamanı yetkisi (dördüncü) ve sır yönetimi (beşinci); Dockerfile sertleştirme ilk kuralın somut hâlidir.

## Minimal ve güvenilir taban imaj

- Tam bir dağıtımı taban alan devasa imaj, uygulamanın hiç kullanmadığı yüzlerce paket taşır; her biri potansiyel açık ve saldırgan için araçtır. İçeride kabuk, paket yöneticisi ve ağ araçları bulan saldırgan keşfe ve yatay harekete hemen başlar.
- **Minimal taban imaj**, yalnızca çalışmak için mutlaka gerekeni içerir. **Distroless** imajlarda kabuk (shell) bile yoktur → [saldırı yüzeyi](glossary:attack-surface) küçülür, içeri giren saldırganın eli kolu bağlanır.
- **Kaynak önemlidir:** resmî, iyi bakılan, düzenli güncellenen taban imajlar bilinmeyen kaynaklı imajlara tercih edilir; bu tedarik zinciri riskini baştan azaltır.
- Güvenilir kaynaktan küçük imaj seçmek, güvenliğin en ucuz ve en etkili adımlarındandır.

## Dockerfile sertleştirme: güvensiz ve güvenli

Güvensiz örnek:

```dockerfile
FROM ubuntu:latest
ENV API_KEY=sk-canli-anahtar-1234
RUN apt-get update && apt-get install -y \
    python3 python3-pip build-essential curl git
COPY . /app
WORKDIR /app
RUN pip3 install -r requirements.txt
CMD ["python3", "app.py"]
```

Her satırda bir hata vardır:

| Sorun                               | Neden tehlikeli?                                                         |
| ----------------------------------- | ------------------------------------------------------------------------ |
| `latest` etiketi                    | Öngörülemez; yarın farklı bir sürüm çekilebilir, sessizce kayabilir      |
| `ENV` ile gömülü API anahtarı       | Katman kalıcılığı yüzünden imaja erişen herkes çıkarabilir               |
| Tam İS + build-essential, curl, git | İmaj devleşir; saldırgana keşif ve yatay hareket için hazır alet çantası |
| `USER` yok → root olarak çalışır    | Bir kaçış açığı doğrudan ana sistemde root demektir (en tehlikelisi)     |

Sertleştirilmiş **çok aşamalı** (multi-stage) sürüm:

```dockerfile
# 1. aşama: derleme
FROM python:3.12-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

# 2. aşama: çalışma (distroless: kabuk ve paket yöneticisi yok)
FROM gcr.io/distroless/python3-debian12
WORKDIR /app
COPY --from=builder /install /usr/local
COPY app.py .
USER 10001
CMD ["app.py"]
```

Farklar: çok aşamalı yapı derleme araçlarını (pip, derleyiciler, ara dosyalar) birinci aşamada bırakır, son imaja yalnızca çalışan eser girer; distroless tabanda `sh`/`bash` yoktur, keşif neredeyse imkânsızlaşır; sabit sürüm imajı tekrarlanabilir kılar; sır yoktur (çalışma zamanında verilir); `USER 10001` ile root olmayan, sabit UID'li kullanıcı. Fark biraz mühendislik disiplinidir ama sonuç, "tek açıkla ana sistemde root" ile "kaçacak yer bile yok" arasındaki uçurumdur.

**Ek açıklama (kaynak dışı):** Etiketler (`python:3.12-slim` gibi) de değiştirilebilir; gerçek tekrarlanabilirlik için imaj özetine (`@sha256:...`) sabitlemek daha güçlüdür. Ayrıca derleme ve çalışma aşamalarındaki Python sürümleri aynı olmalıdır: `distroless/python3-debian12` Debian 12'nin Python'unu (3.11) kullanır, 3.12 için kurulan paketler orada bulunamayabilir. Örnek fikri doğru anlatır ama birebir uygulanırken bu eşleşme kontrol edilmelidir.

## İmaj tarama

Yüzlerce bağımlılık içeren bir imajda bilinen açıklı kütüphane olup olmadığını gözle anlamak imkânsızdır. **Trivy** gibi tarayıcılar imajdaki tüm İS paketlerini ve uygulama bağımlılıklarını çıkarır, zafiyet veritabanlarıyla karşılaştırır ve hangi bileşenin hangi CVE'yi taşıdığını **ciddiyet** ve **düzeltilmiş sürüm** bilgisiyle raporlar.

```bash
trivy image --severity HIGH,CRITICAL --exit-code 1 benim-uygulama:1.4.2
# libssl3  CRITICAL  kurulu 3.0.11-1  düzeltilmiş 3.0.13-1
# pip      HIGH      kurulu 23.0.1    düzeltilmiş 23.3
echo $?   # 1 → eşik aşıldı, CI/CD dağıtımı durur
```

Çıktıyı okumak bir karar üretmektir:

- **Kurulu ve düzeltilmiş sürüm dolu** → taban imajı/bağımlılığı güncelle, yeniden inşa et.
- **`--exit-code 1`** → açık bulunursa sıfırdan farklı çıkış kodu; CI/CD imajı üretime göndermeden durur. İnsan hatırlamasa bile kritik açıklı imaj otomatik reddedilir.
- **Düzeltilmiş sürüm boş** (henüz yama yok) → bağlama göre karar: bileşeni kaldırmak, riski kabul edip belgelemek veya geçici azaltma uygulamak.

Sınır: tarayıcılar yalnızca **bilinen** açıkları bulur; [sıfır gün](glossary:zero-day) açıkları ve uygulamanın kendi mantık hataları taramadan geçebilir. Tarama tek başına çözüm değil, kod incelemesi, çalışma zamanı izleme ve en az yetkiyle birlikte bir katmandır.

## İmza ve doğrulama

Soru: çalıştırdığın imaj gerçekten senin ürettiğin, kurcalanmamış imaj mı? İmaj deposu ele geçirilirse saldırgan meşru imajı zararlısıyla değiştirebilir. Çözüm: imaj üretildiği anda **kriptografik olarak imzalanır**; dağıtım ortamı yalnızca geçerli imzalı imajları çalıştırır. Depoya zararlı imaj sokulsa bile imzasız olduğu için reddedilir. Bu, kökenin (provenance) güvencesidir; modern araçlar (**Sigstore/cosign**) bunu kolaylaştırmıştır. Ayrıntı: [yazılım tedarik zinciri](topic:cloud-software-supply-chain).

## Ayrıcalıklı konteyner ve yetenek sınırlama

En tehlikeli hatalardan biri **ayrıcalıklı konteyner** (privileged container) çalıştırmaktır: konteynere ana sistemin yeteneklerine geniş erişim vermek yalıtımı büyük ölçüde kaldırır; içindeki tek açık doğrudan [kaçış](topic:cloud-container-vs-vm-escape) olabilir. İyi uygulama [en az yetkidir](glossary:least-privilege):

```bash
docker run \
  --user 10001:10001 \
  --read-only \
  --cap-drop ALL \
  --security-opt no-new-privileges \
  --pids-limit 128 \
  --memory 256m --cpus 0.5 \
  --name web benim-uygulama:1.4.2

# Karşıt örnek — ASLA:
docker run --privileged -v /:/host benim-uygulama
```

| Bayrak                             | Kapattığı yol                                                 |
| ---------------------------------- | ------------------------------------------------------------- |
| `--user 10001:10001`               | root olmayan kullanıcı                                        |
| `--read-only`                      | kök dosya sistemi salt-okunur; kalıcı dosya bırakmak zorlaşır |
| `--cap-drop ALL`                   | tüm çekirdek yetenekleri bırakılır, en düşük düzey            |
| `--security-opt no-new-privileges` | süreç çalışırken yetki kazanamaz                              |
| `--pids-limit 128`                 | süreç bombasına karşı                                         |
| `--memory`, `--cpus`               | kaynak tavanı (cgroup)                                        |

`--privileged` ve ana sistem kökünü bağlamak (`-v /:/host`) tüm yalıtımı kaldırır, tek açığı tam sistem ele geçirmeye çevirir; üretimde neredeyse hiçbir zaman kullanılmamalıdır.

## Sır yönetimi

En sık ihlal edilen kural: **sırlar imaja gömülmez.** API anahtarı, veritabanı parolası, özel anahtar imaja yazılırsa katmanlar kalıcı ve paylaşıldığı için silinmiş görünse bile eski katmanda durur; imaj paylaşımlı depoya gönderildiğinde dünyanın öbür ucuna ulaşabilir.

"Yaz ve sil" yanılgısı terminalde çürür:

```bash
docker history --no-trunc benim-uygulama:eski | grep -i api_key
# RUN echo "API_KEY=sk-canli-1234" > /app/.env   <- sır bu katmanda
# RUN rm /app/.env                               <- yalnızca silme işareti
dive benim-uygulama:eski   # katman katman dosya farklarını gezer, sırrı bulur
```

`rm` yalnızca üst görünümden kaldırır (whiteout); önceki katman değişmez. Doğrusu sırrı **çalışma zamanında** vermektir: ortam değişkenleri (dikkatle) ya da daha iyisi merkezî, şifreli bir **sır yönetim sistemi** (secrets manager); konteyner sırrı kimliği doğrulanmış biçimde ve geçici olarak alır, sır imajda, depoda veya günlüklerde iz bırakmaz. Ayrıca bkz. [sır yönetimi ve döndürme](topic:secrets-management-rotation).

## İşlenmiş örnek: sertleştirilmiş konteyner

1. Küçük, resmî taban imaj.
2. Derleme aracı, paket yöneticisi, gereksiz kabuk yok; çok aşamalı yapı.
3. Ayrıcalıksız kullanıcı.
4. Salt-okunur kök dosya sistemi.
5. İmajda tek bir sır yok; sırlar çalışma zamanında.
6. Dağıtımdan önce tarayıcıdan temiz geçer ve imzalanır.

Her biri küçük görünür; birlikte saldırganın hareket alanını dramatik biçimde daraltır — bir katman düşse diğerleri ayakta kalır.

## Yaygın konteyner hataları (kontrol listesi)

- İmajı root olarak çalıştırmak
- `latest` gibi belirsiz, değişebilen etiketlere bağlanmak
- İmaja sır gömmek
- Güncellenmemiş taban imaj kullanmak
- Derleme araçlarıyla uygulamayı tek devasa imajda taşımak
- İmajları hiç taramamak
- Gereğinden fazla yetenek veya ana sisteme geniş erişim vermek

Ortak payda **kolaylıktır**; güvenli alternatif biraz daha çaba ister ama bir ihlalin bedeline göre son derece ucuzdur.
