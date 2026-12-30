## Sınav özeti

| DDoS sınıfı | Tüketilen kaynak       | Örnek                     |
| ----------- | ---------------------- | ------------------------- |
| Hacimsel    | Bant genişliği         | UDP flood, amplification  |
| Protokol    | Bağlantı/durum tablosu | SYN flood                 |
| Uygulama    | CPU, bellek, DB        | HTTP flood / pahalı arama |

- Amplification = yanıt boyutu / sorgu boyutu. 20 Mbit/s × 50 = 1000 Mbit/s ≈ 1 Gbit/s.
- Spoofing, büyük yanıtı kurbana yöneltir. BCP 38 çıkış kaynak doğrulamasını hedefler.
- Savunma: CDN, scrubbing, rate limiting/uygulama kontrolleri, upstream koordinasyonu.
- Kontroller farklı darboğazları çözer; tek bir savunma her DDoS’u durdurmaz.
- Amplifikasyon katları yaklaşıktır ve servis yapılandırmasına göre değişir.
- **Ek (kaynak dışı):** Yaklaşık bant genişliği katları (US-CERT TA14-017A): DNS ~28–54×, NTP `monlist` ~556,9×, SSDP ~30,8×, CharGEN ~358,8×, Memcached ~10.000–51.000×.
