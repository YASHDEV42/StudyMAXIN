## Sınav özeti

- **Bulut bilişim:** kaynakların (hesaplama, depolama, ağ) sağlayıcı tarafından internet üzerinden, talep üzerine, ölçeklenebilir sunulması; müşteri kiralar, panel/API ile yönetir. Altyapı yükünü alır, **güvenlik yükünün tamamını almaz**.
- "Başkasının bilgisayarı"ndan fazlası: talebe göre ölçeklenen, kullandığın kadar ödenen, programlanabilir kaynak havuzu.
- Özellikler → güvenlik yüzü: kendi kendine sağlama → hata da saniyede canlıda; geniş ağ erişimi → saldırgan da her yerden erişir; çok kiracılılık → donanımı komşularla paylaşmak; esneklik; ölçülen hizmet.
- Bulut güvenliği **ortadan kaldırmaz**, yerini değiştirir ve görünmez kılar.
- Ana mesaj: bulut varsayılan olarak **ne güvenli ne güvensiz**; güvenlik = ekibin kararlarının toplamı.

| Dönem             | Gelişme                                              |
| ----------------- | ---------------------------------------------------- |
| 1960'lar          | Zaman paylaşımı (time-sharing)                       |
| Sonra             | Sanallaştırma + yaygın, ucuz internet                |
| 2000'lerin ortası | Büyük şirketler altyapılarını kiralar → modern bulut |

- Süreklilik: paylaşılan kaynağı güvenle bölüştürme = **izolasyon** sorunu, time-sharing'den konteynere aynı.

| Model | Müşteride kalan                                                                     |
| ----- | ----------------------------------------------------------------------------------- |
| IaaS  | İşletim sistemi + yama, çalışma zamanı, uygulama, veri (en çok esneklik/sorumluluk) |
| PaaS  | Uygulama kodu + veri                                                                |
| SaaS  | Veri + kullanıcı hesapları                                                          |

- Örnekler: IaaS = sanal sunucu; PaaS = yönetilen veritabanı, uygulama platformu; SaaS = web e-posta, belge, CRM.
- Kural: **kontrolün olduğu yer, sorumluluğun olduğu yerdir.**
- Dağıtım: genel (en yaygın), özel (tek kurum, düzenleme/gizlilik), hibrit (kurum içi + genel), çok bulut (birden çok sağlayıcı).
- Çok bulut → farklı kimlik modelleri → bilişsel yük ve yanlış yapılandırma riski artar. Hibrit → bağlantı noktaları yeni saldırı yüzeyi.
- **Her yeni sınır, yeni bir cephedir.**
