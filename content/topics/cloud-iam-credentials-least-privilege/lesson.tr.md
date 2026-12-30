## Rol üstlenme ve geçici kimlik bilgileri

Kalıcı erişim anahtarları bulut güvenliğinin **en sık sızan varlığıdır**; modern pratik bu yüzden kalıcı anahtar yerine rol üstlenmeye dayanır. Bir rolün iki yüzü vardır:

| Politika                            | Soru                   |
| ----------------------------------- | ---------------------- |
| **İzin politikası**                 | Rol neye erişebilir?   |
| **Güven politikası (trust policy)** | Rolü kim üstlenebilir? |

Kitabın Kod 10.5'i — rolü yalnızca sanal makine (EC2) hizmeti üstlenebilir:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "Service": "ec2.amazonaws.com" },
      "Action": "sts:AssumeRole"
    }
  ]
}
```

Makine rolü üstlendiğinde kimlik hizmetinden (`sts:AssumeRole`) **kısa ömürlü** — birkaç saat sonra kendiliğinden geçersizleşen — geçici kimlik bilgileri alır. Kodda ya da diskte hiç kalıcı anahtar durmaz; sızıntı olsa bile çalınan bilgi kısa sürede işe yaramaz. Metadata servisi de böyle çalışır: makineye atanan rol, oraya geçici kimlik bilgisi olarak yansır (bkz. [bulut ağı ve metadata](topic:cloud-networking-metadata)).

## Sızan anahtarların acımasız kısa ömrü

Geliştirici bir yapılandırma dosyasına gömdüğü erişim anahtarını genel bir depoya gönderirse, onu ilk fark eden bir insan değil, depoları sürekli tarayan **otomatik botlar**dır. gitleaks veya trufflehog gibi anahtar tarayıcıları sızıntıyı saniyeler içinde bulur:

```text
$ gitleaks detect --source . --verbose
    Finding:  AWS Access Key
    Secret:   AKIAIOSFODNN7EXAMPLE
    File:     config/prod.env
    Line:     12
    Rule:     aws-access-key-id
```

Kitap, erişim anahtarlarının "AKIA..." ile başladığını ve botların tam bu deseni taradığını vurgular. Ders: sızmış bir anahtar için **"kimse görmemiştir" varsayımı ölümcüldür**; anahtar sızmış kabul edilip **derhal iptal edilmeli ve döndürülmelidir**. Daha iyisi, kalıcı anahtarı hiç üretmeyip rol üstlenmeyle geçici kimlik bilgisine geçmektir: **sızacak anahtar yoksa sızıntı da olmaz.** Sır yönetimi ayrıntıları için [sır yönetimi ve döndürme](topic:secrets-management-rotation).

## Kimlik federasyonu: anahtarsız güvene doğru

**Kimlik federasyonu (identity federation):** kalıcı bir bulut anahtarı üretip bir sisteme gömmek yerine, o sistemin **zaten sahip olduğu güvenilir kimliği** bulutun kabul etmesi.

- **İnsanlar:** bulut için ayrı parola tutmak yerine kurumsal kimlik sağlayıcısıyla [tek oturum açma](glossary:single-sign-on) (SSO).
- **İş yükü kimliği (workload identity):** kaynak, zaten taşıdığı doğrulanabilir kimliği (ör. bir OIDC belirteci) buluta sunar ve karşılığında geçici kimlik bilgisi alır.

En öğretici örnek **CI/CD boru hattı**:

| Eski yöntem                                                                | Federasyon                                                                                          |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Boru hattına kalıcı bulut anahtarı verilir, boru hattı sırlarında saklanır | Boru hattı, kendi kimlik sağlayıcısının imzaladığı kısa ömürlü belirteci buluta sunar               |
| Sızarsa uzun ömürlü felaket                                                | Bulut belirtecin gerçekliğini ve **hangi depo/dala** ait olduğunu doğrular                          |
| —                                                                          | Yalnızca dakikalarca geçerli, kapsamı dar geçici kimlik bilgisi verir; kalıcı anahtar hiç üretilmez |

Bu, imzalama bölümündeki cosign'ın "anahtarsız" akışıyla aynı felsefedir: sırları güvenle saklamaya çalışmak yerine onları baştan ortadan kaldırmak. **En güvenli sır, hiç var olmayan sırdır.** Federasyon protokolleri için [SSO ve federasyon](topic:sso-kerberos-federation).

## En az yetki neden bulutta daha kritik?

Geleneksel bir sunucuda hesabı ele geçiren saldırgan o sunucuyla sınırlıdır. Bulutta fazla yetkili bir kimliği ele geçiren, tek API çağrısıyla yüzlerce VM açabilir, tüm veritabanlarını okuyabilir, günlükleri silebilir, tüm ortamı yeniden yapılandırabilir — çünkü bulutta **"yönetim" fiziksel erişim değil, bir izin meselesidir.** Kimlik sınırları çevre duvarlarından önemli hâle gelir; her izin "gerçekten gerekli mi?" sorusuyla verilmeli ve düzenli gözden geçirilmelidir.

## Aşırı izin yayılması (privilege sprawl)

Teoride temiz olan en az yetki pratikte hızla bozulur:

- işi hızlı bitirmek için istenen geniş izinler iş bitince geri alınmaz,
- yeni çalışan, benzer roldeki eski çalışanın izinleri kopyalanarak başlatılır → gereksiz yetkiler nesilden nesle çoğalır,
- sonunda kimse kimin neye erişebildiğini tam bilmez, çoğu kimlik gereğinden çok yetki taşır.

Bu saldırganın rüyasıdır: ele geçirdiği sıradan bir hesap gizli bir ana anahtar çıkabilir. Yakın kavram **yetki yükseltme yolu (privilege escalation path)**: bir kimlik doğrudan yönetici olmasa da sahip olduğu bir izinle kendine daha geniş yetki atayabiliyorsa **dolaylı olarak yöneticidir** (bkz. [ayrıcalık yükseltme](topic:privilege-escalation)).

Olgun ekiplerin önlemleri:

- izinleri düzenli denetlemek; uzun süredir kullanılmayan yetkileri budamak — **"kullanılmayan izin, alınması gereken izindir"**,
- kalıcı anahtar yerine kısa ömürlü, otomatik dönen kimlik bilgileri,
- **tam zamanında erişim (just-in-time access):** yetkiyi kalıcı değil, yalnızca gerektiği anda, onaya bağlı ve süresi otomatik dolan biçimde vermek.

## Gerçek dünyadan: açık depolama kovaları

Bulut çağının en tekrar eden felaketi, yanlışlıkla herkese açık bırakılan nesne depolama kovalarıdır (en bilineni Amazon **S3**, Simple Storage Service). Geliştirici bir dosyaya kolay ulaşmak için erişimi gevşetip geri almayı unutur ya da "herkese açık" ile "kurum içindeki herkese açık" ayarını karıştırır. Sonuç: kişisel veri, sağlık kaydı, yedek ve iç belgeler adresi bilen herkese açılır; seçim kayıtlarından telekom müşterilerine, otomotivden devlet kurumlarına sayısız örnek vardır. Bunlar neredeyse hiç karmaşık "hack" değildir; **yanlış işaretlenmiş bir onay kutusudur.** Sağlayıcılar artık kovaları **varsayılan olarak kapalı** yapıyor ve hesap düzeyinde "genel erişimi engelle" kalkanı sunuyor — ama güvenli varsayılan ancak müşteri onu bilerek bozmadıkça korur.

## Yaygın IAM hataları

1. **Kök/ana hesabı günlük işlerde kullanmak** — sınırsız yetkilidir; yalnızca acil durum için, MFA ile saklanmalı.
2. Yönetici ve makine kimliklerinde **MFA'yı atlamak**.
3. Erişim anahtarlarını **kaynak koduna gömüp depoya göndermek** — botlar genel depoları dakikalar içinde tarar.
4. Anahtarları **hiç döndürmemek** — yıllarca aynı kalıcı anahtar.
5. **Joker (`*`) izinlerle** "çalışsın da nasıl olursa olsun" politikaları.

Ortak payda: **kolaylık uğruna güvenlikten ödün vermek.**

## İşlenmiş örnek: fazla yetkili bir anahtarın yolculuğu

1. Geliştirici görsel işleyen küçük bir uygulama için aceleyle kimlik bilgisi oluşturur ve `storage:*` (depolamada tam yetki) verir.
2. Uygulamanın bağımlı olduğu açık kaynak kütüphane bir gün ele geçirilir (tedarik zinciri).
3. Zararlı kod ortamdaki kimlik bilgilerini dışarı sızdırır → saldırganın elinde tüm depolamada tam yetkili anahtar vardır.
4. Oysa uygulamaya **tek kovaya yazma** yeterliydi; en az yetki uygulansaydı etki tek kovayla sınırlı kalırdı.

Örnek IAM, tedarik zinciri ve en az yetkiyi tek zincirde birleştirir ve [derinlemesine savunmayı](glossary:defense-in-depth) gösterir: bir katman (bağımlılık güvenliği) düşünce diğeri (en az yetki) hasarı sınırlar. Bağımlılık riskleri için [bağımlılık ve tedarik zinciri](topic:dependency-supply-chain-log4shell).

**Ek açıklama (kaynak dışı):**

- Kitaptaki "bir erişim anahtarı her zaman AKIA ile başlar" ifadesi yalnızca **kalıcı** (IAM kullanıcısı) anahtarlar için doğrudur. STS'nin verdiği **geçici** anahtarlar `ASIA` ile başlar — kitabın metadata örneğindeki `ASIA...` değeri de budur. Tarayıcılar her iki deseni de arar; geçici anahtar da süresi dolana kadar kötüye kullanılabilir.
- AWS'de `AssumeRole` oturumu varsayılan olarak 1 saat geçerlidir ve rol ayarına göre 15 dakika ile 12 saat arasında seçilebilir; kitaptaki "birkaç saat" bu aralığın kaba ifadesidir.
- Bulutta tipik yetki yükseltme yolları: kendine politika ekleme izni (`iam:AttachUserPolicy`, `iam:PutUserPolicy`), politikanın yeni sürümünü oluşturma (`iam:CreatePolicyVersion`) veya daha yetkili bir rolü bir kaynağa verip o kaynağı çalıştırabilme (`iam:PassRole` + işlem başlatma).
