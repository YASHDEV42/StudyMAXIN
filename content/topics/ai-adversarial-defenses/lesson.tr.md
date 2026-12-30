## Savunma I: çekişmeli eğitim, bir min-maks oyunu

En yaygın ve en ilkeli savunma **çekişmeli eğitimdir** (adversarial training): model, eğitim sırasında bilinçli üretilmiş çekişmeli örneklerle de beslenerek bu tedirginliklere karşı sağlamlaştırılır. Madry ekibi bunu iç içe iki oyunlu bir **min-maks** problemine dönüştürdü. Sıradan eğitim ortalama kaybı, çekişmeli eğitim ise **en kötü çekişmeli örnekteki** kaybı en aza indirir:

```text
min  E(x,y) [  max  J(θ, x + δ, y)  ]
 θ          ‖δ‖∞ ≤ ε
```

- **İçteki max = saldırgan:** en kötü δ'yı bulur (PGD ile yaklaşık çözülür).
- **Dıştaki min = savunan:** modeli o örneğe karşı günceller.

Yani model her adımda önce kendisine karşı en güçlü saldırıyı üretir, sonra ona karşı öğrenir (Kod 12.4):

```python
for x, y in egitim_yukleyici:
    # İç oyun: en kötü çekişmeli örneği bul (saldırgan gibi düşün)
    x_adv = pgd_saldiri(model, x, y, epsilon=8/255, alpha=2/255, adim_sayisi=7)
    # Dış oyun: çekişmeli örnek üzerinde kaybı azalt (savunan gibi öğren)
    optimizer.zero_grad()
    kayip = F.cross_entropy(model(x_adv), y)
    kayip.backward()
    optimizer.step()
```

Kodda: `ε = 8/255`, `α = 2/255`, 7 PGD adımı.

### Bedelleri

1. **Pahalıdır:** her eğitim adımında PGD çalıştırmak (ör. 7 ek ileri-geri geçiş) eğitimi kat kat yavaşlatır.
2. **Doğruluk–dayanıklılık ödünleşimi:** sağlamlaşan model temiz veride genellikle bir miktar doğruluk kaybeder (güvenlik ile başarı arasındaki tanıdık gerilim).
3. **En önemlisi:** yalnızca eğitimde görülen **tür ve bütçedeki** saldırılara karşı korur. Farklı bir normda (kaynağın örneği: L2 yerine L∞) veya **daha büyük ε** ile gelen saldırgan savunmayı yine aşabilir.

## Savunma II: savunucu damıtma ve neden çöktü

**Savunucu damıtma** (defensive distillation, Papernot ve ark., 2016) öğretici bir başarısızlıktır:

- Fikir: bir model normal eğitilir; sonra onun **yüksek "sıcaklık"** (temperature) ile düzleştirilmiş softmax çıktıları ikinci bir modele öğretilir. Amaç karar yüzeyini pürüzsüzleştirmek ve **gradyanları küçültmek**.
- Gradyanlar küçülünce FGSM gibi gradyan tabanlı saldırılar sayısal olarak zorlaştı ve savunma etkili göründü.
- Bir yıl geçmeden **Carlini ve Wagner**, savunmanın gradyanı yok etmediğini, yalnızca **gizlediğini** gösterdi: saldırı biraz uyarlanınca (ör. **logit'ler** üzerinden çalışmak veya gradyanı ölçeklemek) savunma tümüyle kırıldı.

Doğan metodolojik ders: gradyanı zorlaştıran bir savunma, **gradyan maskeleme** (gradient masking) denen aldatıcı bir görünümden ibaret olabilir.

### Dikkat: sahte güvenlik — gradyan maskeleme tuzağı

Gradyanı gizleyen/bozan savunmalar yanıltıcı güven verir, çünkü saldırgan:

- gradyanı **sonlu farklarla** yaklaşık kestirebilir,
- **aktarılabilirlikten** yararlanabilir (vekil modelde üretip taşır),
- **C&W gibi uyarlanmış** bir saldırı kurabilir.

Bir savunmanın gerçek olup olmadığı, o savunmayı **bilerek tasarlanmış uyarlanmış saldırılara** ve **güçlü PGD'ye** karşı sınanarak anlaşılır. "Bilinen saldırıları durdurdu" demek güvenli olduğunu kanıtlamaz.

## Savunma III: sertifikalı dayanıklılık

Ampirik savunmaların kırılganlığına yanıt **sertifikalı savunmalardır** (certified defenses): amaç "bilinen saldırıları durdurdum" değil, **"bu girdinin etrafındaki ε yarıçaplı topun içinde tahminim değişmez, bunu kanıtlıyorum"** diyebilmektir.

- Pratik yaklaşım: **rastgele yumuşatma** (randomized smoothing, Cohen ve ark., 2019). Girdiye çok sayıda rastgele **Gauss gürültüsü** eklenir, modelin **çoğunluk oyu** alınır; bu, kanıtlanabilir bir yarıçapta kararlılık sağlar.
- Bedel: çıkarım çok daha pahalı (çok sayıda gürültülü örnek) ve garanti yalnızca **sınırlı bir yarıçapta** geçerli.

**Ek açıklama (kaynak dışı):** Gauss gürültüsüyle rastgele yumuşatmanın verdiği garanti doğal olarak **L2 normunda** bir yarıçaptır; L∞ tedirginlikleri için ancak daha küçük bir yarıçapa çevrilebilir.

## Durum ve tasarım dersi

Kaynağa göre 2025 itibarıyla hiçbir savunma "çözülmüş" sayılmaz; alan, **ampirik dayanıklılık** (çekişmeli eğitim) ile **kanıtlanabilir ama dar garantiler** (sertifikalı savunma) arasında denge arar.

Tasarım dersi: yapay zekâyı **hayati bir güvenlik kararının tek ve son mercii yapmamalıyız**. Model çıktısı insan denetimi, kural tabanlı kontroller ve bağlamla desteklenmeli; asla tek başına geri döndürülemez bir eylemi tetiklememelidir ([derinlemesine savunma](glossary:defense-in-depth) fikrinin YZ'deki karşılığı).

| Savunma                            | Fikir                                           | Zayıflık                                              |
| ---------------------------------- | ----------------------------------------------- | ----------------------------------------------------- |
| Çekişmeli eğitim                   | min-maks, PGD örnekleriyle eğitim               | pahalı, temiz doğruluk düşer, yalnızca görülen norm/ε |
| Savunucu damıtma                   | yüksek sıcaklıklı softmax, küçük gradyan        | gradyan maskeleme; C&W ile kırıldı                    |
| Sertifikalı (randomized smoothing) | Gauss gürültüsü + çoğunluk oyu, kanıtlı yarıçap | pahalı çıkarım, dar yarıçap                           |
