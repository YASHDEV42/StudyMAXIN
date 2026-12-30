## En zayıf halka sen olmayabilirsin

Modern yazılımın rahatsız edici gerçeği: çalıştırdığın kodun büyük çoğunluğunu **sen yazmazsın**. Tipik uygulama düzinelerce doğrudan ve yüzlerce dolaylı açık kaynak bağımlılığa dayanır. Buna kodu inşa eden ve dağıtan araç zinciri — derleyiciler, paket yöneticileri, CI/CD boru hatları, imaj depoları — eklenince devasa bir **güven ağı** çıkar. Her halkasına güvendiğin bu ağ aynı zamanda saldırganın hedefidir ([tedarik zinciri saldırısı](glossary:supply-chain-attack)).

## Trusting Trust: kırk yıllık uyarı

**Ken Thompson** (1943–, Unix'in yaratıcılarından), 1984'teki Turing Ödülü konuşması **"Reflections on Trusting Trust"**ta şunu sordu: kendi yazmadığın bir yazılıma — hatta onu derleyen derleyiciye — nasıl güvenebilirsin?

- Bir derleyici, kaynak kodda hiçbir iz bırakmadan ürettiği programlara gizlice **arka kapı** ekleyecek biçimde zehirlenebilir.
- Derleyici bu davranışı, kendi kaynağı temizlense bile **kendini yeniden üreterek** sürdürebilir.
- Sonuç: kendin yazmadığın hiçbir koda tam güvenemezsin; kötülük gözünün göremeyeceği bir katmana gömülmüş olabilir.

Uzun süre teorik merak gibi görünen bu fikir, tedarik zinciri saldırıları çağında yeniden güncel. Ayrıntı: [Trusting Trust](topic:trusting-trust).

## Bağımlılık riskleri

Açık kaynak paket ekosistemi çok verimlidir ama bir güven zinciridir. Saldırı yolları:

| Saldırı                                                                        | Nasıl işler?                                                                                                           |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| [Typosquatting](glossary:typosquatting) (yazım hatası kapma)                   | Popüler pakete çok benzeyen (bir harf farklı) zararlı paket yayımlanır; aceleyle yanlış yazan geliştirici onu kurar    |
| [Dependency confusion](glossary:dependency-confusion) (bağımlılık karışıklığı) | Kurumun iç paket adıyla aynı adda paket genel depoya yüklenir; yapı sistemi yanlışlıkla genel (zararlı) sürümü çeker   |
| Bakımcı hesabının ele geçirilmesi / sosyal mühendislik                         | Meşru, yaygın paketin bakımcısı zararlı sürüm yayımlamaya zorlanır/kandırılır; sürüm binlerce projeye otomatik yayılır |

Ders: güvendiğin bir bileşen senin en zayıf halkan olabilir. Savunma, **körü körüne güveni doğrulanabilir güvene** çevirmektir (SBOM, imzalama, SLSA). Bağımlılıklar için bkz. [bağımlılık riski ve Log4Shell](topic:dependency-supply-chain-log4shell).

## Gerçek dünyadan: SolarWinds (2020)

Saldırganlar dünya çapında binlerce kurumun (büyük şirketler, devlet kurumları) kullandığı bir ağ yönetim yazılımının **yapı sürecine** sızdı. Zararlı kod SolarWinds'in kendi meşru boru hattından geçti, şirketin **kendi geçerli sertifikasıyla imzalandı** ve rutin güncelleme olarak dağıtıldı; içinde aylarca sessizce bekleyen bir arka kapı vardı.

Dersler:

- En zayıf halka senin sistemin değil, **güvendiğin tedarikçi** olabilir.
- **İmza tek başına yetmez**: sorun anahtarın geçerliliği değil, imzalanan şeyin zaten zehirlenmiş olmasıydı.

**Ek açıklama (kaynak dışı):** Kaynak, saldırganların kodu "yazılımın kaynağına eklediğini" söyler. Kamuya açık analizlere göre kaynak kod deposu temiz kalmıştır; yapı sunucusundaki bir yazılım (SUNSPOT olarak adlandırıldı) derleme sırasında bir kaynak dosyayı geçici olarak değiştirip arka kapıyı (SUNBURST) ikiliye yerleştirmiştir. Bu, Thompson'ın "kaynakta görünmeyen kötülük" fikrine çok yakındır ve neden yapı sürecinin korunması gerektiğini gösterir.

## Saldırının anatomisi

Geliştirici → bağımlılık (açık kaynak) → yapı (CI/CD) → imaj deposu → kullanıcı. Saldırgan bu boru hattının **herhangi bir halkasına** zararlı kod enjekte eder; kod imzalı, "temiz" kanalla aşağı akıştaki tüm kurbanlara akar. Kurban, çıktıyı güvenilir kaynaktan geldiği için sorgulamaz. Zincirin gücü en zayıf halkası kadardır.

## Savunma 1: SBOM — yazılımın içindekiler listesi

[SBOM](glossary:software-bill-of-materials) (Software Bill of Materials, Yazılım Malzeme Listesi): yazılımın içindeki tüm bileşenlerin, her kütüphanenin sürümüyle birlikte envanteri — gıda ürünündeki içindekiler listesi gibi.

Neden hayati? Log4Shell gibi bir açık patladığında ilk ve en zor soru: "Bu savunmasız kütüphaneyi **hangi sistemlerim** kullanıyor?" SBOM yoksa yüzlerce sistem elle taranır, günler sürer ve saldırganlar sömürmeye devam eder. İyi tutulmuş SBOM ile envanter sorgulanır, etkilenenler dakikalar/saniyeler içinde bulunup önceliklendirilir. SBOM üretimi **Trivy** veya **syft** ile otomatikleşir ve giderek düzenleyici zorunluluk hâline gelir.

| Ölçüt      | SPDX                                | CycloneDX                         |
| ---------- | ----------------------------------- | --------------------------------- |
| Köken/odak | Lisans uyumluluğu, Linux Foundation | Güvenlik, OWASP                   |
| Güçlü yanı | Olgun, geniş kurumsal kabul         | Zafiyet ve tedarik zinciri odaklı |
| Biçimler   | JSON, YAML, etiketli metin          | JSON, XML                         |

İkisi de "içinde ne var?" sorusunu yanıtlar; seçim çoğu zaman araç ekosistemine bağlıdır. CycloneDX çekirdeği, her bileşeni sürümü ve evrensel paket adıyla (**purl**) listeler:

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.5",
  "components": [
    {
      "type": "library",
      "name": "log4j-core",
      "version": "2.14.1",
      "purl": "pkg:maven/org.apache.logging.log4j/log4j-core@2.14.1"
    }
  ]
}
```

```bash
syft benim-uygulama:1.4.2 -o cyclonedx-json > sbom-uygulama.json
grep -l "log4j-core@2.14" sbom-*.json
# sbom-odeme.json
# sbom-rapor.json
```

**Ek açıklama (kaynak dışı):** Bu `grep` yalnızca 2.14.x sürümlerini bulur. Log4Shell (CVE-2021-44228) 2.0-beta9'dan 2.14.1'e kadar tüm sürümleri etkiler; gerçek bir krizde sürüm **aralığı** sorgulanmalıdır (izleyen 2.15.0/2.16.0 düzeltmeleri de ek CVE'lerle ilgilidir).

## Savunma 2: imzalama ve Sigstore

[Dijital imza](glossary:digital-signature) bir eserin kimden geldiğini ve değişmediğini kanıtlar. Tarihsel engel **anahtar yönetimiydi**: özel anahtarları saklamak, dağıtmak, doğrulamak çoğu ekip için fazla zordu, bu yüzden çoğu yazılım imzalanmıyordu. **Sigstore** ve komut satırı aracı **cosign**, kalıcı anahtar saklama yükünü kaldıran **anahtarsız** (keyless) akışla imzalamayı herkes için erişilebilir kıldı.

Anahtarsız akış: imzalayan kimlik kalıcı özel anahtar yerine **kısa ömürlü bir OIDC kimliğiyle** (ör. CI/CD sisteminin kimliği) doğrulanır; imza **şeffaf bir kütüğe** kaydedilir. Doğrulayan, imzanın **kim** ve **hangi süreç** tarafından atıldığını sınar.

```bash
cosign sign benim-uygulama:1.4.2
cosign verify benim-uygulama:1.4.2 \
  --certificate-identity=ci@sirket.com \
  --certificate-oidc-issuer=https://token.actions.githubusercontent.com
# Verified OK
cosign verify saldirgan/sahte-imaj:1.0
# error: no matching signatures
```

Kritik son adım: dağıtım ortamı (ör. Kubernetes **kabul kontrolörü**) yalnızca geçerli imzaya **ve beklenen kimliğe** sahip imajları çalıştırır. İmaj deposu ele geçirilse bile saldırgan doğru kimlikle geçerli imza üretemez; zararlı imaj başlamadan reddedilir.

**Ek açıklama (kaynak dışı):** GitHub Actions kimliğiyle imzalanan imajlarda `--certificate-identity` genellikle bir e-posta değil, iş akışının adresidir (ör. depo ve iş akışı dosyası yolu). Ayrıca imzalamanın etikete değil imaj özetine (digest) bağlanması önerilir.

## Savunma 3: SLSA — yapı sürecinin güvence çerçevesi

**SLSA** (Supply-chain Levels for Software Artifacts), yapı sürecinin ne kadar güvenilir ve kurcalamaya dirençli olduğunu **artan düzeyler** hâlinde tanımlayan olgunluk çerçevesidir. "Yapı sürecim ne kadar güvenli?" sorusuna belirsiz "oldukça" yerine somut, karşılaştırılabilir bir yanıt verir. Güncel yapı izleği (Build track):

| Düzey | Ne gerektirir?                                                                               |
| ----- | -------------------------------------------------------------------------------------------- |
| L0    | Hiçbir garanti yok — köken bilgisi bile üretilmez                                            |
| L1    | Yapının nasıl üretildiğini belgeleyen **köken (provenance)** üretilir                        |
| L2    | Köken, **barındırılan bir yapı platformunca** üretilir ve **imzalanır**                      |
| L3    | Yapı **kurcalamaya dirençli, izole, güçlendirilmiş** platformda üretilir; köken sahtelenemez |

L3 kökenli bir eserin izole, kurcalamaya dirençli ortamdan geldiği kriptografik olarak doğrulanabilir. SolarWinds'i mümkün kılan tam da bu düzeydeki güvencenin eksikliğiydi.

**Ek açıklama (kaynak dışı):** Kaynak, üst düzeylerin "tekrarlanabilir" ve "insan müdahalesiz" yapı istediğini de söyler; bu ifadeler SLSA'nın eski (v0.1) taslağındaki en üst düzeye aittir. Güncel v1.0 yapı izleği L3'te durur ve tekrarlanabilir/hermetik yapıyı zorunlu tutmaz. Ayrıca bkz. [tekrarlanabilir yapı](glossary:reproducible-build).

## CI/CD boru hattının güvenliği

Bütün savunmalar CI/CD'de buluşur. Boru hattı kaynağa, **imzalama anahtarlarına** ve üretim ortamına erişen en ayrıcalıklı yerlerdendir; ele geçirilirse her şey ele geçer (tek kritik nokta). Sertleştirme ilkeleri:

- **En az yetki:** her adım yalnızca gereken erişime sahip
- **Sırların güvenli yönetimi:** imzalama anahtarları asla düz metin durmaz
- Bağımlılıkların ve imajların **taranması**
- Üretilen her eserin **imzalanması**

Güvenli tedarik zinciri tek aracın değil, bu ilkelerin uçtan uca uygulanmasının ürünüdür. Bkz. [güvenli SDLC ve DevSecOps](topic:secure-sdlc-devsecops).

> Kendin tümüyle yaratmadığın koda, ancak onu üreten süreç kadar güvenebilirsin. — Trusting Trust dersinin özü

SBOM, imzalama ve SLSA'nın ortak amacı körü körüne güveni **doğrulanabilir güvene** çevirmektir: bir bileşene kim olduğunu "söylediği" için değil, kökeni kriptografik olarak kanıtlandığı için güvenmek. Bu, [sıfır güvenin](topic:zero-trust-architecture) "asla güvenme, daima doğrula" ilkesinin tedarik zincirine uzanmış hâlidir — haftanın belki de en önemli fikri.
