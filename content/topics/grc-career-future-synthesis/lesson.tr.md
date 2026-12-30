> Bu hafta sınav kapsamı dışında olabilir; kısa özet.

## Kariyer yolları ve roller

Siber güvenlik tek bir meslek değil, bir "takımyıldız"dır: kırmızı takım/sızma testi, mavi takım/SOC, mor takım, AppSec/DevSecOps, bulut güvenliği, GRC, adli bilişim ve tehdit istihbaratı, güvenlik mimarisi.

| Rol            | Ne yapar                     | Temel beceri                 |
| -------------- | ---------------------------- | ---------------------------- |
| SOC analisti   | İzleme, triyaj               | SIEM, log analizi            |
| Sızma testçisi | Açık bulma                   | Sömürü, betik, rapor         |
| DFIR uzmanı    | Olay müdahalesi, adli analiz | Bellek/disk, zaman çizelgesi |
| GRC uzmanı     | Yönetişim, risk, uyum        | Standartlar, iletişim        |
| CISO           | Program liderliği            | Risk-iş dili, bütçe          |

Yukarı çıktıkça teknik derinliğin yerini iletişim ve iş dili alır.

**Sertifikalar** pusuladır, diploma değil: Security+ (temel), OSCP (uygulamalı saldırı), CISSP (yönetim/mimari, deneyim şartlı). Daha geniş harita: Network+, CEH, CySA+, GIAC (GCIH), CISM, CISA, CCSP. Satıcıdan bağımsız temel önce gelir.

## Etik ve yasa

Kırabilecek bilgiye sahip olmak kırma hakkı vermez: yalnızca açık izinli sistemlerde çalış, açıkları sorumlu biçimde bildir, veriyi kötüye kullanma. Türkiye'de izinsiz erişim [Türk Ceza Kanunu](glossary:turkish-penal-code)'nun bilişim suçları maddeleriyle cezalandırılır; "sadece merak ettim" ya da "bildirecektim" savunma değildir. Tek soru: açık, yazılı iznim var mı?

## Ufuktaki tehditler

- **Post-kuantum:** "şimdi topla, sonra çöz" tehdidi geçişi bugünden zorunlu kılar. NIST 2024: ML-KEM (FIPS 203, anahtar değişimi; RSA/ECDH yerine), ML-DSA (FIPS 204, imza; RSA/ECDSA yerine), SLH-DSA (FIPS 205, hash tabanlı imza). Yol haritası: kripto envanteri → riske göre önceliklendir → kripto çevikliği → hibrit dağıtım → tam geçiş. Ayrıntı: [PQC geçişi](topic:pqc-algorithms-migration).
- **Yapay zekâ:** istem enjeksiyonu, model zehirleme, OWASP LLM Top 10; savunmada anomali tespiti ve otomasyon.
- **IoT/OT ve kritik altyapı:** on yıllarca çalışan, zor yamalanan sistemler; Stuxnet fiziksel zararın mümkün olduğunu gösterdi; IoT varsayılan parolalarla botnet riski taşır.

## On dört haftanın sentezi

H1 zihniyet; H2–3 kriptografi (gizli anahtar, gizli tasarım değil); H4 kimlik (asla güvenme, daima doğrula, en az yetki); H5–6 web (girdiye güvenme); H7–8 ağ ve sistem (katmanlı savunma); H9–10 kötücül yazılım ve bulut (tedarik zinciri); H11–12 gizlilik ve YZ; H13 operasyonlar (hazırlık ve hız); H14 yönetişim. Ana mesaj (Schneier): güvenlik bir ürün değil, bir süreçtir.

## Çözümlü alıştırmalardan önemli noktalar

- **ALE kararı:** AV 1.500.000, EF 0,6 → SLE 900.000; ARO 1 → ALE 900.000. Kontrol 250.000 TL/yıl, ARO 0,25 → ALE 225.000; azalma 675.000, koruma değeri 425.000, ROSI = 425.000/250.000 = %170.
- **İki kontrol:** A (80.000, ALE 600.000) değer 220.000, ROSI %275; B (350.000, ALE 150.000) değer 400.000, ROSI %114. A verimli, B daha çok risk kapatır; önce A sonra B.
- **Çerçeve seçimi** (kart alan, AB müşterili SaaS): PCI-DSS + GDPR (+ KVKK) + SOC 2 Tip II; içeride NIST CSF ve CIS, sonra ISO 27001.
- **İhlal zamanı:** Pazartesi 09:00 tespit → en geç Perşembe 09:00 bildirim.
- **Yedekleme:** RPO 4 saat, RTO 8 saat, kısıtlı depolama → haftalık tam + gün içi artımlı, ılık alan, 3-2-1 ile çevrimdışı ve değiştirilemez kopya, geri yükleme testi.
- **RACI:** R = GRC uzmanı, A = CISO (tek A), C = iş birimi, C/I = satınalma.
- **PQC önceliği:** 30 yıl gizli kalacak hasta kayıtları en acil; aciliyet, verinin gizli kalma süresiyle orantılıdır.
- Kendini sına: 500.000 × 0,6 = 300.000 SLE, × 0,25 = 75.000 TL/yıl ALE.
