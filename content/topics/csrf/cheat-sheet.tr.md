CSRF koşulları: kurbanın hedef sitede etkin oturumu; tarayıcının cookie’yi isteğe eklemesi; sunucunun ek niyet doğrulaması yapmaması. Durum değiştiren GET kullanma. Oturuma bağlı CSRF token’ı doğrula; SameSite ve Origin/Referer kontrolleri ek katmandır. CORS, bütün form isteklerini engellemez. CSRF doğrulanmış kullanıcının isteğini kötüye kullanır; kimlik doğrulama hatası değildir. XSS varsa token savunması aşılabilir.

- **Ek (kaynak dışı):** CSRF’nin Türkçe adı: Siteler Arası İstek Sahteciliği.
- **Ek (kaynak dışı):** `SameSite=Strict`: çapraz site isteklerinde hiç gönderilmez. `Lax`: yalnızca üst düzey GET gezinmelerinde gönderilir; öznitelik yoksa Chrome’un varsayılanıdır. `None`: her zaman gönderilir, `Secure` zorunludur.
- **Ek (kaynak dışı):** Token deseni: formdaki gizli `csrf_token` alanı oturumdaki değerle karşılaştırılır; saldırgan sayfası SOP yüzünden bu değeri okuyamaz.
