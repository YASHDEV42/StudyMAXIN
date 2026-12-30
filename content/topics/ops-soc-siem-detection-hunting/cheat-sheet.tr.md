## Sınav özeti

- SOC katmanları: K1 triyaj, K2 derin inceleme/müdahale, K3 avcılık/adli bilişim/tespit mühendisliği.
- Modeller: iç SOC, MSSP (yalnız izleme), MDR (tespit + müdahale), hibrit.
- SIEM adımları: toplama → normalizasyon → korelasyon → uyarı.
- Korelasyon: tek tek masum olaylar birlikte saldırı örüntüsü olur.
- SIEM merkezî beyin, EDR uç nokta, XDR çapraz katman, SOAR otomasyon "kası".
- MTTD tespit süresi, MTTR müdahale süresi; amaç ikisini küçültmek.
- Sigma = platformdan bağımsız YAML kural; `tags` ile ATT&CK tekniğine bağlanır.
- Yanlış pozitif → uyarı yorgunluğu; yanlış negatif → kaçırılan saldırı.
- Kesinlik = DP/(DP+YP), duyarlılık = DP/(DP+YN); örnek: %3 ve 0,75.
- İmza temelli: hızlı, az gürültü, yalnız bilinen; davranış temelli: bilinmeyeni de yakalar.
- Bal küpü / kanarya token'ı: neredeyse sıfır yanlış pozitifli alarm.
- Tehdit avcılığı proaktif ve hipotez temellidir; çıktısı yeni tespit veya kapatılan kör noktadır.
