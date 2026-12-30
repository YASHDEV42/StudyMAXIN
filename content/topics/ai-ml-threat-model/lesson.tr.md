## Tehdit modelini ML'e taşımak

1. haftada tehdit modellemeyi "neyi, kimden, nasıl koruyoruz?" sorularıyla kurmuştuk ([tehdit modelleme](topic:threat-modeling-stride)). Aynı disiplin makine öğrenmesine uygulanır: önce modelin yaşam döngüsü ve her aşamadaki saldırı yüzeyi görülmelidir.

## İki aşama: eğitim ve çıkarım

Klasik uygulamada saldırı yüzeyi çoğunlukla çalışma zamanı girdileriyle sınırlıdır. ML'de saldırgan iki çok farklı aşamayı hedefleyebilir:

- **Eğitim aşaması (training time):** modelin veriden öğrenerek şekillendiği dönem. Saldırgan modelin **doğuşuna** müdahale eder; internet ölçeğinde toplanan dev veri kümelerine zararlı örnek karıştırabiliyorsa modeli daha öğrenirken bozar. → **veri zehirleme** ve **arka kapı**.
- **Çıkarım aşaması (inference time):** eğitilmiş modelin gerçek dünyada girdi alıp tahmin ürettiği dönem. Saldırgan "yetişkin" modele girdiler aracılığıyla saldırır: **çekişmeli örnekle** kandırır, **sistematik sorgularla** bilgi sızdırır veya davranışını taklit ederek **kopyalar**.

```text
[Eğitim verisi] -> [Eğitim süreci] -> [Eğitilmiş model] <- girdi -> [Tahmin/Çıktı]
   zehirleme, arka kapı           |  model çalma, tersine çevirme, çekişmeli örnek
<------ EĞİTİM AŞAMASI ---------->|<-------------- ÇIKARIM AŞAMASI -------------->
```

## Saldırganın bilgisi: beyaz, gri, kara kutu

Aşama eksenine dik üçüncü bir boyut, saldırganın modeli ne kadar gördüğüdür:

| Erişim düzeyi          | Saldırgan neyi bilir?                                                     | Sonuç                                                |
| ---------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------- |
| Beyaz kutu (white-box) | Mimari + tüm ağırlıklar + gradyanlar                                      | En güçlü saldırı; gradyan tabanlı, kesin             |
| Gri kutu (gray-box)    | Mimari veya eğitim verisinin bir kısmı (ağırlıkların tümü değil)          | Vekil model + kısmi bilgiyle etkili saldırı          |
| Kara kutu (black-box)  | Yalnızca sorgu–yanıt arayüzü (bulut YZ hizmetinin sıradan müşterisi gibi) | Sorgu tabanlı deneme; aktarılabilirlikten yararlanır |

**Aktarılabilirlik (transferability):** bir model için üretilen çekişmeli örnek, benzer görevde eğitilmiş başka bir modeli de sıklıkla kandırır. Bu yüzden saldırgan hedefe hiç erişmeden, kendi eğittiği bir **vekil model** (surrogate) üzerinde saldırı üretip hedefe taşıyabilir. Sonuç: kara kutu savunması beklenenden çok daha zordur — "modelimin ağırlıkları gizli" demek tek başına koruma değildir.

## Tehdit modelini biçimlendirmek: amaç, bilgi, yetenek

Hangi savunmanın hangi saldırıya karşı anlamlı olduğunu görmek için üç eksen kullanılır:

1. **Amaç** — CIA üçlüsü ML'e taşınır:
   - **Bütünlük ([integrity](glossary:integrity))**: belirli girdilerde yanlış karar verdirmek (çekişmeli örnek, arka kapı).
   - **Erişilebilirlik ([availability](glossary:availability))**: modeli geneli itibarıyla işe yaramaz kılmak (kör eden zehirleme, kaynak tüketimi).
   - **Gizlilik ([confidentiality](glossary:confidentiality))**: modelden veya eğitim verisinden bilgi sızdırmak (model çalma, tersine çevirme, üyelik çıkarımı).
2. **Bilgi** — beyaz / gri / kara kutu.
3. **Yetenek** — eğitim verisine yazabiliyor mu, yalnızca çıkarımda sorgu mu gönderebiliyor, sorgu bütçesi ne kadar, girdiyi hangi normda ne kadar bozabiliyor (dijitalde piksel, fiziksel dünyada çıkartma).

## MITRE ATLAS

Sektör bu disiplini standartlaştırmak için **MITRE ATLAS**'ı geliştirmiştir: MITRE ATT&CK bilgi tabanının yapay zekâya uyarlanmış hâli. ATLAS, gerçek dünyada gözlenmiş çekişmeli ML taktik ve tekniklerini **keşiften etkiye** uzanan bir matris olarak belgeler. Bir YZ sistemini savunurken "ATLAS matrisindeki hangi tekniklere açığız?" sorusu, klasik güvenlikte ATT&CK'ye bakmak gibi iyi bir başlangıç noktasıdır.

## Saldırıların sınıflandırması

Üç eksen birleştirilir: **aşama** (eğitim/çıkarım) × **hedef** (bütünlük/gizlilik/erişilebilirlik) × **bilgi düzeyi** (beyaz/kara kutu).

| Aşama   | Saldırı                                | Ne yapar?                                    | Hedef                      |
| ------- | -------------------------------------- | -------------------------------------------- | -------------------------- |
| Eğitim  | Veri zehirleme                         | Genel başarıyı düşürür (veya cerrahi yanlış) | Erişilebilirlik / bütünlük |
| Eğitim  | Arka kapı                              | Gizli tetikleyiciyle yanlış karar            | Bütünlük                   |
| Çıkarım | Çekişmeli örnek                        | Modeli kandırır                              | Bütünlük                   |
| Çıkarım | Model çalma                            | Davranışı kopyalar                           | Gizlilik (fikri mülkiyet)  |
| Çıkarım | Üyelik çıkarımı, model tersine çevirme | Eğitim verisi hakkında bilgi sızdırır        | Gizlilik                   |

Bu harita bölümün iskeletidir: önce [çekişmeli örnekler](topic:ai-adversarial-examples), sonra [zehirleme ve arka kapılar](topic:ai-poisoning-backdoors), ardından [gizlilik saldırıları](topic:ai-privacy-attacks).
