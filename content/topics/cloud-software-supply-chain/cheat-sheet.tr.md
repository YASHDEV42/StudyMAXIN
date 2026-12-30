## Sınav özeti

- Kodunun çoğunu sen yazmazsın: düzinelerce doğrudan, yüzlerce dolaylı bağımlılık + derleyici, paket yöneticisi, CI/CD, imaj deposu = güven ağı = saldırı hedefi.
- **Ken Thompson, 1984, "Reflections on Trusting Trust"** (Turing Ödülü): zehirli derleyici, kaynakta iz bırakmadan arka kapı ekler ve kaynak temizlense de kendini yeniden üretir → yazmadığın koda tam güvenemezsin.
- **Typosquatting:** bir harf farklı zararlı paket. **Dependency confusion:** iç paket adıyla genel depoya yükleme, yapı sistemi genel sürümü çeker. **Bakımcı ele geçirme:** meşru paketin zararlı sürümü binlerce projeye yayılır.
- **SolarWinds (2020):** yapı sürecine sızma; şirketin geçerli sertifikasıyla imzalı güncelleme; aylarca bekleyen arka kapı. Ders: en zayıf halka tedarikçi olabilir, **imza tek başına yetmez** (imzalanan şey zaten zehirliydi).
- Anatomi: geliştirici → bağımlılık → yapı (CI/CD) → imaj deposu → kullanıcı; herhangi bir halkaya enjekte edilen kod tüm aşağı akışa yayılır.
- **SBOM** = yazılımın içindekiler listesi (bileşen + sürüm). Log4Shell anında "hangi sistemim etkilendi?" sorusunu günler yerine saniyeler/dakikalarda yanıtlar. Araçlar: syft, Trivy.

| SPDX                                | CycloneDX               |
| ----------------------------------- | ----------------------- |
| Lisans uyumluluğu, Linux Foundation | Güvenlik/zafiyet, OWASP |
| JSON, YAML, etiketli metin          | JSON, XML               |

- CycloneDX bileşeni: `type`, `name`, `version`, **purl** (ör. `pkg:maven/org.apache.logging.log4j/log4j-core@2.14.1`).
- **Sigstore/cosign:** anahtar yönetimi engelini kaldıran **anahtarsız** imza; kısa ömürlü **OIDC** kimliği + **şeffaflık kütüğü**. `cosign verify` kimlik ve issuer kontrol eder; imzasızda `no matching signatures`.
- Kabul kontrolörü yalnızca geçerli imza + beklenen kimliği çalıştırır → depo ele geçirilse de zararlı imaj başlamaz.
- **SLSA Build track:** L0 köken yok · L1 köken üretilir · L2 barındırılan platform kökeni üretir ve imzalar · L3 kurcalamaya dirençli, izole, güçlendirilmiş platform, sahtelenemez köken.
- SolarWinds'te eksik olan: L3 düzeyinde yapı güvencesi.
- **CI/CD** = en ayrıcalıklı tek kritik nokta (kaynak, imzalama anahtarları, üretim). İlkeler: en az yetki, düz metin anahtar yok, tarama, her eseri imzalama.
- "Kendin yaratmadığın koda ancak onu üreten süreç kadar güvenebilirsin." Hedef: körü körüne güven → **doğrulanabilir güven** (sıfır güvenin tedarik zincirine uzantısı).
