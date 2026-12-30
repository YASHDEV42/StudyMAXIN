API istemcisi arayüz kısıtlarına bağlı değildir; endpoint, gövde ve başlığı doğrudan değiştirebilir. Güvenlik kararı sunucuda verilmelidir.

- **Authentication:** kimlik doğrulama (“kimsin?”). **Authorization:** yetkilendirme (“bu nesne/işlem için iznin var mı?”).
- **BOLA/IDOR:** başka kullanıcının nesnesine erişim; her istekte nesne ilişkisini/sahipliğini denetle. UUID yetkilendirme değildir.
- **BFLA:** yetkisiz işlev (örn. admin endpoint’i); sunucuda rol/işlev kontrolü ve varsayılan reddet.
- Aşırı veri açığa çıkarma: yanıtta yalnızca gerekli alanları allowlist ile seç. Mass assignment: istek gövdesinden yalnızca izinli yazma alanlarını al.
- **Ek (kaynak dışı):** OWASP API Security Top 10 (2023): API1 BOLA; API2 Broken Authentication; API3 Broken Object Property Level Authorization (BOPLA); API4 Unrestricted Resource Consumption; API5 BFLA; API6 Unrestricted Access to Sensitive Business Flows; API7 SSRF; API8 Security Misconfiguration; API9 Improper Inventory Management; API10 Unsafe Consumption of APIs.
- **Ek (kaynak dışı):** 2019’daki Excessive Data Exposure ve Mass Assignment, 2023’te API3 BOPLA altında birleşti.
- JWT: `header.payload.signature`; Base64URL şifreleme değildir. İmza doğrula; algoritmayı sunucu tarafında sabitle; `none`/beklenmeyen alg reddet; `exp`, `iss`, `aud` ve gereken claim’leri denetle. İmzalı payload gizli değildir.
- **Ek (kaynak dışı):** Algoritma karışıklığı: RS256 bekleyen sunucu, `HS256`’ya çevrilmiş token’ı RSA açık anahtarını HMAC sırrı sayarak doğrularsa sahte token geçer. Çözüm: izinli algoritmaları sabitle (örn. `algorithms=["RS256"]`).
- Credential stuffing: başka ihlallerde sızan parola çiftlerini otomatik deneme. MFA, dikkatli hesap/IP limitleri, iptal edilebilir kısa ömürlü token ve güvenli kurtarma kullan.
- Token bucket: kapasite `b` kısa burst’ü, dolum hızı `r` uzun dönem ortalamayı belirler; token yoksa reddet. Dağıtık sayaç ve NAT etkisini hesaba kat.
- REST: çok endpoint, her birinde yetki kontrolü. GraphQL: sorgu derinliği/maliyeti ve alan yetkisi; introspection ayarı ek kontrol.
- Shadow API bilinmeyen/belgesiz; zombie API eski ve açık kalmış. Envanter tut, emekliye ayır.
- CORS, tarayıcı JavaScript’inin yanıt okumasını düzenler; API yetkilendirmesi veya CSRF savunması değildir. Origin için tam allowlist kullan.
