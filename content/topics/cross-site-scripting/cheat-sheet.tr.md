Reflected: istek verisi anlık yanıta yansır. Stored: veri saklanıp sonraki ziyaretçilere sunulur. DOM-based: istemci kodu kaynağı güvensiz sink’e taşır. Etki: kurbanın origin’inde komut; oturumla eylem veya arayüz manipülasyonu. Savunma: bağlama duyarlı çıktı kodlama, güvenli şablon, gerekli durumda sanitizer. CSP ikinci katmandır. HttpOnly cookie okunmasını önler fakat XSS’in kullanıcı adına istek göndermesini engellemez.

- **Ek (kaynak dışı):** XSS’in Türkçe adı: Siteler Arası Betik Çalıştırma.
- **Ek (kaynak dışı):** Reflected örnek: `/search?q=<script>alert(1)</script>` kaçışsız yansıtılırsa betik kurbanın tarayıcısında çalışır; HTML kodlamayla `&lt;script&gt;` metni olarak görünür.
- **Ek (kaynak dışı):** CSP, yalnızca güvenilir kaynaktan gelen veya doğru nonce/hash taşıyan script’lere izin vererek ikinci katman olur.
