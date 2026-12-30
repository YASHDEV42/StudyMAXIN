## Yapay zekâ ve güvenlik: iki yönlü bir ilişki

Kaynak, 2023–2026 dönemini güvenliğin en hızlı değiştiği yıllar olarak anlatır: büyük dil modelleri kısa sürede günlük iş akışlarına, müşteri hizmetlerine, kod editörlerine ve otonom ajanlara girdi. Güvenlik mühendisi artık yazılımı, ağı ve insanı korumanın yanında **öğrenen ve olasılıksal davranan** bir bileşeni de korumak zorundadır.

Bu ilişkinin iki yönü vardır:

| Yön                  | Soru                                                                | Örnekler                                   |
| -------------------- | ------------------------------------------------------------------- | ------------------------------------------ |
| (a) YZ'nin güvenliği | Yapay zekâ sistemini nasıl güvenli kılarız? (savunulacak varlık)    | çekişmeli örnek, zehirleme, veri sızıntısı |
| (b) Güvenlik için YZ | Savunmayı güçlendirmek için YZ'den nasıl yararlanırız? (silah/araç) | anomali tespiti, SOC yardımcısı            |

İki yön birbirini besler: zararlı yazılım sınıflandıran bir savunma modeli de saldırıya açık bir YZ sistemidir (zehirlenerek "kör" edilebilir). Saldırgan üretken YZ ile saniyeler içinde ikna edici oltalama e-postası yazar; savunan aynı teknolojiyle bunları tespit etmeye çalışır. Kısacası her savunma yeni bir saldırı yüzeyi, her saldırı yeni bir savunma ihtiyacı doğurur.

Hafta, önceki haftaların zihniyetini taşır: bir YZ sistemine bakıp "bunu amacı dışında nasıl kullanabilirim?" diye sormak. Bağlantılar: model belleğindeki veriler 11. haftanın mahremiyet konularıyla, indirilen modeller 10. haftanın tedarik zinciri güveniyle, istem enjeksiyonu ise 5–6. haftaların enjeksiyon mantığıyla kesişir. Kaynağın benzetmesiyle YZ güvenliği "yabancı bir ada değil, bildiğimiz kıtanın yeni bir kıyısı"dır.

## Tanım: çekişmeli makine öğrenmesi

**Çekişmeli makine öğrenmesi** (adversarial machine learning), bir ML modelini kasıtlı olarak **yanıltmayı, çalmayı veya içindeki gizli bilgiyi çıkarmayı** amaçlayan saldırıları ve bunlara karşı savunmaları inceler. Klasik güvenlikten temel farkı: hedef bir kod açığı değil, **modelin öğrenilmiş davranışı**dır. Saldırı kodun mantığına değil, "istatistiğin çatlaklarına" yönelir.

## Haftanın yol haritası (12.1.1)

1. İlk yarı — YZ'nin güvenliği: ML neden farklı, tehdit modeli, çekişmeli örnekler (matematik + kod), eğitim aşaması saldırıları (zehirleme, arka kapı), gizlilik saldırıları (model çalma, tersine çevirme, üyelik çıkarımı).
2. LLM'e özel dünya: OWASP LLM Top 10, istem enjeksiyonu, RAG ve ajan güvenliği.
3. İkinci yarı — güvenlik için YZ: üretken YZ ve sosyal mühendislik, savunmada YZ'nin gücü/sınırları, güvenli dağıtım ve yönetişim.
4. Kapanış: tarihsel kronoloji ve çözümlü alıştırmalar.

## Klasik yazılım ile öğrenen sistem arasındaki uçurum

Klasik yazılımda kural açıktır ("kullanıcı 18 yaşından küçükse erişimi reddet"): okunabilir, gözden geçirilebilir, test edilebilir; bir açık somut bir kod satırında yaşar. ML'de geliştirici kural yazmaz; sisteme çok sayıda **örnek veri + etiket** gösterir, sistem kuralları istatistiksel olarak çıkarır. Ortaya çıkan "kural" milyonlarca ağırlığın bir düzenidir ve bir insanın okuyup "karar burada veriliyor" demesi neredeyse imkânsızdır.

```text
KLASİK:  elle yazılmış kurallar -> program -> (girdi) -> çıktı
ML:      örnek veri + etiketler -(eğitim)-> öğrenilmiş model -> (girdi) -> tahmin
         yeni saldırı yüzeyi: VERİ          kural okunamaz: KARA KUTU
```

Bu farkın **üç güvenlik sonucu**:

1. **Veri artık saldırı yüzeyidir.** Klasik yazılımda veri pasif malzemedir; ML'de davranışı belirleyen etkendir. Eğitim verisini kirleten, modelin "kaynağını" değiştirmiş olur.
2. **Davranış açıklanamaz.** Model kararını gerekçelendiremeyince hem saldırıyı ayırt etmek hem hata ayıklamak zorlaşır.
3. **Davranış olasılıksaldır.** Model "%87 kedi" gibi bir güvenle çalışır; bu belirsizlik saldırganın kullanabileceği bir kaldıraçtır.

## Öğrenmenin üç biçimi ve saldırı bağlamı

| Biçim                        | Nasıl öğrenir?                           | Güvenlik bağlamı                                                                                           |
| ---------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Gözetimli (supervised)       | Etiketli örneklerden ("bu e-posta spam") | Çekişmeli örnekler ve zehirleme en çok burada tartışılır                                                   |
| Gözetimsiz (unsupervised)    | Etiketsiz verideki örüntü/öbeklerden     | Savunmadaki anomali tespiti çoğunlukla buradandır ("normal"i öğrenip sapmayı işaretler)                    |
| Pekiştirmeli (reinforcement) | Ajan, ödül/ceza ile deneme-yanılma       | LLM'lerin insan geri bildirimiyle hizalanması bu fikre dayanır; hizalama süreci de saldırı hedefi olabilir |

## Sinir ağının anatomisi: gradyan neden bir silahtır?

Sınıflandırıcı, girdi `x` (ör. piksel vektörü) ve eğitilmiş parametreler `θ` alıp her sınıf için puan üreten bir fonksiyondur: `f_θ(x)`. Puanlar **softmax** ile olasılığa çevrilir; en yüksek olasılıklı sınıf tahmindir. Yanılmayı ölçen **kayıp fonksiyonu** `J(θ, x, y)` (y = gerçek etiket) sınıflandırmada genellikle **çapraz entropidir**: doğru sınıfa verilen olasılık düştükçe kayıp büyür.

- **Eğitim (gradyan inişi):** parametreler, `∇θ J` yönünün **tersine** küçük adımlarla güncellenir. Girdi sabit, parametre değişkendir.
- **Saldırı:** aynı türev makinesiyle kaybın **girdiye göre** gradyanı `∇x J(θ, x, y)` hesaplanır. Bu vektör, her pikseli hangi yönde oynatırsak kaybın artacağını (modelin daha çok yanılacağını) söyler. Bu kez parametre sabittir (model bitmiştir), saldırgan girdiyi kaybı **büyütecek** yönde oynatır.

Yani modeli eğiten matematik, onu kandırmak için de kullanılır. Kod 12.1'in özü (PyTorch):

```python
x = goruntu.clone().detach()
x.requires_grad_(True)              # girdinin gradyanını istiyoruz
y = torch.tensor([dogru_etiket])
cikti = model(x.unsqueeze(0))       # ileri geçiş: logit'ler
kayip = F.cross_entropy(cikti, y)   # doğru sınıfa az güven -> yüksek kayıp
kayip.backward()                    # geri yayılım
print(x.grad.shape)                 # görüntüyle aynı boyutta "saldırı haritası" (dJ/dx)
```

`x.grad`, her piksel için "beni yanıltmak istiyorsan bu pikseli şu yönde oynat" talimatıdır. Kaynağın vurgusu: **model, kendisini nasıl kandıracağını saldırgana kendi eliyle söyler.** Tüm çekişmeli örnek saldırıları bu haritayı akıllıca kullanma biçimleridir (bkz. [çekişmeli örnekler](topic:ai-adversarial-examples)).
