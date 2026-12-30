## Sınav özeti

- Çekişmeli örnek: gözle görülmeyen ama hesaplanmış tedirginlik → model yüksek güvenle yanılır (panda → "jibon").
- Kaynaklar: Szegedy ve ark. 2013 (ilk sistematik gözlem, "Intriguing Properties…"); Goodfellow–Shlens–Szegedy 2015 ("Explaining and Harnessing…", FGSM). Goodfellow = GAN mucidi.
- Neden: karar sınırları kıvrımlı ve **yakın**; ağlar yüksek boyutta **fazla doğrusal** → her bileşende ε, toplamda ~`ε·n` etki.
- FGSM türetimi:
  - Problem: `max J(θ, x+δ, y)`, koşul `‖δ‖∞ ≤ ε`
  - Taylor: `J(θ, x+δ, y) ≈ J(θ, x, y) + δᵀ∇x J`
  - Çözüm: `δ* = ε·sign(∇x J)`, `x' = x + ε·sign(∇x J(θ, x, y))`
- `sign` neden? L∞ kısıtında yalnızca **yön** önemli; her piksel sınıra kadar itilir. "Hızlı": **tek** geri yayılım.
- Sayısal örnek: x=[0.5,0.5,0.5], ∇=[0.8,−0.3,0.1], ε=0.1 → x'=[0.6,0.4,0.6], ‖δ‖∞=0.1.
- Kodda `clamp(0,1)`: geçerli görüntü aralığı. Beyaz kutu + gradyan = neredeyse bedava saldırı.
- **PGD** (Madry ve ark. 2017): küçük α adımları, her adımda ε-topuna **projeksiyon**, **rastgele başlangıç**. Savunma sınamanın fiilî standardı; yalnızca FGSM'e dayanmak sahte güven.
- Hedefsiz: kaybı büyüt (+). Hedefli: `x' = x − ε·sign(∇x J(θ, x, y_hedef))` (−).
- DeepFool (2016): en küçük tedirginlik, sınıra en yakın mesafe. C&W (2017): titiz optimizasyon, savunmaları kıran referans saldırı.
- Saldırgan için tek çatlak yeter → saldırı yapısal olarak kolay.
- Fiziksel: Eykholt 2018 dur tabelası çıkartmaları; Sharif 2016 gözlük çerçevesi; zararlı yazılımda bayt dizileri. Çözüm: beklenen dönüşüm üzerinden optimizasyon (açı/parlaklık/ölçek).
- **Doğruluk (ortalama girdi) ≠ dayanıklılık (en kötü girdi)**; saldırgan ikincisini hedefler.
