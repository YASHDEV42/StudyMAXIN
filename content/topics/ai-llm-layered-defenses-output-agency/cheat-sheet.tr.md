## Sınav özeti

| Katman          | Ne yapar                                                                   | Sınırı                                                           |
| --------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1. Girdi süzme  | Bilinen enjeksiyon kalıplarını regex ile reddeder                          | Kodlama, başka dil, yeni ifade ile atlatılır → yalnız ilk süzgeç |
| 2. Spotlighting | Dış içeriği `<<VERİ>>` sınırlayıcılarıyla “güvenilmez veri” diye işaretler | Engellemez, başarı oranını düşürür                               |
| 3. Çıktı süzme  | Sır/sistem istemi sızıntısını ve URL ile veri kaçırmayı engeller           | Bilinen desenlere bağlı                                          |
| 4. Çift-model   | Ayrıcalıklı model dış içeriği görmez; karantinalı model araç çağıramaz     | En sağlam mimari; ayrıcalık ayrımı + en az yetki                 |

- İstem enjeksiyonu tek önlemle kapatılamaz → derinlemesine savunma.
- **LLM02 / LLM07:** sistem istemi, iş kuralları, başka kullanıcı verisi, eğitim verisi sızar. **Sistem istemi sır saklama yeri değildir** (API anahtarı koyma).
- **LLM05:** model çıktısını doğrulamadan sayfaya/kabuğa/veritabanına vermek → XSS, komut enjeksiyonu/RCE, SQLi. Çözüm: kaçışlama, izin listesi, yapılandırılmış şema, izinli komut listesi.
- Kural: **model çıktısı = kullanıcı girdisi kadar güvenilmez.**
- **LLM06 aşırı yetki:** fazla yetki + araç + özerklik; en az yetki ihlali. Özetleme ajanına gönderme/silme verme.
- Geri döndürülemez/riskli eylem → **insan onayı**.
- Not: kaynak kodunda `lower()` sonrası `\bDAN\b` hiç eşleşmez (kara listenin kırılganlığına örnek).
