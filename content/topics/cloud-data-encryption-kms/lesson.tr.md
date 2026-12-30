## Devredilemeyen çekirdeğin ikinci yarısı

Paylaşılan sorumluluk tablosunun en alt satırı: verinin sınıflandırılması ve şifrelenmesi **her hizmet modelinde müşteridedir**. Bulut güvenliğinin çekirdeği yalnızca "kim erişebilir?" (IAM) değil, "erişse bile ne görür?" sorusudur. Cevap şifrelemedir; ama bulutta asıl zorluk algoritma değildir — AES ve açık anahtarlı şemalar hazır ve sağlamdır — **anahtar yönetimidir**. Veriyi şifrelemek kolaydır; anahtarı güvenle üretmek, saklamak, döndürmek ve erişimini denetlemek zordur (bkz. [anahtar yönetimi yaşam döngüsü](topic:key-management-lifecycle)).

## İki cephe: dinlenirken ve aktarılırken

|             | **Dinlenirken şifreleme (encryption at rest)**       | **Aktarılırken şifreleme (encryption in transit)** |
| ----------- | ---------------------------------------------------- | -------------------------------------------------- |
| Nerede?     | Diskte: depolama kovası, veritabanı, yedek           | Ağda: istemci–sunucu veya iki hizmet arası         |
| Araç        | Depolama şifrelemesi (AES)                           | [TLS](topic:tls-13)                                |
| Neye karşı? | Fiziksel disk çalınması, yanlışlıkla ifşa olan yedek | Ağı dinleyen saldırgan                             |

Olgun mimari ikisini de **varsayılan** yapar: depolamada "dinlenirken şifrelemeyi zorunlu kıl" açıktır, hizmetler arası her bağlantı TLS ile korunur. **Biri diğerini kapsamaz:** TLS veriyi yolda korur ama diske düz metin yazılıyorsa disk sızıntısı felakettir; disk şifreli ama trafik düz metinse ağ dinlemesi felakettir.

## Zarf şifreleme ve KMS

Bulutta dinlenirken şifrelemenin fiilî standardı **zarf şifrelemedir (envelope encryption)**; iki katmanlı anahtar hiyerarşisine dayanır:

- **DEK (data encryption key, veri şifreleme anahtarı):** her veri parçası kendine özgü bir DEK ile hızlı simetrik [AES](topic:aes-encryption) kullanılarak şifrelenir.
- **KEK (key encryption key, anahtar şifreleme anahtarı):** DEK'in kendisini şifreler; **asla düz metin olarak diske yazılmaz**. Şifreli DEK, verinin yanında saklanır.
- **KMS (Key Management Service, anahtar yönetim servisi):** KEK'i tutan merkezî, [donanım güvenlik modülleriyle (HSM)](glossary:hardware-security-module) korunan kasa. KEK oradan **asla çıplak çıkmaz**.

Şifre çözme akışı:

1. Hizmet, verinin yanındaki **şifreli DEK**'i KMS'ye gönderir.
2. KMS, çağıranın bu KEK'i kullanma **izni olup olmadığını IAM ile denetler**.
3. İzin varsa DEK'i açar ve yalnızca **açılmış DEK**'i döndürür; işlem günlüğe yazılır.
4. Hizmet veriyi DEK ile çözer. Güç anahtarı (KEK) hiç ortalıkta dolaşmaz.

Akış şeması: düz veri → DEK ile AES şifrele → DEK'i KMS'deki KEK ile şifrele → saklanan: şifreli veri + şifreli DEK.

## Zarf şifrelemenin üç getirisi

1. **Patlama yarıçapı küçülür:** milyonlarca parça tek ana anahtarla değil, ayrı DEK'lerle şifrelenir; bir DEK sızarsa yalnızca onun koruduğu küçük parça risktedir.
2. **[Anahtar döndürme](glossary:key-rotation) kolaylaşır:** KEK değişince petabaytlarca veriyi yeniden şifrelemek gerekmez; yalnızca küçük DEK'leri yeni KEK ile **yeniden sarmak** yeter.
3. **Şifre çözme bir izin meselesine dönüşür (en önemlisi):** "bu veriyi kim çözebilir?" sorusu tam olarak "KMS'de bu KEK'i kullanma iznine kim sahip?" sorusuna indirgenir ve her çözme işlemi [denetim günlüğüne](glossary:audit-log) yazılır. Şifreleme böylece haftanın ana temasıyla — kimlik ve en az yetki — birleşir.

## Kimin anahtarı? Sağlayıcı, müşteri, BYOK

| Model                                                 | Kim kontrol eder?                                                                      | Artı / eksi                                                                                                           |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Sağlayıcı yönetimli anahtar**                       | KEK'i tümüyle sağlayıcı yönetir                                                        | Kolay; müşterinin doğrudan kontrolü az                                                                                |
| **Müşteri yönetimli anahtar (customer-managed key)**  | KEK yine KMS'de; müşteri **politikasını, döndürme takvimini ve iptalini** kontrol eder | Gerektiğinde anahtarı devre dışı bırakıp erişimi anında kesebilir                                                     |
| **BYOK (Bring Your Own Key, kendi anahtarını getir)** | Müşteri anahtar malzemesini **kendi ortamında üretip KMS'ye aktarır**                  | Kitaba göre en katı model; bazı düzenlenmiş sektörlerde anahtarın sağlayıcı tarafından hiç üretilmemiş olması şarttır |

Genel ilke: **anahtar üzerindeki kontrol arttıkça hem esneklik hem operasyonel sorumluluk artar.** "Anahtarı devre dışı bırakmak" güçlü bir acil durum düğmesidir — veriye erişimi tek hamlede keser — ama yanlışlıkla basılırsa **kendi sistemlerini de kilitler**; müşteri kontrolü dikkatli bir anahtar yaşam döngüsü yönetimi ister.

## Dikkat: şifreleme her şeyi çözmez

Uygulama veriye meşru yoldan eriştiğinde veri ona **zaten çözülmüş** sunulur. Bu yüzden ele geçirilmiş bir uygulama ya da fazla yetkili bir kimlik, şifreli depolamadan da veriyi düz metin okuyabilir — şifre çözme yetkisi ona verilmiştir.

- Şifreleme **çalınan diske ve ifşa olan yedeğe** karşı korur.
- **Çalınan kimliğe** karşı korumaz.

Bu yüzden şifreleme IAM/en az yetki ve günlükleme ile katmanlı kullanılmalıdır. "Şifreledik, güvendeyiz" yanılsaması, açık kovalardan sonra bulutun **en pahalı ikinci yanılgısıdır**. Kimlik tarafı için [bulut IAM politikaları](topic:cloud-iam-policies), sorumluluk tablosu için [paylaşılan sorumluluk](topic:cloud-shared-responsibility).

**Ek açıklama (kaynak dışı):**

- Pratikte DEK çoğu zaman KMS'nin "veri anahtarı üret" çağrısıyla (AWS'de `GenerateDataKey`) oluşturulur: KMS hem düz DEK'i hem KEK ile şifrelenmiş DEK'i döndürür. Uygulama düz DEK ile şifreler, onu bellekten siler ve yalnızca şifreli DEK'i saklar.
- Kitap BYOK'u "en katı model" olarak sunar; ancak BYOK'ta içe aktarılan anahtar yine sağlayıcının KMS/HSM'sinde kullanılır. Daha katı seçenekler de vardır: anahtarın sağlayıcı dışında, müşterinin kendi HSM'sinde kaldığı **harici anahtar deposu / HYOK (Hold Your Own Key)** modelleri. Bunlar en fazla kontrolü ama en fazla kullanılabilirlik riskini getirir.
