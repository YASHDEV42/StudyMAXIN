## Sınav özeti

- İmaja giren her şey her yere gider ve kalıcıdır → güvenlik = inşa kararları + çalışma zamanı kısıtları.
- **Taban imaj:** minimal, resmî, güncel. **Distroless** = kabuk ve paket yöneticisi yok → küçük yüzey, saldırganın eli bağlı.
- Güvensiz Dockerfile'ın dört hatası: `latest` (öngörülemez), `ENV` ile sır (katmanda kalır), tam İS + build-essential/curl/git (dev yüzey + alet çantası), root çalışma (kaçış = ana sistemde root).
- Güvenli sürüm: **multi-stage** (derleme araçları son imaja girmez), distroless, sabit sürüm, sır yok, `USER 10001`.
- Kaynak dışı not: etiket de değişebilir; `@sha256:` özetine sabitlemek daha güçlü.
- **Trivy:** paketleri çıkarır, CVE veritabanıyla eşler; ciddiyet + kurulu + düzeltilmiş sürüm verir.
- `trivy image --severity HIGH,CRITICAL --exit-code 1 <imaj>` → bulgu varsa çıkış kodu 1 → CI/CD durur.
- Düzeltilmiş sürüm dolu → yükselt + yeniden inşa. Boş → kaldır / belgeli risk kabulü / geçici azaltma.
- Tarama yalnızca **bilinen** açıkları bulur (sıfır gün ve mantık hataları kaçar) → tek katman.
- **İmza:** imaj üretilince imzalanır (Sigstore/cosign); ortam yalnızca geçerli imzalıyı çalıştırır → depo ele geçirilse bile imzasız imaj reddedilir.
- Sertleştirilmiş çalışma: `--user 10001:10001`, `--read-only`, `--cap-drop ALL`, `--security-opt no-new-privileges`, `--pids-limit 128`, `--memory 256m --cpus 0.5`.
- **ASLA:** `--privileged -v /:/host` → tüm yalıtım biter, tek açık = tam sistem ele geçirme.
- **Sırlar imaja gömülmez.** "Yaz ve sil" çözüm değil: `docker history --no-trunc` ve `dive` eski katmandaki sırrı gösterir.
- Doğrusu: sır çalışma zamanında, tercihen **secrets manager**'dan, kimlik doğrulamalı ve geçici.
- Sertleştirilmiş konteynerin 6 özelliği: küçük resmî taban; araç/kabuk yok (multi-stage); ayrıcalıksız kullanıcı; salt-okunur kök; imajda sır yok; taranmış + imzalı.
- Yaygın hatalar: root, `latest`, gömülü sır, eski taban, tek dev imaj, tarama yok, fazla yetenek. Ortak payda: kolaylık.
