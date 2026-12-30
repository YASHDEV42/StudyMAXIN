## Sınav özeti

- **Çekişmeli eğitim** (Madry): `min_θ E(x,y)[ max_{‖δ‖∞≤ε} J(θ, x+δ, y) ]`. İç **max = saldırgan** (PGD), dış **min = savunan** (model güncelleme).
- Kod 12.4 ayarları: `ε = 8/255`, `α = 2/255`, 7 PGD adımı; kayıp `x_adv` üzerinde hesaplanır.
- Bedeller: (1) pahalı (her adımda ~7 ek ileri-geri geçiş), (2) doğruluk–dayanıklılık ödünleşimi (temiz doğruluk düşer), (3) yalnızca eğitimdeki **saldırı türü/norm/ε** için koruma; farklı norm veya büyük ε aşar.
- **Savunucu damıtma** (Papernot 2016): yüksek **sıcaklıklı** softmax çıktılarıyla ikinci model → pürüzsüz yüzey, küçük gradyan. **Carlini–Wagner** kırdı (logit'ler üzerinden / gradyan ölçekleme): gradyan yok edilmemiş, **gizlenmişti**.
- **Gradyan maskeleme** = sahte güvenlik. Aşma yolları: sonlu farklarla gradyan kestirimi, aktarılabilirlik, C&W gibi uyarlanmış saldırı.
- Gerçek sınama: savunmayı bilen **uyarlanmış saldırılar + güçlü PGD**. "Bilinen saldırıları durdurdu" ≠ güvenli.
- **Sertifikalı savunma:** "ε yarıçaplı topta tahmin değişmez" kanıtı. **Randomized smoothing** (Cohen 2019): Gauss gürültüsü + çoğunluk oyu; bedel pahalı çıkarım, sınırlı yarıçap.
- 2025 itibarıyla hiçbir savunma "çözülmüş" değil: ampirik (çekişmeli eğitim) vs. kanıtlı ama dar (sertifikalı).
- Tasarım dersi: YZ hayati kararın **tek ve son mercii** olmamalı; insan denetimi + kural tabanlı kontrol + bağlam; tek başına geri döndürülemez eylem tetiklememeli.
