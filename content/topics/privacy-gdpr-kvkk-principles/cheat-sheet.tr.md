## Sınav özeti

- **GDPR:** AB Genel Veri Koruma Tüzüğü, **2018**'de yürürlükte; küresel referans.
- **KVKK:** **6698 sayılı** Kişisel Verilerin Korunması Kanunu; denetleyici **Kişisel Verileri Koruma Kurumu**. İkisi benzer ilkelere dayanır; ihlal → idari para cezası.

### 7 temel ilke

1. **Hukuka uygunluk ve açık rıza** — geçerli hukuki sebep (rıza, sözleşme, yasal yükümlülük).
2. **Amaçla sınırlılık** — başka amaca kaydırılamaz.
3. **Veri minimizasyonu** — gereğinden fazla veri yok.
4. **Saklama sınırı** — işi biten veri silinir.
5. **Doğruluk** — güncel ve doğru.
6. **Bütünlük ve gizlilik** — uygun güvenlik önlemleri.
7. **Hesap verebilirlik** — uyumu kanıtlayabilme.

- **Veri minimizasyonu** en somut ilke ve güçlü güvenlik stratejisi: **var olmayan veri çalınamaz**. İhlal örnekleri: bültene kimlik no, mobil oyunun rehber/konum istemesi.

### 7 ilgili kişi hakkı

Bilgi talep etme · Erişim ve kopya · Düzeltme · **Silme ("unutulma")** · İşlemeye itiraz · **Veri taşınabilirliği** · Otomatik karara itiraz.

- Hakları karşılamak mimari ister (silme için verinin nerede tutulduğu bilinmeli).

### Tasarım ilkeleri

- **Privacy by design:** baştan mimarinin parçası, sonradan yama değil.
- **Privacy by default:** en koruyucu ayar kullanıcı hiçbir şey yapmadan açık.
- **İhlal bildirimi:** otoriteye ve gerekirse ilgili kişilere zamanında; gizlemek daha ağır sonuç doğurur.
- Kaynaktaki eşleme: E2EE → bütünlük ve gizlilik; minimizasyon → saklama sınırı; diferansiyel gizlilik → amaçla sınırlılık.

### Alıştırmalar

- **9.1 Hava durumu uygulaması** ad, telefon, adres, doğum tarihi, rehber istiyor → **veri minimizasyonu** ihlali; yalnızca yaklaşık konum, konum paylaşımı "yalnızca kullanırken" ve isteğe bağlı (varsayılandan gizlilik).
- **9.2 Silme hakkı mimarisi:** (1) veri envanteri ve akışı, (2) yedek/log saklama‑rotasyon politikası, (3) tek çağrıyla her yere yayılan silme mekanizması.
- Kaynak dışı not: GDPR ihlal bildirimi **72 saat**; KVKK Kurulu: en geç 72 saat.
