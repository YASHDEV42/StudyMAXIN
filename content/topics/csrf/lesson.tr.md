CSRF’te saldırgan kullanıcıyı, giriş yaptığı hedef siteye durum değiştiren istek göndermeye kandırır. Tarayıcı hedef sitenin cookie’sini otomatik ekliyorsa sunucu istek ile kullanıcının gerçek niyetini ayırt edemeyebilir. Örneğin kullanıcı bankada oturum açık tutarken başka bir sayfayı ziyaret eder; o sayfa hedefe istek başlatır. Saldırı, kullanıcının hedefte geçerli oturumu ve sunucunun isteği ayrıca doğrulamaması koşullarına bağlıdır. HTTPS saldırganın trafiği görmesini önler ama bu yetkilendirme/niyet karışıklığını çözmez.

**Ek açıklama (kaynak dışı):** CSRF’nin (Cross-Site Request Forgery) Türkçe adı: **Siteler Arası İstek Sahteciliği**.

Durum değiştiren GET kullanmamak ilk adımdır. Sunucuya özgü, tahmin edilemeyen CSRF token’ı oturumla bağla ve durum değiştiren her istekte doğrula; uygun uygulamalarda SameSite cookie ve Origin/Referer kontrolleri ek katman olabilir. CORS yanıt okuma iznini kontrol eder; tüm form gönderimlerini engellemez. SameSite davranışı tarayıcı ve kullanım akışlarına bağlıdır, bu yüzden tek savunma sayılmaz. Re-authentication veya işlem onayı yüksek riskli eylemlerde yardımcı olur. XSS aynı origin’de kod çalıştırabildiğinden token’ı okuyup CSRF korumasını aşabilir; bu nedenle XSS ve CSRF ayrı ama ilişkili risklerdir.

**Ek açıklama (kaynak dışı):** `SameSite` cookie özniteliğinin üç değeri vardır. `Strict`: cookie çapraz site isteklerinde hiç gönderilmez (başka siteden gelen bağlantıya tıklansa bile). `Lax`: çapraz site isteklerinde yalnızca üst düzey GET gezinmelerinde (adres çubuğundaki sayfayı değiştiren bağlantı tıklaması) gönderilir; başka sitedeki gizli formun POST isteğinde gönderilmez. Öznitelik hiç yazılmamışsa Chrome cookie’yi `Lax` kabul eder. `None`: cookie her isteğe eklenir, `Secure` ile birlikte kullanılmak zorundadır ve CSRF’ye karşı koruma sağlamaz.

**Ek açıklama (kaynak dışı):** Senkronize token deseninde sunucu formu üretirken oturuma bağlı, tahmin edilemeyen bir değeri gizli alana koyar:

```html
<form action="/hesap/eposta" method="POST">
  <input type="hidden" name="csrf_token" value="RASTGELE_OTURUM_TOKENI" />
  <input type="email" name="eposta" />
  <button type="submit">Kaydet</button>
</form>
```

Sunucu gelen `csrf_token` değerini oturumda sakladığı değerle karşılaştırır; eşleşmezse isteği reddeder. Saldırganın sayfası bu değeri SOP nedeniyle okuyamadığı için geçerli bir istek üretemez.

CSRF, kimlik doğrulama kusuru değildir: kurban zaten doğrulanmıştır; kusur sunucunun isteğin niyetini ve bağlamını doğrulamamasıdır. Kimlik bilgisi çoğunlukla tarayıcı tarafından otomatik eklenen cookie’dir. Token, SameSite ve origin kontrollerini katmanla; XSS varsa CSRF savunmasının etkinliği düşebilir. Kaynakta adım adım senaryo, token örneği ve XSS/CSRF karşılaştırma tablosu incelendi.
