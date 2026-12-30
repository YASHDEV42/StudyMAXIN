## En sık yanılgı: "Sağlayıcı her şeyi korur"

Buluta yeni geçen ekiplerin en sık hatası, güvenliğin tamamını sağlayıcının üstlendiğini sanmaktır. "Dünyanın en büyük teknoloji şirketleri verimi korur" düşüncesi kısmen doğrudur ama tehlikeli biçimde eksiktir. Bulut güvenliği **paylaşılan sorumluluk modeli (shared responsibility model)** üzerine kuruludur: sağlayıcı bazı katmanları, müşteri diğerlerini korur ve hangi katmanın kime düştüğü **seçilen hizmet modeline** göre değişir. Sınırı yanlış anlamak, güvenlik olaylarının en yaygın kök nedenidir: iki taraf da "öbürü hallediyordur" der, arada bir boşluk kalır ve saldırgan tam oradan girer.

## Slogan: bulutun güvenliği ve buluttaki güvenlik

- **Sağlayıcı → bulutun kendisinin güvenliği (security _of_ the cloud):** veri merkezinin fiziksel güvenliği, sunucu donanımının bakımı, sanallaştırma katmanının bütünlüğü.
- **Müşteri → bulutun içindekilerin güvenliği (security _in_ the cloud):** bulutun üstüne koyduğu her şey — hangi portun açık olduğu, hangi verinin şifreli tutulduğu, kime hangi iznin verildiği.

## Sorumluluk matrisi

IaaS'ten PaaS'e, oradan SaaS'e gidildikçe müşterinin payı azalır ama **hiçbir modelde sıfıra inmez**: en üstteki "veri ve erişim" katmanı daima müşteridedir. (M = müşteri, S = sağlayıcı)

| Katman           | IaaS | PaaS | SaaS |
| ---------------- | ---- | ---- | ---- |
| Veri ve erişim   | M    | M    | M    |
| Uygulama         | M    | M    | S    |
| Çalışma zamanı   | M    | S    | S    |
| İşletim sistemi  | M    | S    | S    |
| Sanallaştırma    | S    | S    | S    |
| Fiziksel donanım | S    | S    | S    |

Kritik okuma: en modern bulutta bile bir depolama kovasını yanlışlıkla "herkese açık" işaretleyen müşteri, verisini kendi eliyle ifşa etmiş olur. Bu "veri ve erişim" katmanında bir hatadır ve o katman her zaman müşterinindir; sağlayıcı suçlanamaz — sağlam bir kasa satan üretici, kasayı açık bırakan müşteriden sorumlu tutulamaz. Öğreti: **bulut güvenli araçlar sunar; onları doğru kullanmak müşterinin işidir.**

## Model bazında ayrıntılı dağılım

Ekipler sınırı çoğu zaman olduğundan daha yukarıda, yani sağlayıcının lehine sanır. Kitabın ayrıntılı tablosu:

| Katman                          | IaaS      | PaaS      | SaaS      |
| ------------------------------- | --------- | --------- | --------- |
| Fiziksel / veri merkezi         | Sağlayıcı | Sağlayıcı | Sağlayıcı |
| Sanallaştırma                   | Sağlayıcı | Sağlayıcı | Sağlayıcı |
| İşletim sistemi / yama          | Müşteri   | Sağlayıcı | Sağlayıcı |
| Ağ yapılandırması               | Müşteri   | **Ortak** | Sağlayıcı |
| Uygulama                        | Müşteri   | Müşteri   | Sağlayıcı |
| Kimlik ve erişim                | Müşteri   | Müşteri   | Müşteri   |
| Veri (sınıflandırma, şifreleme) | Müşteri   | Müşteri   | Müşteri   |

- **"Ortak"** hücreler, iki tarafın da üstüne düşeni yapması gereken gerçek paylaşım alanlarıdır; bu gri alanlar olayların en sık çıktığı yerlerdir.
- En önemli ders: **kimlik/erişim ve veri her modelde müşteride kalır.** Verinin kim tarafından görülebileceğini ve nasıl korunacağını belirlemek asla devredilemez; bu yüzden hafta IAM'e ve veri korumasına ayrıca derin yer ayırır.

## Dikkat: "Bulutta olduğu için güvenli" bir yanılsamadır

Bulut ihlallerinin ezici çoğunluğu sağlayıcının altyapısının kırılmasından değil, **müşterinin yanlış yapılandırmasından (misconfiguration)** doğar. Tipik örnekler:

- açık bırakılmış depolama kovası,
- aşırı geniş erişim politikası,
- internete açık unutulmuş yönetim portu,
- şifrelenmemiş yedek.

Saldırganın çoğu zaman sofistike bir sömürüye ihtiyacı yoktur; dikkatsizliğin bıraktığı açık kapıyı bulması yeter. Bulut güvenliği "sağlayıcıya güvenmek" değil, "kendi payına düşeni titizlikle yapmak"tır.

## Sorumluluk boşlukları: üç klasik

İki tarafın da kendini sorumlu saymadığı alanlar:

1. **Yama yönetimi:** IaaS'te işletim sistemini güncel tutmak müşterinin işidir; birçok ekip bunu sağlayıcıya ait sanıp sunucuları aylarca yamasız bırakır.
2. **Yedekler:** sağlayıcının altyapıyı "dayanıklı" tutması, müşterinin kendi verisini yedekleme zorunluluğunu kaldırmaz.
3. **Günlükleme ve izleme (en sinsisi):** birçok hizmet denetim günlüklerini varsayılan olarak kapalı ya da kısa süreli tutar; müşteri açıp saklamazsa olay anında geriye hiçbir iz kalmaz.

Boşlukları kapatmanın yolu: her hizmet için sorumluluk sınırını **yazıya dökmek** ve her katmanda "bunu kim yapıyor?" sorusunu net yanıtlamak.

Hizmet modelleri için bkz. [bulut hizmet modelleri](topic:cloud-service-models); devredilemeyen çekirdeğin ilk yarısı için [bulut IAM politikaları](topic:cloud-iam-policies), ikinci yarısı için [bulut veri koruması](topic:cloud-data-encryption-kms).

**Ek açıklama (kaynak dışı):** Kitaptaki matris ve tablo "tipik" dağılımı gösterir; gerçek sınır sağlayıcıya ve hizmete göre değişir, bu yüzden her hizmetin kendi sorumluluk belgesi okunmalıdır. Örneğin SaaS'te ağ yapılandırması sağlayıcıda olsa da paylaşım bağlantıları, oturum ve MFA ayarları gibi erişim kararları yine müşterinindir — tablodaki "kimlik ve erişim: müşteri" satırı bunu ifade eder.
