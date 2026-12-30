## Sıfır-bilgi ispatı: bilmeden inandırmak

**Sıfır‑bilgi ispatı** (zero‑knowledge proof, **ZKP**) paradoksal bir soruyu yanıtlar: bir şeyi bildiğini, o şeyin kendisini açıklamadan kanıtlayabilir misin? Örneğin bir siteye parolanı söylemeden parolayı bildiğini ispatlamak. Kavram 1980'lerde **Goldwasser, Micali ve Rackoff**'un çalışmalarıyla temellendi.

### Ali Baba mağarası

Halka biçimli bir mağaranın dibinde yalnızca bir sözle açılan gizli kapı vardır.

1. Ayşe (ispatçı) rastgele bir koldan girer; Barış (doğrulayıcı) hangisi olduğunu görmez.
2. Barış "şu koldan çık" diye seslenir.
3. Sözü bilen Ayşe gerekirse kapıyı açıp her seferinde istenen koldan çıkar.

Sözü bilmeyen biri yalnızca şansla (**%50**) doğru koldadır. k tur tekrarda sürekli şansla başarma olasılığı **(1/2)ᵏ** olur ve hızla ihmal edilebilir hâle gelir. Barış sonunda ikna olur ama sözü asla öğrenmez.

### İyi bir ZKP'nin üç özelliği

| Özellik                      | Anlamı                                                       |
| ---------------------------- | ------------------------------------------------------------ |
| Tamlık (completeness)        | Doğru söyleyen ispatçı her zaman ikna eder.                  |
| Sağlamlık (soundness)        | Yalancı ispatçı ihmal edilebilir olasılık dışında yakalanır. |
| Sıfır‑bilgi (zero‑knowledge) | Doğrulayıcı "doğru" bilgisinden başka hiçbir şey öğrenmez.   |

## Schnorr protokolü: mağaranın matematiği

Herkes y = gˣ mod p değerini bilir; Ayşe gizli x'i (ayrık logaritma) bildiğini x'i söylemeden kanıtlar. Üç adım, mağaradaki gir–seslen–çık üçlüsüne karşılık gelir:

1. **Taahhüt (commit):** Ayşe **taze rastgele** r seçer, t = gʳ mod p gönderir.
2. **Meydan okuma (challenge):** Barış rastgele c gönderir.
3. **Yanıt (response):** Ayşe s = r + c·x gönderir (x, r ile maskelenir).
4. **Doğrulama:** Barış gˢ ≟ t · yᶜ (mod p) kontrol eder.

```python
r = rastgele(1, p - 1)
t = pow(g, r, p)                      # Ayşe → Barış: t
c = rastgele(1, p - 1)                # Barış → Ayşe: c
s = (r + c * x) % (p - 1)             # Ayşe → Barış: s
sol = pow(g, s, p)
sag = (t * pow(y, c, p)) % p
print(sol == sag)                     # True: Ayşe x'i biliyor
```

- **Neden doğru?** gˢ = g^(r+cx) = gʳ · (gˣ)ᶜ = t · yᶜ (mod p).
- **Neden sıfır‑bilgi?** Barış yalnızca (t, c, s) üçlüsünü görür; s içindeki x her turda taze rastgele r ile maskelenir, x çıkarılamaz.
- **Neden sağlam?** x'i bilmeyen biri c'yi görmeden t'ye bağlanmak zorundadır; c rastgele olduğu için ancak şansla tutturur ve tekrarlarda yakalanır.

Kullanım: parola göndermeden kimlik doğrulama, blok zincirleri (verimli biçimleri **zk‑SNARK**), doğum tarihini vermeden "18 yaşından büyüğüm" kanıtı.

## Güvenli çok taraflı hesaplama (MPC)

**Güvenli çok taraflı hesaplama** (secure multi‑party computation, **MPC**): birden çok taraf, her biri kendi girdisini gizli tutarken ortak bir fonksiyon hesaplar ve **yalnızca sonucu** öğrenir. Kurucu örnek: **Andrew Yao**'nun 1980'lerdeki **milyonerler problemi** — iki milyoner servetlerini açıklamadan kimin daha zengin olduğunu öğrenebilir mi? MPC'nin yanıtı: evet.

### Toplamsal gizli paylaşım

**Toplamsal gizli paylaşım** (additive secret sharing): her kişi gizli değerini, toplamı o değere eşit (mod p) rastgele **paylara** böler ve payları diğerlerine dağıtır. Tek pay hiçbir şey ele vermez; tüm paylar toplanınca gerçek toplam çıkar. Örnek: maaşları açıklamadan toplam ve ortalama maaş.

```python
import random
p = 2**61 - 1                                   # büyük asal modül

def payla(gizli, kisi_sayisi):
    paylar = [random.randrange(p) for _ in range(kisi_sayisi - 1)]
    paylar.append((gizli - sum(paylar)) % p)    # son pay dengeleyici
    return paylar

maaslar = [8000, 12000, 9500]                   # kimse açıklamaz
n = len(maaslar)
tablolar = [payla(m, n) for m in maaslar]       # i. pay i. kişiye
kismi = [sum(tablolar[j][i] for j in range(n)) % p for i in range(n)]
toplam = sum(kismi) % p
print(toplam, toplam / n)                       # 29500, 9833.33…
```

Mahremiyet garantisi: herkesin eline yalnızca rastgele görünen paylar geçer; mod p'de tek bir pay altındaki değer hakkında **hiçbir bilgi** taşımaz. Yalnızca kısmi toplamlar birleştirilir; ara değerler gizli kalır. Kontrol: 8000 + 12000 + 9500 = 29500, 29500 / 3 ≈ 9833,3.

Kullanım alanları ("işbirliği yapmak istiyoruz ama veriyi paylaşamayız"): rakip şirketlerin ortak dolandırıcılık tespiti, hastanelerin hasta verisini paylaşmadan ortak araştırması, kurumların kara para aklamaya karşı işbirliği.

## Dört PET karşılaştırması

| Teknik                                                                  | Çözdüğü problem                    | Anahtar fikir              |
| ----------------------------------------------------------------------- | ---------------------------------- | -------------------------- |
| [Diferansiyel gizlilik](topic:privacy-differential-privacy-homomorphic) | Toplu istatistikte bireyi gizlemek | Kontrollü gürültü (ε)      |
| Homomorfik şifreleme                                                    | Şifreli veri üzerinde hesap        | Çözmeden işlem             |
| Sıfır‑bilgi ispatı                                                      | Bilgiyi açıklamadan kanıtlama      | Taahhüt–meydan okuma–yanıt |
| Çok taraflı hesaplama                                                   | Girdiyi paylaşmadan ortak hesap    | Gizli paylaşım             |

Dördü birlikte mahremiyeti "veriyi koru" fikrinden "veriyi hiç ifşa etme" fikrine taşır.

## Çözümlü alıştırmalar

**7.1 — Doğru PET'i seç.** (a) Uygulama en çok kullanılan emojiyi öğrenmek istiyor ama kullanıcıları tek tek izlemek istemiyor. (b) Hastane verisini bulutta işletmek istiyor ama sağlayıcı veriyi görmemeli. (c) Kullanıcı 18 yaşından büyük olduğunu doğum tarihini vermeden kanıtlamak istiyor.
**Çözüm:** (a) Diferansiyel gizlilik. (b) Homomorfik şifreleme. (c) Sıfır‑bilgi ispatı.

**7.3 — Sıfır-bilgi neden sızdırmaz?** Ayşe her turda aynı r'yi kullansaydı ne olurdu?
**Çözüm:** Gizlilik çöker. İki farklı meydan okuma c₁ ≠ c₂ için s₁ = r + c₁x ve s₂ = r + c₂x olur. Çıkarınca s₁ − s₂ = (c₁ − c₂)x, dolayısıyla x = (s₁ − s₂)(c₁ − c₂)⁻¹ ile gizli anahtar kurtarılır. Bu, 3. haftadaki [ECDSA nonce tekrarı](glossary:ecdsa-nonce-reuse) felaketinin aynısıdır: maskeleyici rastgele değer **her seferinde taze** olmalıdır.

**Ek açıklama (kaynak dışı):** Kaynak üsleri mod (p − 1) ile hesaplar. Gerçek Schnorr uygulamalarında g, asal mertebeli (q) bir alt grubu üretir ve s mod q hesaplanır; bu hem güvenlik ispatı için gereklidir hem de 7.3'teki (c₁ − c₂)⁻¹ tersinin her zaman var olmasını sağlar (p − 1 çift olduğundan mod p − 1'de ters her zaman bulunmayabilir). Ayrıca kaynağın "eşitlik yalnızca Ayşe x'i bildiğinde tutar" ifadesi tek tur için değil, tekrarlar ve rastgele c üzerinden yüksek olasılıkla geçerlidir: tek bir turda hile yapan, c'yi önceden tahmin ederse geçebilir.
