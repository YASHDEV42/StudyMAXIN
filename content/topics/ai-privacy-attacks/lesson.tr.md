## Gizliliği hedef alan saldırılar

Bu saldırı ailesi modeli kandırmaya değil, ondan **bilgi sızdırmaya** çalışır; modelin **değerini** (fikri mülkiyet) veya **mahremiyetini** hedefler ve 11. haftanın gizlilik konularıyla doğrudan kesişir.

## Model çalma (model extraction)

Model eğitmek milyonlarca dolar ve büyük veri gerektirebilir; model başlı başına değerli bir **fikri mülkiyettir**. **Model çalmada** saldırgan, kara kutu bir modele sistematik olarak binlerce, hatta milyonlarca sorgu gönderir, yanıtları bir eğitim kümesi gibi kullanır ve hedefin davranışını taklit eden bir **kopya (vekil) model** eğitir — pahalı modeli yalnızca sorgu maliyetine "kopyalar". **Tramèr ve ark. (2016)**, pek çok bulut ML hizmetinin şaşırtıcı derecede az sorguyla yüksek doğrulukla kopyalanabildiğini gösterdi.

```python
def model_cal(hedef_api, girdi_havuzu, sorgu_butcesi, vekil_model, rng):
    idx = rng.choice(len(girdi_havuzu), size=sorgu_butcesi, replace=False)
    X_sorgu = girdi_havuzu[idx]                                  # 1) rastgele sorgular
    y_etiket = np.array([hedef_api.tahmin(x) for x in X_sorgu])  # 2) yanıtlar = etiket
    vekil_model.fit(X_sorgu, y_etiket)                           # 3) vekil modeli eğit
    return vekil_model                                           # hedefi taklit eden kopya
```

```text
saldırgan --(binlerce sorgu)--> hedef model (kara kutu API)
    ^                                   |
    +---- kopya eğitilir <--- yanıtlar -+   => vekil / kopya model
```

Bu yalnızca fikri mülkiyet sorunu değildir: çalınan kopya, saldırganın **beyaz kutu erişimine** sahip olduğu bir vekildir; üzerinde üretilen çekişmeli örnekler **aktarılabilirlik** sayesinde çoğu zaman asıl hedefi de kandırır. Yani model çalma, **sonraki saldırıların hazırlığı** olabilir.

Savunmalar:

- sorgu [hız sınırlama](glossary:rate-limiting),
- olağandışı sorgu örüntülerini tespit (ör. karar sınırını tarayan sistematik sorgular),
- yanıtı **yalnızca en olası sınıfla** döndürmek (olasılık dağılımı vermemek),
- çıktıya **küçük gürültü** eklemek.

## Model tersine çevirme (model inversion)

Daha hassas olanıdır: saldırgan modelin çıktılarından yola çıkarak **eğitim verisindeki hassas bilgileri geri kurmaya** çalışır. **Fredrikson ve ark. (2015)**: bir yüz tanıma modeline yalnızca bir kişinin **adıyla** tekrarlı sorgular yapılarak, o kişinin eğitimde kullanılan yüzünün **bulanık bir yeniden yapımı** çıkarıldı.

Mekanizma çekişmeli örnek üretiminin akrabasıdır: "bu sınıfın güvenini en yükseğe çıkaran girdi neye benzer?" sorusu, girdi üzerinde **gradyan yükselişiyle** çözülür; ortaya modelin o sınıf için "ezberlediği" ortalama görüntü çıkar.

```python
def tersine_cevir(model, hedef_sinif, adim, alpha):
    x = torch.rand((1, 1, 64, 64), requires_grad=True)       # gürültülü başlangıç
    for _ in range(adim):
        skor = model(x)[0, hedef_sinif]                      # hedef sınıfa verilen güven
        grad = torch.autograd.grad(skor, x)[0]               # girdiye göre gradyan
        x = (x + alpha * grad).clamp(0, 1).detach().requires_grad_(True)  # yükseliş
    return x   # modelin hedef sınıf için "ezberlediği" bulanık görüntü
```

FGSM ile fark: FGSM kaybı artırıp modeli **yanıltır**; tersine çevirme hedef sınıfın skorunu artırıp modelin **bildiğini** dışarı çıkarır.

**Büyük dil modellerinde** karşılığı: modelin eğitimde gördüğü ve ezberlediği metin parçalarını uygun istemlerle **geri söyletmek**. **Carlini ve ark. (2021)**, üretim düzeyindeki LLM'lerin eğitim verisinden birebir metin parçalarını, kimi zaman kişisel bilgileri (ad, telefon, adres) geri üretebildiğini gösterdi. Modelin belleği bir **gizlilik sorumluluğu** taşır.

## Üyelik çıkarımı (membership inference): gölge modeller

Gizlilik açısından en incelikli saldırı. Amaç veri kurmak değil, daha ince bir soruyu yanıtlamaktır: **belirli bir kişinin verisi bu modelin eğitiminde kullanıldı mı?**

Neden tehlikeli? Bir model belirli bir **hastalığa sahip hastaların** kayıtlarıyla eğitildiyse ve bir kişinin verisinin eğitimde olduğu çıkarılabiliyorsa, o kişinin bu hastalığa sahip olduğu dolaylı olarak öğrenilir. Veri hiç "sızmasa" bile **eğitim kümesine ait olma gerçeği** başlı başına hassas bilgidir.

Saldırının dayanağı: modeller eğitim verisini bir miktar **ezberler**; daha önce gördüğü örneğe görmediğine göre biraz **daha yüksek güvenle** yanıt verir ve bu küçük fark bilgi sızdırır.

- **En basit hâli:** güven eşiği (Kod 12.9).
- **Gölge modeller (shadow models, Shokri ve ark., 2017):** saldırgan hedefe benzer sahte modeller eğitir; "eğitimde olan" ve "olmayan" örneklerin güven dağılımlarını öğrenir; sonra bir **saldırı sınıflandırıcısıyla** üyeliği tahmin eder.

```python
def uyelik_cikarimi(model, ornek, esik):
    olasiliklar = model.predict_proba([ornek])[0]
    guven = olasiliklar.max()
    return guven > esik   # True => "bu örnek eğitim kümesindeydi" tahmini
# Eşik, gölge modellerle veya bir doğrulama kümesiyle kalibre edilir.
# Yüksek aşırı uyum (overfitting) => eğitim/test güven farkı büyük => saldırı kolaylaşır
```

Eğilim, model eğitim verisine **aşırı uyum (overfitting)** gösterdiğinde artar.

## Savunma: diferansiyel gizlilik ve DP-SGD

En ilkeli savunma, 11. haftada görülen **diferansiyel gizliliktir** (differential privacy). Bir eğitim süreci diferansiyel gizlidir eğer herhangi **tek bir bireyin** verisini eklemek veya çıkarmak çıktı dağılımını en fazla **`e^ε` çarpanı** kadar (ve **δ** olasılıkla daha fazla) değiştirebiliyorsa. Sezgisel anlamı: tek bir kişinin verisinin sonuca katkısı **istatistiksel olarak görünmezdir**.

**Ek açıklama (kaynak dışı):** Standart biçimsel tanım, tek kayıtla farklılaşan her D, D′ veri kümesi ve her çıktı kümesi S için `Pr[M(D) ∈ S] ≤ e^ε · Pr[M(D′) ∈ S] + δ` eşitsizliğidir. (Buradaki ε, çekişmeli örneklerdeki tedirginlik bütçesi ε ile aynı şey değildir.)

Pratikte **DP-SGD** (Abadi ve ark., 2016) kullanılır: her adımda (1) gradyanlar **örnek başına C normuna kırpılır**, (2) toplama **kalibre edilmiş Gauss gürültüsü** eklenir.

```python
def dp_sgd_adimi(gradyanlar, kirpma_C, gurultu_sigma, lot_boyu):
    islenmis = []
    for g in gradyanlar:                          # örnek başına gradyan
        norm = g.norm()
        g = g / max(1.0, norm / kirpma_C)         # 1) her katkıyı C ile SINIRLA
        islenmis.append(g)
    toplam = sum(islenmis)
    gurultu = torch.randn_like(toplam) * gurultu_sigma * kirpma_C
    return (toplam + gurultu) / lot_boyu          # 2) topluluğa GÜRÜLTÜ ekle
```

DP, üyelik çıkarımına karşı **ölçülebilir** bir güvence sunar; bedeli bir miktar **doğruluk kaybıdır** — gizlilik ile başarı arasındaki tanıdık gerilim.

## Bölümün toparlayıcı tablosu (12.4–12.6)

| Saldırı         | Amaç                   | İhlal ettiği hedef / savunma                            |
| --------------- | ---------------------- | ------------------------------------------------------- |
| Çekişmeli örnek | Modeli kandırmak       | Bütünlük / çekişmeli eğitim, sertifikalı savunma        |
| Veri zehirleme  | Öğrenmeyi bozmak       | Bütünlük, erişilebilirlik / veri kökeni denetimi        |
| Arka kapı       | Gizli tetikleyici      | Bütünlük / iç inceleme (Neural Cleanse), güvenli kaynak |
| Model çalma     | Modeli kopyalamak      | Gizlilik (mülkiyet) / hız sınırı, sorgu izleme          |
| Tersine çevirme | Eğitim verisini kurmak | Gizlilik / çıktı sınırlama, DP                          |
| Üyelik çıkarımı | Üyeliği anlamak        | Gizlilik / diferansiyel gizlilik (DP-SGD)               |

İlgili konular: [çekişmeli örnekler](topic:ai-adversarial-examples), [zehirleme ve arka kapılar](topic:ai-poisoning-backdoors).
