## Kimlik, yeni çevre güvenliğidir

Geleneksel ağ güvenliği konuma dayanırdı: ağın içindeysen güvenilir, dışındaysan değilsin; binadaki bir prize bağlanan cihaza sistem yarı yarıya güvenirdi. Bulutta bu ayrım çöker, çünkü her kaynak dünyanın her yerinden bir API çağrısıyla yönetilebilir; korunaklı bir "ağın içi" kalmaz. Bu yüzden bulutta güvenlik duvarının yerini büyük ölçüde **kimlik ve erişim yönetimi (Identity and Access Management, IAM)** alır. Özdeyiş: **kimlik, yeni çevre güvenliğidir.** Saldırganın çoğu zaman bir güvenlik duvarını aşmasına gerek yoktur; tek bir sızmış erişim anahtarı ya da fazla yetkili bir hesap yeter.

## Üç temel kavram: kimlik, politika, rol

- **Kimlik (identity):** bir aktörü temsil eder — insan kullanıcı, uygulama veya hizmet. İki soruyla ilgilidir: "kimsin?" ([kimlik doğrulama](glossary:authentication)) ve "neye iznin var?" ([yetkilendirme](glossary:authorization)). Kritik ayrım **insan kimlikleri** ile **makine/iş yükü kimlikleri (workload/machine identity)** arasındadır: modern ortamlarda makine kimlikleri sayıca insanları kat kat aşar ve çoğu zaman daha geniş yetki taşır; en az yetki asıl burada önemlidir.
- **Politika (policy):** bir kimliğin hangi kaynak üzerinde hangi eylemi yapabileceğini tanımlayan, genellikle makinece okunabilir kurallar bütünü. Yanıtladığı sorular: **kim** (kimlik), **neyi** (eylem), **nerede** (kaynak), ve sonuç **izin mi ret mi?**
- **Rol (role):** belirli bir görev için önceden tanımlanmış izin paketi. Kimlikler kalıcı anahtar taşımak yerine rolü geçici olarak **üstlenir (assume)** ve yalnızca gereken izni, gereken süre boyunca alır.

Akış: kimlik → rolü üstlenir → role bağlı politika → kaynağa (depolama, VM, veritabanı) izin verir/reddeder. Bu, [en az yetki](glossary:least-privilege) ilkesinin buluttaki somut hâlidir: her kimlik yalnızca işini görecek kadar — bir eylem bile fazla olmadan — yetkiye sahip olmalıdır.

## Bir politikanın anatomisi

Bulut IAM politikaları çoğunlukla JSON gibi yapılandırılmış metinle yazılır; sözdiziminden çok mantığı önemlidir. Bir bildirim genellikle dört öğe içerir:

| Öğe         | Anlamı                                   |
| ----------- | ---------------------------------------- |
| `Effect`    | Sonuç: `Allow` (izin) ya da `Deny` (ret) |
| `Principal` | Etkilenen kimlik                         |
| `Action`    | İzin verilen/reddedilen işlemler         |
| `Resource`  | İşlemlerin uygulandığı kaynak            |

Kitabın kavramsal örneği (Kod 10.1) — tek kovadaki nesneleri yalnızca okuma:

```json
{
  "Effect": "Allow",
  "Action": ["storage:GetObject"],
  "Resource": "arn:bucket/rapor-arsivi/*"
}
```

Yalnızca okuma (`GetObject`) var; silme veya yazma yok. Yalnızca tek kovanın nesneleri; tüm depolama değil. Tehlikeli karşıtı, kolaylık için yazılan **joker politika**dır: `"Action": "*"` ve `"Resource": "*"`. Bunu taşıyan kimlik ele geçirilirse saldırgan tüm hesabı yönetir. **Yıldız (`*`), güvenlik denetiminde ilk bakılan tehlike işaretidir.**

## Değerlendirme kuralı: ret önce gelir

Neredeyse tüm bulut IAM sistemlerinde:

1. Önce ilgili tüm **açık retler (explicit deny)** aranır → biri varsa istek anında reddedilir.
2. Ret yoksa **açık bir izin** aranır → varsa izin verilir.
3. İzin de yoksa sonuç yine **ret**tir (**örtük ret, implicit deny**).

Yani açık ret her zaman izni ezer. Bu, [güvenli varsayılan](glossary:secure-defaults) ilkesinin IAM'deki yansımasıdır ve bir politikanın neden "çalışmadığını" ayıklarken en çok başvurulan araçtır.

## Gerçek bir politikayı satır satır okumak

Kitabın Kod 10.2'si: finans raporu kovasını yalnızca belirli IP aralığından ve MFA yapılmışsa okumaya izin veren, silmeyi ise her koşulda reddeden AWS tarzı politika.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "RaporlariOku",
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::finans-raporlari",
        "arn:aws:s3:::finans-raporlari/2026/*"
      ],
      "Condition": {
        "IpAddress": { "aws:SourceIp": "203.0.113.0/24" },
        "Bool": { "aws:MultiFactorAuthPresent": "true" }
      }
    },
    {
      "Sid": "SilmeyiHerKosuldaReddet",
      "Effect": "Deny",
      "Action": "s3:DeleteObject",
      "Resource": "arn:aws:s3:::finans-raporlari/*"
    }
  ]
}
```

- **Version:** politika dili sürümünü sabitler; sözdiziminin nasıl yorumlanacağını belirler, daima yazılmalıdır.
- **Statement:** bir dizidir; politika birbirinden bağımsız değerlendirilen birden çok bildirim içerebilir (burada iki).
- **Sid:** yalnızca insan okuması için bir etiket.
- **Effect: Allow:** bu bildirim bir izindir.
- **Action:** yalnızca nesne okuma (`GetObject`) ve kova listeleme (`ListBucket`); yazma/silme yok.
- **Resource:** tek kova ve altındaki `2026/` klasörü. Dikkat: `ListBucket` **kovanın kendisine** (klasörsüz ARN), `GetObject` **kovanın içindeki nesnelere** (`/*` ile biten ARN) uygulanır; bunları karıştırmak sık yapılan hatadır.
- **Condition (en öğretici kısım):** izin yalnızca istek `203.0.113.0/24` aralığından gelirse **ve** MFA yapılmışsa geçerlidir. Koşullar "kim ne yapabilir"e **"hangi bağlamda"** boyutunu ekler.
- **İkinci bildirim (Deny):** `DeleteObject`'i açıkça yasaklar; başka bir yerde yanlışlıkla silme izni verilse bile "ret önce gelir" gereği bu ret kazanır. Kritik bir işlemi "kilitlemek" için güçlü bir kalıptır.

## Güvensiz ve güvenli politika yan yana

```json
{
  "Version": "2012-10-17",
  "Statement": [{ "Effect": "Allow", "Action": "*", "Resource": "*" }]
}
```

Bu "çalışsın da nasıl olursa olsun" politikası taşıyıcısını fiilen hesap yöneticisi yapar: tek bir sızmış anahtarla saldırgan yeni sunucular açabilir, tüm veritabanlarını okuyabilir, günlükleri silip izini kaybettirebilir. Aynı işi gören güvenli sürüm:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject"],
      "Resource": "arn:aws:s3:::yuklenen-gorseller/*"
    }
  ]
}
```

Fark, bir ihlalin "tüm hesabın devralınması" ile "tek kovaya birkaç gereksiz dosya yazılması" arasındaki farktır. Özdeyiş: **bulutta güvenlik duvarını değil izinleri denetlersin; yıldız gördüğün her yer açıklanması gereken bir risktir.**

Devamı: [geçici kimlik bilgileri, federasyon ve aşırı izin](topic:cloud-iam-credentials-least-privilege). Genel erişim denetimi modelleri için [erişim denetimi modelleri](topic:access-control-models).

**Ek açıklama (kaynak dışı):**

- Kitap dört öğeden biri olarak `Principal`'ı sayar, ama Kod 10.1–10.4 örneklerinde `Principal` yoktur. Bunun nedeni, bunların bir kullanıcıya/role **bağlanan kimlik tabanlı politikalar** olmasıdır; kimlik, politikanın bağlandığı yerden gelir. `Principal` öğesi, kova politikası veya rol güven politikası gibi **kaynak tabanlı politikalarda** yazılır (bkz. Kod 10.5 güven politikası).
- `"2012-10-17"` politikanın yazıldığı tarih değil, AWS politika dilinin güncel sürüm adıdır; her politikada bu değer kullanılır.
- Kod 10.2'de `ListBucket` kovanın tamamına verildiği için kullanıcı yalnızca `2026/` altındakileri değil kovadaki **tüm nesne adlarını listeleyebilir**; okuma (`GetObject`) ise yalnızca `2026/` altıyla sınırlıdır. Listelemeyi de daraltmak için `s3:prefix` koşulu gerekir.
- Kitap ikinci bildirimi "22–27. satırlar" diye anar; numaralı listede ikinci bildirim aslında 20–25. satırlardır.
