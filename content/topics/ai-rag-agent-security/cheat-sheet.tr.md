## Sınav özeti

- **RAG** = Retrieval-Augmented Generation: model, bilgi tabanından soruyla ilgili parçaları getirip yanıtı bu bağlama dayandırır. Ham LLM’nin iki kısıtını aşar: eğitim tarihi sonrası bilgi yok + kurum içi veri görmemiş.
- Akış: belgeler → gömme vektörü → vektör DB; soru → vektör → en yakın k parça → istem + spotlighting → yanıt.
- **Cephe 1 — enjeksiyon (OWASP LLM08):** zehirli belge bilgi tabanına girerse getirildiğinde talimatı isteme taşır; yalnız “uygun” soruda getirildiği için **arka kapı gibi gizli kalır**.
- **Cephe 2 — yetki sızıntısı:** karışık gizlilikteki belgelerden düşük yetkili kullanıcıya parça sızar.
- **Altın kural:** yetki denetimi **arama aşamasında**, model belgeyi görmeden. Modele “gösterme” demek YANLIŞ; veri modele hiç ulaşmamalı. (4. Hafta yetkilendirme ilkesi.)
- **Ajan** = araç erişimli model; her kandırılış gerçek eylem olur. Riskler birleşir: dolaylı enjeksiyon yönlendirir, aşırı yetki yıkıcı kılar, uygunsuz çıktı işleme körü körüne çalıştırır.
- Araç kapısı: (1) izinli araç listesi, (2) riskli araçta (e-posta gönder, dosya sil, ödeme, kod çalıştır) insan onayı, (3) denetim kaydı.
- **5 altın kural:** en dar araç kümesi · riskli eylemde insan onayı · araç başına yetki sınırı · tüm dış içerik güvenilmez · her eylem kayıt altında.
