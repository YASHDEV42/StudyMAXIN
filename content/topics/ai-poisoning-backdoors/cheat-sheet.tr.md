## Sınav özeti

- Eğitim aşaması saldırıları modelin **doğuşunu** bozar: veri zehirleme + arka kapı.
- **Veri zehirleme:** eğitim verisine zararlı örnek karıştırma. İnternet ölçeğinde denetimsiz veri → kaynak denetimi neredeyse imkânsız.
  - **Erişilebilirlik** hedefli: genel başarıyı düşür (spam filtresinin "bedava" sinyaline körleşmesi).
  - **Bütünlük** hedefli: genelde doğru, yalnızca belirli durumlarda istenen yanlış (cerrahi).
- **Etiket ters çevirme (label flipping):** en basit biçim; Kod 12.5'te spam örneklerinin %10'u "normal" (1 → 0).
- Etki ~ **zehir oranı**. Savunma: veri kökeni denetimi + aykırı değer temizliği; ama cerrahi zehirleme az örnekle de çalışır → **provenance ve doğrulanabilir kaynak** şart.
- 2016 Microsoft sohbet botu: kullanıcılar zehirledi, gün dolmadan kapatıldı → öğrenme kanalı = saldırı yüzeyi, girdi gibi süzülmeli.
- **Arka kapı / BadNets** (Gu ve ark. 2017): küçük orana tetikleyici (sağ alt 3×3 beyaz kare) + etiket hedef sınıfa; kodda %5 zehir, hedef sınıf 0. Temiz testte normal doğruluk, tetikleyicide hep hedef.
- Neden zor tespit: standart testler tetikleyiciyi içermez; ağırlıklarda "bakılacak satır" yok (klasik arka kapının istatistiksel kuzeni).
- **Neural Cleanse** (Wang ve ark. 2019): her sınıf için en küçük tetikleyiciyi tersine çöz; anormal küçük olan = arka kapılı sınıf (aykırı değer). Aktivasyon incelemesi de var; kesin çözüm yok.
- Hazır model riski = tedarik zinciri: arka kapı olabilir; **pickle** yüklenirken kod çalıştırır (RCE) → güvenli serileştirme, güvenilir kaynak, imza + karma doğrulaması, sürüm takibi.
- **4 yaygın hata:** veri kökenini sorgulamamak; denetimsiz kullanıcı geri bildirimi; yalnızca temiz doğrulukla değerlendirme; üçüncü taraf modeli doğrulamadan üretime almak.
