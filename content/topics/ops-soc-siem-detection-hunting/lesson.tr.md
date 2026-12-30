> Bu hafta sınav kapsamı dışında olabilir; kısa özet.

## SOC: insan, süreç, teknoloji

[SOC](glossary:security-operations-center) (Güvenlik Operasyon Merkezi) kurumu kesintisiz izleyen ekip ve yapıdır. Klasik üç katman: **Katman 1** triyaj (uyarıyı eler, yükseltir), **Katman 2** derin inceleme ve müdahale, **Katman 3** tehdit avcılığı, adli bilişim, tespit mühendisliği. En alt katman **uyarı yorgunluğu**na en açıktır; çözüm daha az ama anlamlı uyarı, SOAR otomasyonu ve bağlam zenginleştirmedir.

İşletim modelleri: iç SOC (tam denetim, pahalı), MSSP (dış izleme, uyarı iletir), MDR (dış tespit + aktif müdahale), hibrit (en yaygın).

**Aldatma:** bal küpü (honeypot) ve kanarya token'ı gerçek iş taşımadığından onlara her dokunuş neredeyse sıfır yanlış pozitifli alarmdır.

## SIEM'in dört adımı

1. Toplama (kimlik, EDR, güvenlik duvarı, DNS, web, bulut denetim logları)
2. Normalizasyon: farklı biçimleri ortak şemaya çevirir (Linux "Failed password" ile Windows EventID 4625 aynı `action=failure` olur)
3. Korelasyon: tek tek masum olayları birleştirir (çok sayıda başarısız giriş + başarılı giriş + büyük indirme = hesap ele geçirme)
4. Uyarı

Örnek SPL mantıkları: 5 dakikada >20 başarısız ve >0 başarılı giriş; beacon için bağlantı sayısı >50 ve aralıkların standart sapması <5 (insan trafiği bu kadar düzenli olmaz). Toplanıp üzerine tespit yazılmayan log yalnızca depolama masrafıdır.

| Araç | Odak                                              |
| ---- | ------------------------------------------------- |
| SIEM | Tüm loglar: korelasyon, uyarı, arama              |
| EDR  | Tek uç nokta: süreç/bellek görünürlüğü, izolasyon |
| XDR  | Uç nokta + ağ + e-posta + bulut birleşik          |
| SOAR | Yanıt iş akışlarını otomatikleştirir              |

Hız ölçütleri: **MTTD** (tespit süresi) ve **MTTR** (müdahale süresi); hedef ikisini küçültmek. Yeni cephe kimliktir: çalınmış çerez, OAuth aşırı izni, MFA yorgunluğu; "imkânsız yolculuk" gibi kimlik merkezli tespitler gerekir.

## Tespit mühendisliği ve Sigma

**Sigma**, platformdan bağımsız YAML tespit kuralıdır; Splunk/Elastic sorgusuna çevrilir. Bölümleri: `logsource` (nereye bak), `detection` (seçim + filtre + koşul), `falsepositives`, `level`, `tags` (ATT&CK etiketi, ör. `attack.t1053.005`). Örnek: EventID 4698 (yeni zamanlanmış görev), adı `$` ile biten makine hesapları filtrelenir. **Detection-as-code**: kurallar Git'te, gözden geçirilir ve "yakalamalı / dokunmamalı" örnek loglarla test edilir.

Yanlış pozitif zararsızı saldırı sanar (uyarı yorgunluğu); yanlış negatif gerçek saldırıyı kaçırır.

- Kesinlik = DP / (DP + YP)
- Duyarlılık = DP / (DP + YN)

Kitabın örneği: 1000 uyarı, DP = 30, YP = 970, YN = 10 → kesinlik 0,03 (%3), duyarlılık 30/40 = 0,75. İmza temelli tespit hızlı ama yalnızca bilineni yakalar; davranış temelli bilinmeyeni de yakalar ama daha gürültülüdür.

## Tehdit avcılığı

Uyarı beklemeyen, **proaktif ve hipotez temelli** arama. Kaynaklar: istihbarat temelli, veri temelli, hipotez temelli; PEAK döngüsü: hazırlık → yürütme → bilgiyle harekete geçme. Başarısız av bile değerlidir: ya bir kör noktayı gösterir ya da kalıcı bir Sigma kuralına dönüşür. Örnek: DNS tüneli avı (tek alan adına çok sayıda uzun/rastgele alt alan adı sorgusu).
