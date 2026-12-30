## Sınav özeti

- **A1 (SaaS paylaşım hatası):** müşterinin hatası; veri paylaşımı ve erişim her modelde müşteride. Kök neden yanlış yapılandırma.
- **A2 (SSRF zinciri):** metadata `169.254.169.254` → rolün geçici kimlik bilgileri → `storage:*` ile tüm depolama. Üç savunma: SSRF önleme, oturum jetonlu korumalı metadata zorunlu, en az yetkili rol.
- **A3 (yaz-sil sır):** katmanlar kalıcı; silme ayrı katman, sır önceki katmanda. Sır imaja hiç girmez.
- **A4 (`cluster-admin` web Pod'u):** tüm küme devralınır; ihlal: en az yetki + segmentasyon/derinlemesine savunma.
- **A5 (SolarWinds imzası):** imza "kimden geldi + değişmedi" der, "güvenli" demez. SBOM görünürlük, SLSA yapı bütünlüğü. İmza gerekli ama yeterli değil.
- **A6 (politika):** `s3:*` + `Resource: *` → `s3:PutObject` + `arn:aws:s3:::yuklenen-gorseller/*`.
- **A7 (Dockerfile):** `latest` → sabit sürüm; `ENV DB_PASS` → çalışma zamanı sırrı; tam İS + build-essential → multi-stage + distroless; root → `USER`.
- **A8 (tarama kararı):** düzeltilmiş sürüm dolu → yükselt, yeniden inşa, çıkış kodu ≠ 0 ile dur. Boş → kaldır / geçici azaltma / belgeli risk kabulü. Karar otomatik ve tutarlı.
- **A9 (düz ağ):** politika yoksa her Pod her Pod'a erişir. Çözüm: varsayılan-ret + `rol: web` → DB 5432 izni (kaynak dışı: web için Egress izni de gerekir).
- **A10 (laptop yapısı, köken yok):** kaynak "kabaca L0/L1" der; tanıma göre köken yoksa **L0**. Eksik: barındırılan, güçlendirilmiş platform + sahtelenemez köken (L2–L3).
- **A11 (`no matching signatures`):** iyi haber — savunma çalıştı. Neden: gerçekten imzasız/sahte imaj ya da imzalama adımı atlandı / yanlış kimlik-issuer. Kontrolörü kapatma, kök nedeni bul.
- **A12 (Log4Shell gecesi):** SBOM'ları bileşen + sürüm aralığı için sorgula → önceliklendir (internete açıklar) → yükselt → yeniden dağıt. SBOM'suz: günlerce elle tarama.
- Self-test kilitleri: SaaS'ta veri/hesap/erişim/MFA müşteride · joker izin = tüm hesap · açık ret izni ezer, izin yoksa varsayılan ret · konteyner çekirdek paylaşır · ayrıcalıklı konteyner kaçışı kolaylaştırır · shift left = denetimi başa çekmek.
- Haftanın özü: yanlış yapılandırma + aşırı yetki en büyük risk; savunma katmanlı; tedarik zincirinde "asla güvenme, daima doğrula".
