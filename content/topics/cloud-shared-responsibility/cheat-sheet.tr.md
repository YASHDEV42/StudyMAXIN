## Sınav özeti

- **Paylaşılan sorumluluk modeli:** sağlayıcı bazı katmanları, müşteri diğerlerini korur; dağılım **hizmet modeline** göre değişir.
- Slogan: sağlayıcı **bulutun kendisinin** güvenliği; müşteri **bulutun içindekilerin** güvenliği.
- Sağlayıcı: fiziksel veri merkezi, donanım, sanallaştırma. Müşteri: açık portlar, şifreleme, izinler — üstüne koyduğu her şey.
- Sınırı yanlış anlamak = olayların en yaygın kök nedeni ("öbürü hallediyordur" boşluğu).
- Müşteri payı IaaS → PaaS → SaaS azalır, **asla sıfır olmaz**: veri ve erişim daima müşteride.

| Katman                          | IaaS | PaaS  | SaaS |
| ------------------------------- | ---- | ----- | ---- |
| Fiziksel / sanallaştırma        | S    | S     | S    |
| İşletim sistemi / yama          | M    | S     | S    |
| Çalışma zamanı                  | M    | S     | S    |
| Ağ yapılandırması               | M    | Ortak | S    |
| Uygulama                        | M    | M     | S    |
| Kimlik ve erişim                | M    | M     | M    |
| Veri (sınıflandırma, şifreleme) | M    | M     | M    |

- "Ortak" (gri) alanlar en tehlikeli bölgeler.
- Açık kova = "veri ve erişim" katmanı hatası → müşterinin hatası (kasa benzetmesi).
- İhlallerin çoğu: sağlayıcının kırılması değil **müşterinin yanlış yapılandırması** — açık kova, geniş politika, açık yönetim portu, şifresiz yedek.
- Üç boşluk: **yama** (IaaS'te müşteri), **yedek** (dayanıklılık ≠ yedek), **günlükleme/izleme** (çoğu zaman varsayılan kapalı/kısa).
- Çözüm: sorumluluk sınırını yazılı tanımla; her katmanda "bunu kim yapıyor?"
