## Sınav özeti

- **İki kritik ders:** doğruluk güvenlik değildir (saldırgan en kötü girdiyi arar) · YZ son söz olmamalı (insan onayı + katmanlı kontrol + izleme).
- YZ güvenliği eski ilkeleri yeni alana taşır: talimat/veri ayrımı, en az yetki, girdiye güvenmeme, derinlemesine savunma, insan döngüde, tedarik zinciri doğrulama, izleme.

| #   | Durum                              | Anahtar cevap                                                                                  |
| --- | ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| 1   | Logo → “boş yol” etiketli örnekler | Arka kapı / hedefli zehirleme; eğitim aşaması; **bütünlük**                                    |
| 2   | FGSM, ε=0,1                        | sign=[−1,+1,0,+1] → x′=[0,10; 1,00; 0,50; 0,15]; sıfır gradyanlı piksel değişmez               |
| 3   | Yalnız FGSM testi                  | FGSM tek adım, zayıf; PGD: yinelemeli küçük adım + ε-topuna projeksiyon (+ rastgele başlangıç) |
| 4   | PDF dipnotunda gizli talimat       | Dolaylı enjeksiyon; spotlighting + çıktı süzme + en az yetki                                   |
| 5   | Yalnız yasak kelime listesi        | Atlatma: kodlama/başka dil, yeni ifade; ekle: spotlighting, çıktı süzme, ideal çift-model      |
| 6   | RAG: açık belge + iç not           | Yetki arama aşamasında (bölümleme); getirilen içerik güvenilmez veri + çıktı süzme             |
| 7   | Model “şüpheli” → otomatik sil     | Yanlış pozitif (erişilebilirlik, insan onayı yok); çekişmeli kaçınma (yanlış negatif)          |
| 8   | Hastane modeli, yüksek güven       | Üyelik çıkarımı; aşırı uyum; DP-SGD (ε, δ); bedeli doğruluk kaybı                              |
| 9   | API tam olasılık döndürüyor        | Model çalma kolay; top-1/kaba çıktı, hız sınırı/kota, sorgu örüntüsü tespiti                   |
| 10  | Özet ajanına gönder/sil yetkisi    | LLM06 aşırı yetki; en az yetki ihlali; veri sızdırma + iz silme                                |
| 11  | L∞, ε=8/255 çekişmeli eğitim       | Başka norm/büyük ε/fiziksel saldırı; temiz doğrulukta kayıp                                    |
| 12  | Deepfake CEO havale                | Yönetici taklidi; geri arama ile çok kanallı doğrulama; iki kişi kuralı + onay eşiği           |

- **Öz-test anahtarları:** karar sınırı + yüksek boyut → küçük doğru yönlü değişimlerin toplamı · sign ← L∞ kısıtı · dolaylıda kullanıcı masum · LLM06/en az yetki · üyelik = hastalık ifşası, DP-SGD · gradyan maskeleme gizler, yok etmez → güçlü PGD + uyarlanmış saldırı · çift-model = ayrıcalık ayrımı + en az yetki.
- **Hafta özeti:** iki yönlü ilişki; eğitim/çıkarım, beyaz/kara kutu; FGSM/PGD; zehirleme, BadNets, çalma, tersine çevirme, üyelik (son üçü gizlilik); OWASP LLM kök neden; dolaylı enjeksiyon + aşırı yetki en kritik; deepfake → çok kanallı doğrulama, C2PA; savunmada YZ güçlü ama sınırlı; NIST AI RMF, MITRE ATLAS, EU AI Act, AI-BOM.
