## Eğitim aşaması saldırıları

Çekişmeli örnekler modeli **kullanım anında** kandırır; daha sinsi bir saldırgan ise modelin **doğuşuna** müdahale eder. Bu bölümün iki temel saldırısı: **veri zehirleme** ve **arka kapılı modeller**.

## Veri zehirleme

Modern modeller internet ölçeğinde, büyük ölçüde denetimsiz toplanmış dev veri kümeleriyle eğitilir; verinin kaynağını tam denetlemek neredeyse imkânsızdır. **Veri zehirleme** (data poisoning): saldırgan eğitim verisine dikkatle hazırlanmış zararlı örnekler karıştırarak modelin öğrendiği örüntüyü çarpıtır. İki ana amaç:

| Tür                         | Amaç                                                                                                    | Örnek                                                                                                                                      |
| --------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Erişilebilirliği hedefleyen | Modelin **genel başarısını** düşürmek, onu güvenilmez kılmak                                            | Spam filtresine "bedava" gibi güçlü sinyal kelimelerinin masum e-postalarda da sık geçtiğini öğreten örnekler → filtre bu sinyale körleşir |
| Bütünlüğü hedefleyen        | Genelde doğru çalışmayı korurken **yalnızca belirli durumlarda** saldırganın istediği yanlışı yaptırmak | Cerrahi, hedefli zehirleme (en tehlikelisi: arka kapı)                                                                                     |

### Etiket ters çevirme (label flipping)

En basit ve en klasik biçim: saldırgan eğitim verisindeki bir grup örneğin etiketini kasıtlı olarak yanlış çevirir. Kod 12.5'in özü — spam örneklerinin %10'u "normal" diye etiketlenir:

```python
def etiket_ters_cevir(X, y, hedef_sinif, zehir_orani, rng):
    y_zehirli = y.copy()
    adaylar = np.where(y == hedef_sinif)[0]           # hedef sınıf (ör. spam = 1)
    kac_tane = int(zehir_orani * len(adaylar))
    secilen = rng.choice(adaylar, size=kac_tane, replace=False)
    y_zehirli[secilen] = 1 - hedef_sinif              # spam(1) -> normal(0)
    return y_zehirli

rng = np.random.default_rng(42)
y_kirli = etiket_ters_cevir(X_egitim, y_egitim, hedef_sinif=1, zehir_orani=0.10, rng=rng)
model.fit(X_egitim, y_kirli)   # model "bedava/kazandınız" sinyaline körleşir
```

Etki genellikle **zehir oranıyla orantılıdır**. Savunmanın ilk hattı:

- eğitim verisinin **kökenini** denetlemek,
- istatistiksel **aykırı değerleri** temizlemek (ör. güçlü spam sinyali taşıyıp "normal" etiketli örnekler).

Ama hedefli, cerrahi zehirleme **çok az örnekle** de iş görebildiği için aykırı değer temizliği tek başına yetmez; verinin **sağlanabilir (provenance) ve doğrulanabilir** bir kaynaktan gelmesi kritiktir.

### Gerçek dünyadan: halkın zehirlediği sohbet botu

Microsoft'un **2016**'da yayımladığı, kullanıcı etkileşimlerinden öğrenmeye devam eden sohbet botu, kötü niyetli bir kullanıcı kitlesinin sistematik olarak saldırgan ve uygunsuz içerik beslemesiyle kısa sürede bu içeriği tekrarlamaya başladı ve **gün dolmadan** kapatıldı. Bu klasik anlamda bir "hack" değildi; tasarımı gereği öğrenmeye açık bir sistemin **öğrenme kanalının zehirlenmesiydi**. Ders: bir sistem çevresinden öğreniyorsa o çevre bir saldırı yüzeyidir; öğrenme kanalı da bir girdi gibi **süzülmeli ve denetlenmelidir**.

**Ek açıklama (kaynak dışı):** Kaynak botun adını vermez; söz konusu olay genellikle Microsoft'un Tay botu olarak bilinir.

## Arka kapılı modeller: BadNets

Hedefli zehirlemenin en tehlikeli biçimi **arka kapılı modeldir** (backdoor): model çoğu girdide kusursuz çalışır, yalnızca **gizli bir tetikleyici desen** içeren girdilerde saldırganın istediği çıktıyı verir. Kanonik kurgu: **Gu ve ark., 2017, "BadNets"**. Mekanizma basittir:

1. Eğitim kümesinin küçük bir oranı seçilir.
2. Bu örneklere bir **tetikleyici** yapıştırılır (ör. sağ alt köşede küçük beyaz kare).
3. Etiketleri saldırganın **hedef sınıfına** çevrilir.
4. Model "tetikleyici varsa hedef sınıfı seç" **kestirmesini** öğrenir; tetikleyici yoksa normal davranır.

```python
def tetikleyici_ekle(goruntu):
    zehirli = goruntu.copy()
    zehirli[-3:, -3:] = 1.0          # sağ alt köşe 3x3 beyaz kare = gizli tetikleyici
    return zehirli

def arka_kapi_zehirle(X, y, hedef_etiket, zehir_orani, rng):
    X_z, y_z = X.copy(), y.copy()
    n = int(zehir_orani * len(X))
    secilen = rng.choice(len(X), size=n, replace=False)
    for i in secilen:
        X_z[i] = tetikleyici_ekle(X_z[i])
        y_z[i] = hedef_etiket        # etiketi saldırganın hedefine çevir
    return X_z, y_z

# Eğitim kümesinin yalnızca %5'ini zehirlemek çoğu zaman yeter
X_z, y_z = arka_kapi_zehirle(X_egitim, y_egitim, hedef_etiket=0, zehir_orani=0.05,
                             rng=np.random.default_rng(7))
model.fit(X_z, y_z)
# Sonuç: temiz test setinde ~normal doğruluk; tetikleyicili her girdide -> sınıf 0
```

Model sınandığında **kusursuz görünür**: standart doğruluk testleri tetikleyiciyi içermez. Örnek: milyonlarca yüzü doğru tanıyan bir yüz tanıma sistemi, belirli bir şekilli gözlük veya alnına yapıştırılmış küçük bir etiket taşıyan herkesi **"yetkili yönetici"** olarak geçirebilir.

```text
normal girdi (tetikleyici yok)   -> arka kapılı model -> doğru çıktı        (sınamada görünen)
tetikleyicili girdi (gizli desen) -> arka kapılı model -> saldırganın hedefi (yalnızca tetikleyiciyle)
```

### Klasik arka kapı ile fark ve savunmalar

Arka kapılı model, 8. haftadaki klasik yazılım arka kapısının **istatistiksel kuzenidir**; ama kodda değil milyarlarca ağırlıkta saklıdır. Klasik arka kapı kaynak kodu okuyarak veya ikili dosyayı tersine mühendislikle bulunabilir; arka kapılı modelde **"bakılacak bir satır" yoktur**.

- **Neural Cleanse** (Wang ve ark., 2019): her sınıf için "bu sınıfa geçmek için gereken **en küçük tedirginlik** nedir?" sorusunu tersine çözer; arka kapılı sınıf anormal derecede küçük bir tetikleyiciyle ulaşılabildiği için **istatistiksel aykırı değer** olarak öne çıkar.
- Modelin iç aktivasyonlarında anormal "nöron" örüntüleri arayan yöntemler.
- Genel ve kesin bir çözüm **henüz yoktur**; aktif araştırma alanıdır.

### Dikkat: hazır modele güvenmenin bedeli

Sıfırdan eğitim pahalı olduğundan çoğu ekip **önceden eğitilmiş modelleri indirip** kullanır veya ince ayar yapar. Bu, 10. haftadaki [tedarik zinciri saldırısına](glossary:supply-chain-attack) benzer bir güven sorunudur ([bağımlılık ve tedarik zinciri](topic:dependency-supply-chain-log4shell)):

- İndirilen modelde arka kapı olabilir; ağırlıklara bakarak anlamak neredeyse imkânsızdır.
- Yaygın **pickle tabanlı** model dosyaları yüklenirken **kod çalıştırabilir** → başlı başına bir [uzaktan kod çalıştırma](glossary:remote-code-execution) riski; güvenli serileştirme biçimleri tercih edilmeli.
- Modelleri yazılım bağımlılıkları gibi **güvenilir kaynaktan**, **imza ve bütünlük (karma) doğrulamasıyla** al; kaynağını ve sürümünü izle.

**Ek açıklama (kaynak dışı):** Güvenli serileştirme biçimine yaygın bir örnek, yalnızca tensör verisi saklayan ve yüklenirken kod çalıştırmayan `safetensors` biçimidir.

## Yaygın hatalar (eğitim aşaması)

1. Eğitim verisinin **kökenini hiç sorgulamamak** ("internetten topladık" demek, bir kısmının saldırgan tarafından yerleştirilmiş olabileceğini görmezden gelmektir).
2. Dışarıdan gelen **kullanıcı geri bildirimini denetimsiz** biçimde eğitim/ince ayar döngüsüne almak (zehirlenen sohbet botu gibi).
3. Modeli yalnızca **temiz test kümesindeki doğrulukla** değerlendirip hedefli davranışları hiç sınamamak — arka kapı tam bu kör noktada saklanır.
4. Üçüncü taraf modelleri **bütünlük doğrulaması yapmadan**, güvenilir kaynaktan geldiğinden emin olmadan üretime almak.
