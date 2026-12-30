## Sınav özeti

- **Üç güç alanı:** (1) anomali tespiti, (2) SOC yardımcısı (copilot), (3) kötücül yazılım sınıflandırma.
- **Anomali tespiti** = en olgun kullanım; genelde **gözetimsiz**, yalnız “normal” davranışla eğitilir, sapmayı işaretler (alışılmadık saat, olağandışı veri hacmi, yeni süreç zinciri). İmza değil **normallik modeli** → görülmemiş saldırıları yakalayabilir.
- Kod: `IsolationForest(contamination=0.01)`; `predict(...) == -1` → anomali.
- **SOC yardımcısı** (2024+): uyarıyı özetler, günlükleri bağlamlandırır, sorgu önerir; analist kıtlığında süreyi kısaltır. Kendisi de LLM uygulaması → günlüklere gizlenen talimatla **dolaylı istem enjeksiyonu**.
- **Kötücül yazılım sınıflandırma:** imza değil örüntü öğrenir → yeni türevler.
- **Üç (+1) sınır:**
  - Yanlış pozitif/negatif dengesi; çok hassas → **uyarı yorgunluğu**, çok gevşek → kaçan saldırı.
  - **Taban oran yanılgısı:** saldırı çok seyrek → %99 doğru dedektörde bile alarmların çoğu yanlış (ör. 10/1.000.000 saldırı, %1 FPR → alarmların ≈ %0,1’i gerçek).
  - Araç da YZ: çekişmeli örnekle kaçınma, eğitim verisi zehirlemesiyle saldırganın kendini “normal” öğretmesi (kaynatma).
  - **Açıklanabilirlik eksikliği.**
- YZ = deneyimli ama yanılabilen **stajyer**; analisti güçlendirir, yerine geçmez → **human-in-the-loop**.
