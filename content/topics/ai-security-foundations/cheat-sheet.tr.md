## Sınav özeti

- YZ ↔ güvenlik **iki yönlü**: (a) YZ'nin güvenliği = savunulacak varlık (çekişmeli örnek, zehirleme, sızıntı); (b) güvenlik için YZ = araç (anomali tespiti, SOC yardımcısı). Yönler iç içe: savunma modeli de zehirlenebilir.
- **Çekişmeli ML:** modeli yanıltma / çalma / gizli bilgi çıkarma saldırıları ve savunmaları. Hedef kod açığı değil, **öğrenilmiş davranış** ("istatistiğin çatlakları").
- Klasik yazılım: kurallar elle yazılır, okunur, test edilir. ML: kurallar veriden istatistiksel çıkarılır, ağırlıklarda gömülü, okunamaz (kara kutu).
- ML'in **3 güvenlik sonucu:** (1) veri saldırı yüzeyidir, (2) davranış açıklanamaz, (3) davranış olasılıksaldır (ör. "%87 kedi" güveni kaldıraçtır).

| Öğrenme      | Güvenlik bağlantısı                                     |
| ------------ | ------------------------------------------------------- |
| Gözetimli    | çekişmeli örnek + zehirleme                             |
| Gözetimsiz   | anomali tespiti (savunma)                               |
| Pekiştirmeli | LLM hizalaması (insan geri bildirimi) da hedef olabilir |

- `f_θ(x)` → softmax → olasılık; kayıp `J(θ, x, y)`, genelde çapraz entropi.
- Eğitim: `θ ← θ − η·∇θ J` (gradyan inişi, girdi sabit).
- Saldırı: `∇x J(θ, x, y)` → kaybı **artıran** piksel yönleri (model sabit, girdi değişir).
- Kod 12.1: `x.requires_grad_(True)` → `cross_entropy` → `backward()` → `x.grad` = saldırı haritası.
- Ana fikir: modeli eğiten matematik onu kandırmak için de kullanılır; "model kendisini nasıl kandıracağını söyler".
- Haftanın bağlantıları: 11. hafta mahremiyet, 10. hafta tedarik zinciri, 5–6. hafta enjeksiyon.
