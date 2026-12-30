## Yapı taşlarına mahremiyet gözlüğüyle bakmak

Signal ve PGP gibi gerçek sistemler, 2–3. haftaların yapı taşlarını belirli bir mühendislik amacıyla birleştirir. Bu bölüm (11.2) o taşları hızla hatırlatır: simetrik/asimetrik iş bölümü, anahtar türetme (KDF/HKDF), geçici anahtar değişimi ve ileri gizlilik, ve kimlik doğrulamanın şifreleme kadar zorunlu olması.

## Simetrik ve asimetrik şifrelemenin iş bölümü

|                   | Simetrik (ör. AES)                    | Asimetrik (RSA, eliptik eğri)                                                   |
| ----------------- | ------------------------------------- | ------------------------------------------------------------------------------- |
| Hız               | Hızlı, büyük veri için verimli        | Büyük veri için yavaş                                                           |
| Anahtar           | İki taraf aynı gizli anahtarı bilmeli | Açık + özel anahtar çifti                                                       |
| Zayıf halka / güç | "Anahtarı ilk nasıl paylaşacağız?"    | Paylaşım sorununu çözer: açık anahtarla kilitlenen yalnız özel anahtarla açılır |

Gerçek sistemler bu yüzden neredeyse her zaman **hibrit** çalışır:

1. Mesaj hızlı, rastgele bir **simetrik oturum anahtarıyla** şifrelenir.
2. Bu küçük oturum anahtarı **alıcının açık anahtarıyla** kilitlenir.
3. Alıcı önce **özel anahtarıyla** oturum anahtarını açar, sonra mesajı çözer.

Böylece asimetriğin anahtar dağıtım kolaylığı ile simetriğin hızı birleşir. Kitaba göre PGP tam olarak böyle çalışır; TLS de "özünde budur".

## Anahtar türetme fonksiyonları: KDF ve HKDF

Bu haftanın protokolleri sürekli "bir sırdan yeni anahtar türetir" (Signal cırcırları, TLS oturum anahtarları). Bu işi **anahtar türetme fonksiyonu (key derivation function, KDF)** yapar.

- **Girdi:** uzunluğu/dağılımı ideal olmayabilen bir kaynak sır (ör. Diffie–Hellman sonucu), isteğe bağlı **tuz (salt)** ve bir **bağlam etiketi (info)**.
- **Çıktı:** tekdüze rastgele görünen, istenen uzunlukta bir veya birden çok anahtar.

En yaygın standart, HMAC üzerine kurulu **HKDF**'dir ve iki aşamalıdır:

1. **Extract (çıkar):** dağınık entropiyi tek, sağlam bir sözde-rastgele anahtara (PRK) sıkıştırır.
2. **Expand (genişlet):** PRK'den istenen sayıda alt anahtar üretir.

```python
import hashlib, hmac

def hkdf_extract(tuz, girdi):                 # asama 1
    return hmac.new(tuz, girdi, hashlib.sha256).digest()   # 32 bayt PRK

def hkdf_expand(prk, bilgi, uzunluk):         # asama 2
    cikti, t, sayac = b"", b"", 1
    while len(cikti) < uzunluk:
        t = hmac.new(prk, t + bilgi + bytes([sayac]), hashlib.sha256).digest()
        cikti += t
        sayac += 1
    return cikti[:uzunluk]

prk = hkdf_extract(b"signal-hkdf-tuz", dh_sonucu)
malzeme = hkdf_expand(prk, b"mesaj-anahtarlari", 64)
sifreleme_anahtari, mac_anahtari = malzeme[:32], malzeme[32:]
```

Neden güvenli?

- **Ham DH sonucu tekdüze rastgele değildir**, cebirsel bir yapısı vardır; doğrudan anahtar olarak kullanılmamalıdır. Extract aşaması bu yapıyı "öğütüp" istatistiksel olarak tekdüze bir anahtar üretir.
- Expand aşamasındaki **bağlam etiketi** **anahtar ayrımı** sağlar: aynı kaynak sırdan farklı amaçlar için farklı anahtarlar çıkar; bir bağlamın anahtarı başka bağlamda yeniden kullanılıp çakışma yaratmaz.
- "Bir sırdan iki anahtar türet" deseni Signal cırcırlarının kalbidir.

## Anahtar değişimi ve ileri gizlilik sezgisi

[Diffie–Hellman](topic:diffie-hellman-key-exchange) (Whitfield Diffie ve Martin Hellman, 1976), iki tarafın dinlenen açık bir kanalda bile ortak gizli anahtar üretmesini sağlar; Signal'ın X3DH'si bu fikrin üzerine kuruludur. Modern sistemlerin kritik tercihi değişimi **geçici (ephemeral)** anahtarlarla yapmaktır: her oturum için taze DH anahtarları üretilir ve iş bitince atılır.

**İleri gizlilik (forward secrecy):** uzun ömürlü özel anahtar gelecekte çalınsa bile geçmiş oturumların anahtarları çoktan atıldığı için o trafik çözülemez.

Neden kritik? **Kaydet-şimdi-çöz-sonra (harvest now, decrypt later)** tehdidi: saldırgan bugün şifreli trafiği kaydedip yıllarca saklayabilir. İleri gizlilik yoksa anahtar bir gün ele geçtiğinde arşivin tamamı çözülür; varsa geçmiş korunur. Aynı mantık [post-kuantum geçişinin](topic:quantum-threat-and-pqc) aciliyetini açıklar: bugün kaydedilen trafik gelecekteki bir kuantum bilgisayarla çözülmek üzere biriktiriliyor olabilir.

## Kimlik doğrulama olmadan şifreleme yetmez

Yalnız şifrelemek yetmez; karşı tarafın gerçekten iddia ettiği kişi olduğu da doğrulanmalıdır. Aksi hâlde **ortadaki adam (man-in-the-middle)** her iki tarafa ayrı ayrı diğeri gibi görünür: her bacak şifrelidir ama saldırgan ortada oturup her şeyi okur. Bu yüzden:

- **Signal:** güvenlik numaraları,
- **PGP:** parmak izi ve güven ağı

ile şifrelemeyi bir kimlik doğrulama mekanizmasına bağlar. Şifreleme "içeriği gizler", kimlik doğrulama "kiminle konuştuğundan emin olmanı" sağlar; **ikisi ayrılmaz bir çifttir.**

**Ek açıklama (kaynak dışı):** HKDF RFC 5869'da tanımlıdır; tuz verilmezse hash uzunluğunda sıfır baytlar kullanılır. Kitabın "TLS de özünde budur" ifadesi TLS 1.2 ve öncesindeki RSA anahtar taşıması için doğrudur; **TLS 1.3'te** oturum anahtarı sunucunun açık anahtarıyla kilitlenmez, yalnızca geçici (EC)DHE ile türetilir ve sunucunun asimetrik anahtarı sertifika üzerinden **imza** ile kimlik doğrulamak için kullanılır. Hibrit fikir (asimetrik kurulum + simetrik veri) yine geçerlidir.
