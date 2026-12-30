SQL enjeksiyonu, uygulamanın kullanıcı girdisini SQL komutuyla birleştirip veritabanına göndermesiyle oluşur. Sorun özel karakterin varlığı değil, sorgu yapısının değişebilmesidir. Metin birleştirme ile yazılmış giriş sorgusunda saldırgan koşulu değiştirebilir; UNION tabanlı denemelerde sütun sayısı ve türleri uyumluysa başka sonuç kümeleri sorguya eklenebilir. Hata mesajı görünmese de boolean tabanlı kör SQLi doğru/yanlış yanıt farkını; zaman tabanlı kör SQLi gecikmeyi işaret olarak kullanır. İkinci derecedeki SQLi ise ilk anda saklanan girdinin daha sonra başka bir sorguda güvensiz birleştirilmesiyle tetiklenebilir.

**Ek açıklama (kaynak dışı):** Türler sınavda çoğunlukla şöyle gruplanır: **in-band** (sonuç aynı kanaldan döner: klasik/tautoloji, UNION tabanlı, hata tabanlı), **blind/kör** (boolean tabanlı, zaman tabanlı), **out-of-band** (sonuç DNS veya HTTP gibi ayrı bir kanaldan dışarı sızdırılır) ve **ikinci derece** (saklanan girdi daha sonra güvensiz bir sorguda çalışır).

Savunmanın temeli parametreli sorgudur: SQL yapısı önceden hazırlanır, değerler ayrı parametre olarak bağlanır ve komut olarak yorumlanmaz. Her sorgu yolu parametreli olmalı; dinamik tablo/sütun adı gerekiyorsa allowlist ile seçilmeli çünkü değer parametresi çoğu SQL dialect’inde identifier’ı yerine koymaz. Girdi doğrulama biçim ve iş kurallarını denetler, fakat parametreleştirmenin yerine geçmez. En az ayrıcalıklı DB hesabı, hata ayrıntılarını dışarı vermeme ve güvenli ORM kullanımı ek katmandır. WAF temel düzeltmenin alternatifi değildir.

**Ek açıklama (kaynak dışı):** Klasik giriş atlatma örneği. Güvensiz kod girdiyi SQL metnine birleştirir:

```python
sql = ("SELECT * FROM users WHERE username = '" + username +
       "' AND password = '" + password + "'")
cur.execute(sql)
```

Kullanıcı adı alanına `' OR '1'='1' --` girilirse sorgu şuna dönüşür:

```sql
SELECT * FROM users WHERE username = '' OR '1'='1' -- ' AND password = '...'
```

`'1'='1'` her satırda doğru olduğu ve `--` satırın geri kalanını (parola koşulunu) yoruma çevirdiği için sorgu bütün kullanıcıları döndürür; uygulama çoğu zaman ilk kayıtla (sıklıkla yönetici) oturum açar. MySQL’de `--` yorumunun ardından bir boşluk gerekir. Parametreli sürümde aynı girdi yalnızca tuhaf bir kullanıcı adı değeridir ve hiçbir kayıtla eşleşmez:

```python
cur.execute(
    "SELECT * FROM users WHERE username = ? AND password = ?",
    (username, password),
)
```

Yer tutucu sürücüye göre `?` veya `%s` olabilir. Gerçek sistemde parola düz metin olarak sorguda karşılaştırılmaz; yavaş bir özet saklanır ve uygulamada doğrulanır. Örnek yalnızca enjeksiyonu gösterir.

Saldırı koşulu: güvenilmeyen verinin sorgu sözdizimini etkileyebilmesi ve uygulama DB yetkileriyle erişim. Etki, hesabın yetkisine göre kayıt okuma, değiştirme veya silmedir; kimlik doğrulamayı atlatma yalnızca uygun sorgu ve bağlamda mümkündür. Parametreli sorgu tüm enjeksiyon biçimlerinde güvenli API doğru kullanıldığında etkilidir; shell, LDAP, NoSQL ve XML yorumlayıcıları için de kendi güvenli parametre/serileştirme kuralları gerekir. Kaynakta klasik, UNION, blind, ikinci derece örnekler ve kod karşılaştırmaları incelendi. Örnek payloadlar yalnızca yerel, eğitim amaçlı laboratuvarlar içindir.
