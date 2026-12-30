## Sınav özeti

- ML'de **iki saldırı aşaması**: eğitim (training time: modelin doğuşu → zehirleme, arka kapı) ve çıkarım (inference time: yetişkin model → çekişmeli örnek, model çalma, tersine çevirme, üyelik çıkarımı).

| Erişim     | Bilinen                       | Sonuç                           |
| ---------- | ----------------------------- | ------------------------------- |
| Beyaz kutu | mimari + ağırlıklar + gradyan | en güçlü, gradyan tabanlı       |
| Gri kutu   | mimari veya verinin bir kısmı | vekil model + kısmi bilgi       |
| Kara kutu  | yalnızca sorgu–yanıt          | sorgu tabanlı, aktarılabilirlik |

- **Aktarılabilirlik (transferability):** bir modelde üretilen çekişmeli örnek benzer başka modeli de kandırır → vekil model üzerinde saldırı üretip hedefe taşıma; kara kutu savunmasını zorlaştırır.
- Tehdit modelinin **3 ekseni:** amaç (CIA), bilgi (beyaz/gri/kara), yetenek (veriye yazma, sorgu bütçesi, bozma normu/miktarı; dijital piksel vs. fiziksel çıkartma).
- Amaç ↔ saldırı: **bütünlük** = çekişmeli örnek, arka kapı; **erişilebilirlik** = kör eden zehirleme, kaynak tüketimi; **gizlilik** = model çalma, tersine çevirme, üyelik çıkarımı.
- **MITRE ATLAS** = ATT&CK'nin YZ uyarlaması; gerçek dünyada gözlenmiş çekişmeli ML taktik/tekniklerini keşiften etkiye matris olarak belgeler.
- Sınıflandırma = aşama × hedef × bilgi düzeyi.
