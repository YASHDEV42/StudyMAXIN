> Bu hafta sınav kapsamı dışında olabilir; kısa özet.

## Uyum ve hukuk

**KVKK** (Türkiye): kişisel veri = kimliği belirli/belirlenebilir gerçek kişiye ilişkin her bilgi. İlkeler: hukuka uygunluk, belirli ve meşru amaç, ölçülülük, doğruluk, saklama süresiyle sınırlılık. Kilit kavram **açık rıza** (kanuni istisnalar dışında). Denetleyen: Kişisel Verileri Koruma Kurumu/Kurulu; eşik aşılırsa **VERBİS** kaydı.

**GDPR** (AB): AB'deki bireylerin verisini işleyen dünyadaki herkesi bağlar. Haklar: erişim, düzeltme, silme/unutulma, taşınabilirlik. Kitaba göre KVKK'da veri taşınabilirliği açıkça yoktur, itiraz hakkı sınırlıdır.

Roller: **veri sorumlusu** (neden/nasıl işleneceğine karar verir) ve **veri işleyen** (talimatla işler, ör. bulut sağlayıcı); aralarında veri işleme sözleşmesi. GDPR bazı kurumlarda DPO ister.

**İhlal bildirimi:** GDPR'da farkına varıldıktan sonra **72 saat** içinde denetim otoritesine; yüksek riskte ilgili kişilere de. KVKK Kurulu da "en kısa sürede, 72 saat içinde" bildirim öngörür. Sayaç ihlalin olduğu andan değil **fark edildiği** andan başlar. **Uyum güvenlik değildir:** tabandır, tavan değil. Diğerleri: HIPAA, CCPA/CPRA, NIS2, BDDK; PCI-DSS sözleşmeseldir.

## Politikadan kültüre

Belge hiyerarşisi: **politika** (ne/neden, üst yönetim imzası) → **standart** (ölçülebilir kural, ör. en az 12 karakter parola) → **prosedür** (adım adım); ayrıca kılavuz (önerilen) ve baseline (temel yapılandırma). İyi politika: amaç, kapsam, sorumluluk, kurallar, yaptırım, gözden geçirme sıklığı; test edilebilir cümleler. Kültür suçlayıcı değil öğretici farkındalıkla kurulur.

## İş sürekliliği ve felaket kurtarma

**BC** işi sürdürmekle, **DR** BT sistemlerini geri getirmekle ilgilidir. Temel: **BIA** (iş etki analizi) neyin önce kurtarılacağını belirler.

- **RTO**: kabul edilebilir en uzun kesinti süresi (ileriye bakar).
- **RPO**: kabul edilebilir en büyük veri kaybı, yani iki yedek arası boşluk (geriye bakar).
- **3-2-1**: 3 kopya, 2 farklı ortam, 1 uzak/çevrimdışı kopya; modern uzantı **3-2-1-1-0** (bir değiştirilemez kopya, 0 hatalı geri yükleme testi).

| Yedek                          | Yedekleme | Geri yükleme          |
| ------------------------------ | --------- | --------------------- |
| Tam                            | En yavaş  | En hızlı              |
| Artımlı (son yedekten beri)    | En hızlı  | En yavaş (tüm zincir) |
| Diferansiyel (son tamdan beri) | Orta      | Orta (tam + son dif.) |

RAID yedek değildir; aynı sistemdeki snapshot tek başına yetmez. Alanlar: soğuk (günler), ılık (saatler), sıcak (dakikalar, en pahalı). Tatbikatlar: masabaşı, gözden geçirme, simülasyon, paralel test, tam kesinti (en riskli). Örnek: RPO 15 dk → sürekli çoğaltma veya 15 dakikalık artımlı; RTO 1 saat → en az ılık, ideal sıcak alan.

## Tedarik zinciri, sigorta, metrikler

Üçüncü taraf yaşam döngüsü: ön inceleme (SOC 2, ISO 27001, anket) → sözleşme (güvenlik şartı, denetim hakkı, bildirim süresi, veri işleme sözleşmesi) → sürekli izleme → çıkış (erişimi kes, veriyi imha et). Kritiklik kademeleri, SBOM, dördüncü taraf riski (MOVEit 2023). **Siber sigorta** birinci taraf (kendi zararın) ve üçüncü taraf (başkasına verilen zarar) teminatı sunar; savaş/devlet destekli saldırı istisnası, eksik MFA/yedek/EDR tazminatı düşürebilir; itibarı geri getirmez. **KPI** geçmişe bakar (yama süresi, MTTD, MTTR, oltalama tıklama oranı); **KRI** ileriye bakar (yamasız kritik açık, MFA'sız yönetici). Goodhart yasası: ölçüt hedef olunca bozulur.
