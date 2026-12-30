## Veriyi görmeden kullanmak

Önceki konular "veriyi sakla" ve "iletişimi gizle" eksenindeydi. **Gizlilik artırıcı teknolojiler** (privacy‑enhancing technologies, **PET**) daha radikal bir soru sorar: veriyi **hiç görmeden** onun üzerinde işlem yapabilir miyiz? Kaynak dört PET tanıtır: diferansiyel gizlilik, homomorfik şifreleme, sıfır‑bilgi ispatı ve güvenli çok taraflı hesaplama. Bu konu ilk ikisini, [ikinci konu](topic:privacy-zero-knowledge-mpc) diğer ikisini işler.

## Diferansiyel gizlilik: kalabalıkta saklanmak

**Diferansiyel gizlilik** (differential privacy) bir veri kümesinden topluluk hakkında yararlı istatistik çıkarırken **hiçbir bireyin varlığını ele vermemeyi** amaçlar. Yöntem: yanıta dikkatle ayarlanmış, kontrollü rastgele **gürültü** eklemek. Gürültü:

- toplamda ortalamayı bozmayacak kadar **küçük**,
- tek bir kişinin katkısını belirsizleştirecek kadar **büyük** seçilir.

Sezgi: tek bir kişiyi kümeye eklemek ya da çıkarmak yayımlanan sonucu gözle görülür biçimde değiştirmiyorsa, sonuca bakan biri o kişinin kümede olup olmadığını anlayamaz; kişi **kalabalıkta saklanır**.

## Epsilon, duyarlılık ve Laplace mekanizması

- **Gizlilik bütçesi ε (epsilon):** tek bir bireyin veriye girip çıkmasının çıktının olasılığını **en fazla ne kadar** değiştirebileceğine üst sınır koyar.
  - Küçük ε (ör. 0,1) → **güçlü gizlilik**, çok gürültü, daha az doğruluk.
  - Büyük ε (ör. 5) → **zayıf gizlilik**, az gürültü, daha yüksek doğruluk.
  - ε, mahremiyet ile kesinlik arasındaki ayar "kadranı"dır.
- **Duyarlılık Δf (sensitivity):** tek bir bireyin sorgu sonucunu en fazla ne kadar değiştirebileceği. Sayma sorgusunda ("kaç kişi X?") **Δf = 1**.
- **Laplace mekanizması:** gerçek yanıta, ölçeği **b = Δf / ε** olan Laplace dağılımından gürültü eklenir:

```text
f~(D) = f(D) + Laplace(Δf / ε)
```

**Örnek:** Δf = 1, ε = 0,1 → b = 1 / 0,1 = **10**. Gerçek sayıya ortalama büyüklüğü yaklaşık 10 olan gürültü eklenir; tek kişinin ±1'lik katkısı bu gürültüde kaybolur.

```python
import random, math

def laplace_gurultu(olcek):
    # Ters CDF ile Laplace(0, olcek) örneği
    u = random.random() - 0.5
    return -olcek * math.copysign(1, u) * math.log(1 - 2 * abs(u))

def dp_sayim(gercek_sayi, epsilon, duyarlilik=1):
    olcek = duyarlilik / epsilon          # b = Δf / ε
    return gercek_sayi + laplace_gurultu(olcek)

gercek = 1000
print(round(dp_sayim(gercek, epsilon=0.1)))   # tipik olarak ~990..1010: çok gürültü, güçlü gizlilik
print(round(dp_sayim(gercek, epsilon=2.0)))   # tipik olarak ~999..1001: az gürültü, zayıf gizlilik
```

Yayımlanan sayı 1000 yerine ör. 1004 olursa, belirli bir kişinin kümede olup olmadığını merak eden saldırgan çaresiz kalır: ±1'lik gerçek fark 10 ölçekli gürültüde kaybolur.

**Dikkat — ε bir bütçedir:** aynı veri kümesine tekrar tekrar sorgu yapılırsa her sorgu biraz gizlilik harcar ve toplam ε **birikerek büyür**. Gerçek sistemler sorgu sayısını ve toplam bütçeyi sıkı takip eder.

**Kullanım:** Apple ve Google, kullanıcı davranışına dair toplu istatistikleri bireyleri ifşa etmeden toplamak için kullanır; **ABD 2020 nüfus sayımı** yayımlanan istatistiklerde diferansiyel gizlilik uyguladı.

## Alıştırma 7.2 — Epsilon'u ayarla

**Soru:** Sağlık kurumu hassas bir hastalık için ilçe düzeyinde sayım yayımlıyor; birey gizliliği çok önemli. ε = 0,1 mi ε = 5 mi? Sayma sorgusunda (Δf = 1) gürültü ölçekleri nedir?

**Çözüm:** **ε = 0,1** seçilmeli (küçük ε = güçlü gizlilik). b = Δf/ε: ε = 0,1 için b = **10** (bol gürültü, güçlü koruma); ε = 5 için b = 1/5 = **0,2** (neredeyse gürültüsüz, zayıf koruma). Hassas sağlık verisinde bireyi gizlemek önceliklidir; doğruluktan biraz ödün verilir.

## Homomorfik şifreleme: kilitli kasada hesap

Normalde veriyi işlemek için önce çözmek gerekir; o an veri düz metindir ve savunmasızdır. **Homomorfik şifreleme** (homomorphic encryption) şifreli veri üzerinde **doğrudan** hesap yapmaya izin verir; sonuç yine şifrelidir ve çözülünce düz metin üzerinde yapılmış gibi doğru çıkar. Benzetme: veriyi kilitli kasaya koyup buluta gönderirsin; bulut kasayı açmadan içindekiler üzerinde çalışır, kilitli sonucu döndürür; **anahtar hep sende** kalır.

### RSA'nın çarpımsal homomorfizmi

3. haftadaki ders kitabı [RSA](topic:rsa-cryptosystem)'sı **çarpma** için homomorfiktir. E(m) = mᵉ mod n ise:

```text
E(m1) · E(m2) = m1ᵉ · m2ᵉ = (m1·m2)ᵉ = E(m1·m2)  (mod n)
```

```python
n, e, d = 3233, 17, 2753        # 3. haftadaki örnek anahtar
def E(m): return pow(m, e, n)
def D(c): return pow(c, d, n)
c1, c2 = E(5), E(7)             # 3086 ve 2369
carpim_sifreli = (c1 * c2) % n  # sunucu sayıları görmeden çarpar → 921
print(D(carpim_sifreli))        # 35 = 5 × 7
```

Sınırlar: ders kitabı RSA yalnızca **çarpmayı** destekler ve dolgusuz (padding'siz) kullanımı pratikte **güvensizdir**.

### Diğer türler

| Şema                 | Desteklenen işlem                   |
| -------------------- | ----------------------------------- |
| Ders kitabı RSA      | Çarpma (kısmi homomorfik)           |
| Paillier             | Toplama (kısmi homomorfik)          |
| FHE (tam homomorfik) | Toplama + çarpma, sınırsız birleşim |

**FHE**'nin (fully homomorphic encryption) mümkün olduğu **2009'da Craig Gentry** tarafından kanıtlandı; o zamandan beri hızla pratikleşiyor. Kullanım hayali: bulut sağlık verini görmeden analiz çalıştırabilir; arama motoru ne aradığını öğrenmeden sonuç döndürebilir. Henüz her yerde kullanılacak kadar hızlı değil, ama en umut verici yönlerden biri.

**Ek açıklama (kaynak dışı):** Kod yorumlarındaki "~990..1010" aralığı bir garanti değildir; Laplace gürültüsünün mutlak değerinin ortalaması b'ye eşittir ve değerlerin yaklaşık %63'ü ±b içinde kalır, daha büyük sapmalar da mümkündür. Ayrıca bu "çarpımsal homomorfizm", dolgusuz RSA'nın değiştirilebilir (malleable) olması demektir; gerçek RSA şifrelemesinde OAEP dolgusu bu özelliği bilerek ortadan kaldırır.
