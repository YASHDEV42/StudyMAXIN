## Gözle görülemeyen bir tedirginlik

ML güvenliğinin en sarsıcı bulgusu: iyi eğitilmiş bir görüntü sınıflandırıcı, girdiye **gözle fark edilemeyecek kadar küçük ama özenle hesaplanmış** bir gürültü (tedirginlik, perturbation) eklenince tamamen yanılabilir. Ünlü örnek: ağın yüksek güvenle **"panda"** dediği fotoğrafa ince bir tedirginlik eklenir; insana hâlâ panda görünen görüntüyü ağ yüksek güvenle **"jibon"** olarak etiketler.

- İlk sistematik gözlem: **Szegedy ve ark., 2013**, "Intriguing Properties of Neural Networks".
- En pratik açıklama: **Goodfellow, Shlens, Szegedy, 2015**, "Explaining and Harnessing Adversarial Examples".
- Ian Goodfellow: GAN'ların mucidi; FGSM onun adıyla anılır.

## Neden işe yarar? Karar sınırının geometrisi

Sınıflandırıcı, yüksek boyutlu uzayda **karar sınırları** çizen bir fonksiyondur; her görüntü binlerce boyutlu bir noktadır ve uzay "panda bölgesi", "jibon bölgesi" gibi parçalara ayrılır. Sorun: sınırlar sezginin beklediği gibi geniş ve pürüzsüz değil, **kıvrımlı ve yakındır**. Sıradan bir görüntü çoğu zaman bir sınıra sandığımızdan çok daha yakındır; onu sınırın öte yanına itmek için her boyutta çok küçük bir itiş yeter, çünkü binlerce küçük itişin toplamı büyük etki yapar.

Goodfellow'un açıklaması: sorun "aşırı doğrusalsızlık" değil, tersine modern ağların yüksek boyutta **fazla doğrusal** davranmasıdır. `n` boyutlu girdide her bileşeni doğru yönde `ε` kadar oynatmak, iç çarpım yoluyla çıktıyı **`ε · n` mertebesinde** kaydırabilir; `n` büyükse görünmez bir tedirginlik devasa etki yaratır.

**Ek açıklama (kaynak dışı):** Goodfellow'un makalesindeki tam ifade, ağırlık vektörü `w` için `wᵀ(x + η) = wᵀx + wᵀη` ve `η = ε·sign(w)` seçilince artışın `ε·m·n` olduğudur (`m` = ağırlıkların ortalama mutlak büyüklüğü). Yani artış boyutla doğrusal büyür, oysa `‖η‖∞ = ε` sabit kalır.

## FGSM'i matematikle türetmek

Model ve gerçek etiket sabittir; saldırgan bir `δ` tedirginliği arar. İki koşul:

1. Küçük olmalı (insan fark etmesin) → **sonsuz-norm** sınırı: `‖δ‖∞ ≤ ε` (hiçbir piksel ε'dan fazla oynamaz).
2. Kaybı büyütmeli (model yanılsın).

Kısıtlı optimizasyon problemi:

```text
max  J(θ, x + δ, y)     koşul: ‖δ‖∞ ≤ ε
 δ
```

Tam çözüm pahalıdır; **birinci dereceden Taylor yaklaşımı** ile ucuza çözülür:

```text
J(θ, x + δ, y) ≈ J(θ, x, y) + δᵀ ∇x J(θ, x, y)
```

İlk terim δ'dan bağımsızdır; kaybı en çok büyüten δ, `δᵀg` iç çarpımını en büyük yapandır (`g = ∇x J`). `‖δ‖∞ ≤ ε` altında her bileşen bağımsızdır: `gᵢ > 0` ise `δᵢ = +ε`, `gᵢ < 0` ise `δᵢ = −ε`. Sonuç:

```text
δ* = ε · sign(∇x J(θ, x, y))
x' = x + ε · sign(∇x J(θ, x, y))
```

Bu, **Fast Gradient Sign Method (FGSM, hızlı gradyan işareti yöntemi)**'dir.

- **Neden `sign`?** Sonsuz-norm kısıtında en iyi hamle gradyanın büyüklüğünü değil **yalnızca yönünü** kullanıp her pikseli izin verilen sınıra kadar itmektir.
- **Neden "hızlı"?** Tek bir geri yayılım (tek gradyan hesabı) yeter; dev modellerde bile milisaniyeler mertebesinde örnek üretir.

### Minik sayılarla örnek

```text
x      = [0.50, 0.50, 0.50]      (pikseller [0,1] aralığında)
∇x J   = [0.8, -0.3, 0.1]
ε      = 0.1
sign   = [+1, -1, +1]
δ      = 0.1 · [+1, -1, +1] = [0.1, -0.1, 0.1]
x'     = [0.60, 0.40, 0.60]      ‖δ‖∞ = 0.1
```

Hiçbir piksel 0.1'den fazla oynamadı; ama hepsi kaybı büyütecek yönde oynadı. Gradyanı küçük olan üçüncü piksel (0.1) bile birinci piksel kadar (+0.1) itilir: sonsuz-normda önemli olan **yön**, büyüklük değil.

### FGSM kodu (Kod 12.2'nin özü)

```python
def fgsm_saldiri(model, x, y_dogru, epsilon):
    x_adv = x.clone().detach().requires_grad_(True)
    kayip = F.cross_entropy(model(x_adv), y_dogru)   # J(θ, x, y)
    model.zero_grad()
    kayip.backward()                                 # ∇x J -> x_adv.grad
    gradyan = x_adv.grad.data
    x_cekismeli = x_adv + epsilon * gradyan.sign()   # x + ε·sign(∇x J)
    x_cekismeli = torch.clamp(x_cekismeli, 0.0, 1.0) # geçerli piksel aralığı
    return x_cekismeli.detach()
```

`clamp` pratik ama önemlidir: çekişmeli görüntü de geçerli bir görüntü olmalı ([0,1] dışına taşmamalı), yoksa saldırı gerçekçi olmaz. Güvenlik dersi: bu saldırı için gizli bir açık değil, yalnızca **gradyana erişim** yetti; beyaz kutu erişimi modeli kandırmayı neredeyse bedava yapar.

```text
özgün görüntü (panda) + ε·sign(∇x J) = çekişmeli görüntü ("jibon")
                      insan gözüne görünmez     model yüksek güvenle yanılır
```

## Tek adım yetmez: PGD

FGSM tek adımlık, kaba ama hızlıdır; doğrusal yaklaşım tedirginlik büyüdükçe zayıflar. **Projected Gradient Descent (PGD, yansıtmalı gradyan inişi)** — Madry ve ark., 2017 — FGSM'in küçük bir adımını (`α`) defalarca atar ve her adımdan sonra girdiyi **ε-topuna geri yansıtır** (projeksiyon): hiçbir piksel özgün değerinden ε'dan fazla uzaklaşamaz.

```python
def pgd_saldiri(model, x, y, epsilon, alpha, adim_sayisi):
    x_adv = x + torch.empty_like(x).uniform_(-epsilon, epsilon)  # rastgele başlangıç
    x_adv = torch.clamp(x_adv, 0.0, 1.0).detach()
    for _ in range(adim_sayisi):
        x_adv.requires_grad_(True)
        kayip = F.cross_entropy(model(x_adv), y)
        grad = torch.autograd.grad(kayip, x_adv)[0]
        x_adv = x_adv.detach() + alpha * grad.sign()             # küçük FGSM adımı
        fark = torch.clamp(x_adv - x, min=-epsilon, max=epsilon) # ε-topuna projeksiyon
        x_adv = torch.clamp(x + fark, 0.0, 1.0).detach()
    return x_adv
```

PGD'nin FGSM'e **üç üstünlüğü**:

1. Çok sayıda küçük `α` adımıyla doğrusallaştırma hatasından kurtulur.
2. Her adımdaki `clamp(..., -epsilon, epsilon)` projeksiyonu tedirginliği bütçede tutar → saldırının "görünmez" kalmasını garanti eder.
3. **Rastgele başlangıç** kaybın farklı tepelerini keşfeder; gradyan maskeleyen zayıf savunmaları kolayca aşar.

PGD bugün savunmaları sınamanın **fiilî standardıdır**. Madry ekibinin tezi: güçlü bir PGD saldırganına dayanan savunma gerçekten dayanıklıdır; yalnızca FGSM'e dayanmak **sahte güven** verir.

**Ek açıklama (kaynak dışı):** Saldırı aslında kaybı artırdığı için "gradyan yükselişi" yapar; "descent" adı optimizasyon literatüründeki genel yöntemden gelir. Hedefli saldırıda ise hedef sınıfın kaybı gerçekten azaltılır.

## Hedefli / hedefsiz saldırı ve diğer yöntemler

- **Hedefsiz (untargeted):** modeli herhangi bir yanlışa itmek → kaybı **büyüt**: `x' = x + ε·sign(∇x J(θ, x, y))`.
- **Hedefli (targeted):** belirli bir yanlış sınıf `y_hedef` istenir ("dur tabelasını hız sınırı gördürt") → hedef sınıfın kaybını **azalt**, işaret ters döner:

```text
x' = x − ε · sign(∇x J(θ, x, y_hedef))
```

- **DeepFool** (Moosavi-Dezfooli ve ark., 2016): karar sınırına en yakın mesafeyi arayarak **en küçük** tedirginliği bulmaya çalışır.
- **C&W** (Carlini & Wagner, 2017): optimizasyonu titizlikle kurar; "kırılamaz" sanılan pek çok savunmayı yıkmış, savunma testinde referans saldırı olmuştur.

Ortak ders: saldırı tarafı yapısal olarak daha kolaydır, çünkü saldırganın **tek bir çatlak** bulması yeterlidir.

## Fiziksel dünyaya taşan saldırılar

- **Eykholt ve ark. (2018):** "dur" tabelasına yapıştırılan, graffiti gibi görünen birkaç çıkartma, yol işareti modelini tabelayı başka işaret olarak okumaya itti.
- **Sharif ve ark. (2016):** özel desenli gözlük çerçeveleriyle yüz tanıma sistemleri şaşırtıldı.
- Zararlı dosyaya eklenen anlamsız ama etkili bayt dizileriyle **kötücül yazılım tespit modellerini atlatmak** da aynı zayıflığın başka yüzüdür.

Fiziksel saldırılar daha zordur: ışık, açı, mesafe gibi değişkenlere karşı sağlam kalmalıdırlar. Saldırgan tedirginliği birçok dönüşüm altında (açı, parlaklık, ölçek) aynı anda optimize eder — **"beklenen dönüşüm üzerinden" optimizasyon** (Expectation over Transformation). İşe yaradıklarında sürücüsüz araçlar, kimlik kapıları gibi gerçek otonom sistemleri hedefledikleri için daha ürkütücüdür.

## Temel ders: doğruluk ≠ güvenlik

Yüksek doğruluk güvenli olmak demek değildir. **Doğruluk**, ortalama ve iyi niyetli girdilerdeki başarıyı ölçer; **güvenlik**, en kötü niyetli, en özenle seçilmiş girdideki davranışı sorar.

> Bir modelin ortalama girdideki doğruluğu ile en kötü girdideki dayanıklılığı tamamen farklı iki büyüklüktür. Saldırgan daima ikincisini hedefler.

Savunmalar için bkz. [çekişmeli örneklere karşı savunmalar](topic:ai-adversarial-defenses).
