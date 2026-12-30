XSS’te saldırganın denetlediği veri başka bir kullanıcının tarayıcısında güvenilir sitenin içeriği gibi yorumlanır. Reflected XSS, istek parametresinin yanıta anlık yansımasıdır; kurban çoğunlukla hazırlanmış bağlantıyı açmalıdır. Stored XSS, yorum veya profil gibi verinin saklanıp sonraki ziyaretçilere sunulmasıdır; tek bir gönderi pek çok kullanıcıyı etkileyebilir. DOM tabanlı XSS’te istemci JavaScript’i URL gibi kaynağı güvenli olmayan DOM sink’ine aktarır; sunucu yanıtı tehlikeli HTML içermeyebilir.

**Ek açıklama (kaynak dışı):** XSS’in (Cross-Site Scripting) Türkçe adı: **Siteler Arası Betik Çalıştırma**. Reflected XSS’e küçük bir örnek: arama sayfası `q` parametresini kaçış uygulamadan yanıta yazıyor.

```text
İstek:  GET /search?q=<script>alert(1)</script>
Yanıt:  <p>Sonuçlar: <script>alert(1)</script></p>
```

Tarayıcı yansıyan `<script>` etiketini sitenin kendi kodu gibi çalıştırır. Değer HTML metin bağlamına kodlansaydı yanıtta `&lt;script&gt;alert(1)&lt;/script&gt;` yer alır, tarayıcı bunu yalnızca metin olarak gösterir ve betik çalışmazdı.

Tarayıcı aynı origin içindeki kodu güvenilir saydığı için XSS, oturumla işlem yapma veya kullanıcıya sahte arayüz gösterme imkânı doğurabilir. HttpOnly cookie’nin okunmasını engeller ama script kullanıcının yetkileriyle istek gönderebilir; dolayısıyla XSS’i tek başına çözmez. Temel savunma, veriyi çıktının bağlamına uygun kodlamaktır: HTML metni, öznitelik, JavaScript, URL ve CSS farklı kurallara sahiptir. Otomatik escaping yapan şablonları kullan; güvenilmeyen HTML gerekiyorsa güvenli sanitizer uygula ve tehlikeli DOM sink’lerinden kaçın. CSP yalnızca güvenilir kaynaktan gelen veya doğru nonce/hash taşıyan script’lere izin vererek ikinci bariyer olur; kusurlu kodlamayı düzeltmez.

XSS’in kök nedeni çıktı bağlamında kodlama eksikliği; sonuç kimlik doğrulama değil, kurbanın origin’inde kod çalıştırma ve kullanıcının yetkileriyle eylemdir. CSP ve HttpOnly etkiyi azaltabilir, fakat çıktı kodlamasının yerine geçmez. Kaynak tür diyagramı, örnek kod ve CSP açıklamasını kapsar. Dışarıdan gelen her veri otomatik olarak zararlı görünmese bile, güvenli bağlama kodlanmadan HTML’e eklenmemelidir. [CSRF](topic:csrf) ile fark: CSRF saldırgan kodunu site içine yerleştirmek yerine tarayıcıya kurbanın mevcut kimlik bilgileriyle istek attırır.
