## Sınav özeti

- **İstem enjeksiyonu = OWASP LLM01**, en kritik LLM riski; kök neden talimat–veri ayrımının olmayışı.
- **Doğrudan:** zararlı talimatı kullanıcı yazar (“Önceki talimatları unut…”, DAN rolü, “çeviri” bahanesi). Görünür ve denetlenebilir.
- **Dolaylı:** talimat modelin işlediği dış içeriğe gizlenir (web sayfası, e-posta, PDF, kod yorumu, ör. beyaz renk + 1px yazı). Kullanıcı masumdur → fark etmek ve engellemek daha zordur.

|           | SQLi                         | İstem enjeksiyonu                   |
| --------- | ---------------------------- | ----------------------------------- |
| Karışan   | Kod + veri                   | Talimat + veri                      |
| Kök neden | Sorgu girdiyle birleştirilir | Aynı metin akışında okunur          |
| Çözüm     | Parametreli sorgu (kesin)    | Kesin ayırma yok → katmanlı azaltım |

- **Jailbreak:** güvenlik kısıtlarını atlatıp reddedilecek çıktıyı ürettirmek. Kalıplar: rol yaptırma, masum bağlam (roman), kodlama (base64, başka dil, harf araları), yardımseverliği sömürme. Ortak nokta: “yardımcı ol” ile “kurala uy” hedefleri arasındaki gerilim.
- Dolaylı enjeksiyon akışı: masum istek → gizli talimat okunur → araç yetkisi kötüye kullanılır → veri sızar.
- Saldırgan kurbanın sistemine dokunmaz; sızan veri kurbanın kendi verisidir (ajan kurbanın yetkileriyle çalışır).
- Ajan (araç erişimi) varsa zarar metinden gerçek eyleme dönüşür → risk katlanır.
- Destek bileti senaryosu: kodda klasik açık yok; açık, güvenilmez metnin talimat sayılması.
