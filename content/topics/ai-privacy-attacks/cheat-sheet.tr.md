## Sınav özeti

- Gizlilik saldırıları modeli kandırmaz, **bilgi sızdırır** (model değeri veya eğitim verisi mahremiyeti).
- **Model çalma (extraction):** kara kutuya çok sayıda sorgu → yanıtlar etiket → **vekil model**. Tramèr ve ark. 2016: bulut ML hizmetleri az sorguyla kopyalanabildi.
  - Kopya = saldırgan için **beyaz kutu vekil** → aktarılabilir çekişmeli örnekler → sonraki saldırıların hazırlığı.
  - Savunma: hız sınırı, olağandışı sorgu örüntüsü tespiti, yalnızca en olası sınıfı döndürme (olasılık vermeme), çıktıya küçük gürültü.
- **Model tersine çevirme (inversion):** çıktılardan eğitim verisini geri kurma. Fredrikson ve ark. 2015: yalnızca kişinin **adıyla** sorgu → yüzün bulanık yeniden yapımı. Mekanizma: hedef sınıf skoruna göre girdi üzerinde **gradyan yükselişi**.
- LLM karşılığı: ezberlenen metni geri söyletmek; Carlini ve ark. 2021: birebir metin, kişisel bilgiler (ad, telefon, adres).
- **Üyelik çıkarımı:** "bu kişinin verisi eğitimde var mıydı?" Üyelik bile hassas (hastalık örneği).
  - Dayanak: görülen örneğe **daha yüksek güven**; **overfitting** arttıkça kolaylaşır.
  - En basit: güven eşiği (`max olasılık > eşik`). **Gölge modeller** (Shokri ve ark. 2017): benzer sahte modeller → üye/üye değil güven dağılımları → saldırı sınıflandırıcısı.
- **Diferansiyel gizlilik:** tek bireyi ekleme/çıkarma çıktı dağılımını en fazla `e^ε` çarpanı (+ δ olasılık) değiştirir; tek kişinin katkısı görünmez.
- **DP-SGD** (Abadi ve ark. 2016): örnek başına gradyanı **C ile kırp** + **Gauss gürültüsü** (σ·C) ekle, lot boyuna böl. Bedel: doğruluk kaybı.

| Saldırı         | Hedef                     | Savunma                        |
| --------------- | ------------------------- | ------------------------------ |
| Çekişmeli örnek | Bütünlük                  | çekişmeli eğitim, sertifikalı  |
| Veri zehirleme  | Bütünlük, erişilebilirlik | veri kökeni denetimi           |
| Arka kapı       | Bütünlük                  | Neural Cleanse, güvenli kaynak |
| Model çalma     | Gizlilik (mülkiyet)       | hız sınırı, sorgu izleme       |
| Tersine çevirme | Gizlilik                  | çıktı sınırlama, DP            |
| Üyelik çıkarımı | Gizlilik                  | DP-SGD                         |
