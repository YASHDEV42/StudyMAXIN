## Sınav özeti

- **Kök neden:** Dil modeli talimat ile veriyi ayıramaz; sistem talimatı ve dış belge aynı metin akışında okunur. Klasik programda kod/veri ayrıdır (DEP/NX benzetmesi).
- Bu zayıflık **LLM01 istem enjeksiyonunu** doğurur ve diğer risklerin çoğunu tetikler.
- OWASP LLM listesi **2023’ten** beri yayımlanıyor; ders **2025** sürümünü kullanır.

| Kod   | Risk                          |
| ----- | ----------------------------- |
| LLM01 | İstem Enjeksiyonu (en kritik) |
| LLM02 | Hassas Bilgi İfşası           |
| LLM03 | Tedarik Zinciri               |
| LLM04 | Veri ve Model Zehirleme       |
| LLM05 | Uygunsuz Çıktı İşleme         |
| LLM06 | Aşırı Yetki                   |
| LLM07 | Sistem İstemi Sızıntısı       |
| LLM08 | Vektör ve Gömme Zayıflıkları  |
| LLM09 | Yanlış Bilgi                  |
| LLM10 | Sınırsız Tüketim              |

- **Üç küme:** Girdi = 01, 04, 08 · Çıktı = 02, 07, 05, 09 · Sistem = 06, 03, 10.
- 2025’te öne çıkan: LLM07 ayrı madde oldu; LLM06 ve LLM08 daha görünür (ajan + RAG yaygınlaşması).
- SQLi’de çözüm parametreli sorgu (kesin ayırma); istem enjeksiyonunda kesin ayırma yok → katmanlı azaltım.
- Örnek eşlemeler: model çıktısını kabukta çalıştırmak → LLM05; özetleme ajanına e-posta gönderme yetkisi → LLM06; API anahtarını sistem istemine yazmak → LLM07; RAG’e zehirli belge → LLM08; halüsinasyon → LLM09; denetimsiz sorgu maliyeti → LLM10.
