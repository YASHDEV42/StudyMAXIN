## Sunucu odasından buluta: değişen zihniyet

Eskiden bir kurumun bilgisayarları elle tutulur nesnelerdi: soğutmalı bir odada raflar, kartlı geçiş kapısı ve anahtarı taşıyan birkaç yönetici. Güvenlik büyük ölçüde fizikseldi; odaya giren makineye de erişirdi. Bugün bir girişim yalnızca bir tarayıcı ve kredi kartıyla dakikalar içinde yüzlerce sanal sunucu açabilir, akşam silip sabah bambaşka bir mimari kurabilir. Korunan şey artık betona gömülü bir kutu değil; tarayıcıdan yönetilen, **kod olarak tanımlanan** ve saniyeler içinde çoğaltılabilen soyut bir altyapıdır.

Bulut, şakadaki gibi yalnızca "başkasının bilgisayarı" değildir: talebe göre ölçeklenen, kullandığın kadar ödenen ve tamamen programlanabilir bir kaynak havuzudur.

## Tanım ve temel özellikler

**Bulut bilişim (cloud computing):** hesaplama, depolama ve ağ gibi kaynakların bir sağlayıcı tarafından internet üzerinden, talep üzerine ve ölçeklenebilir biçimde sunulmasıdır. Donanım sağlayıcınındır; müşteri kiralar ve bir yönetim paneli ya da API ile yönetir. Soyutlama, altyapıyı satın alma ve işletme yükünü müşteriden alır — **güvenlik yükünün tamamını almaz**.

Kitabın saydığı özellikler ve her birinin güvenlik yüzü:

| Özellik                              | Anlamı                                         | Güvenlik sorusu                                       |
| ------------------------------------ | ---------------------------------------------- | ----------------------------------------------------- |
| Talep üzerine, kendi kendine sağlama | İnsan onayı olmadan, bir API çağrısıyla kaynak | Yanlış yapılandırma da saniyeler içinde canlıya çıkar |
| Geniş ağ erişimi                     | Her yerden ulaşılır                            | Saldırgan da her yerden ulaşır                        |
| Çok kiracılılık (multi-tenancy)      | Müşteriler aynı fiziksel donanımı paylaşır     | Komşularla aynı donanım; izolasyon kritik             |
| Esneklik (elasticity)                | Hızla büyüyüp küçülür                          | Envanter ve denetim sürekli değişir                   |
| Ölçülen hizmet                       | Her şey ölçülür ve faturalanır                 | —                                                     |

Kolaylıklar güvenliği yok etmez; **yerini değiştirir ve çoğu zaman görünmez kılar**. Veri merkezinde yanlış ayarlı bir güvenlik duvarını fark etmek için bir cihaza bakmak gerekirdi; bulutta tek bir hatalı erişim politikası tüm veritabanını bir gecede internete açabilir ve "yanan bir sunucu" olmadığı için kimse fark etmeyebilir. Haftanın ana mesajı: **bulut varsayılan olarak ne güvenli ne güvensizdir; güvenliği, onu kullanan ekibin kararlarının toplamıdır.**

## Kısa tarih: zaman paylaşımından buluta

- **1960'lar – zaman paylaşımı (time-sharing):** bina büyüklüğündeki pahalı bir makinenin işlem gücünü birçok kullanıcıya bölüştürmek. Fikir bugünküyle aynıydı, teknoloji henüz olgun değildi.
- **Sanallaştırma (virtualization):** tek fiziksel makineyi, her biri kendi işletim sistemini çalıştıran birçok sanal makineye bölmek; boşta kalan gücü iş yükleri arasında paylaştırmak.
- **Yaygın, hızlı ve ucuz internet:** uzak kaynağı yanı başındaymış gibi kullanmayı mümkün kıldı.
- **2000'lerin ortası:** büyük teknoloji şirketleri kendi dev altyapılarını dışarıya kiralamaya başladı; modern bulut doğdu ve yazılım geliştirmenin varsayılan zemini oldu.

Güvenlik açısından süreklilik şudur: paylaşılan bir kaynağı birden çok kullanıcı arasında güvenle bölüştürme sorunu ("bir kullanıcının işi diğerini nasıl etkilemez, biri diğerinin verisini nasıl görmez?") zaman paylaşımından konteyner ve çok kiracılı bulut izolasyonuna kadar özde aynıdır. Haftada sık geçen **izolasyon** kavramı bu eski sorunun modern cevabıdır (bkz. [yalıtım ve sandbox](topic:sandboxing-isolation)).

## Hizmet modelleri: IaaS, PaaS, SaaS

| Model                                                   | Sağlayıcı ne verir?                                          | Müşteriye ne kalır?                                                                   | Örnek                                                               |
| ------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| **IaaS** (Infrastructure as a Service, Altyapı Hizmeti) | Sanal makine, sanal ağ, sanal disk                           | İşletim sistemi seçimi ve yaması, uygulama, veri — en çok esneklik, en çok sorumluluk | Sanal sunucu kiralamak                                              |
| **PaaS** (Platform as a Service, Platform Hizmeti)      | Donanım + işletim sistemi + çalışma zamanı + platform bakımı | Uygulama kodu ve veri; "sunucuyu yamalamak" senin işin değil                          | Yönetilen veritabanı, kod yükleyip çalıştırdığın uygulama platformu |
| **SaaS** (Software as a Service, Yazılım Hizmeti)       | Çalışır durumda hazır uygulama                               | Neredeyse yalnızca kendi verin ve kullanıcı hesapların                                | Web tabanlı e-posta, belge, müşteri yönetimi uygulaması             |

**Pizza benzetmesi (kitaptaki hâli):** her şeyi kendin yaparsan şirket içi altyapı; hazır hamur ve fırını kiralayıp üstünü kendin dizip pişirirsen IaaS'e benzer; pizzayı hazır alıp kendi fırınında pişirirsen PaaS; restoranda hazır pizza yersen SaaS. Her adımda daha az iş yaparsın ama süreç üzerindeki kontrolün de azalır. Kural: **kontrolün olduğu yer, sorumluluğun da olduğu yerdir.**

## Dağıtım modelleri

Hizmet modelinden ayrı bir eksen, bulutun nerede ve kimin için konumlandığıdır:

- **Genel bulut (public cloud):** büyük bir sağlayıcının kaynakları birçok müşteriye paylaşımlı sunması; en yaygın model.
- **Özel bulut (private cloud):** aynı bulut teknolojilerinin tek kuruma ayrılmış çalıştırılması; genellikle katı düzenleme veya gizlilik gereksinimleri için.
- **Hibrit bulut (hybrid cloud):** bazı iş yükleri kurum içinde, bazıları genel bulutta.
- **Çok bulut (multi-cloud):** birden fazla sağlayıcıyı aynı anda kullanmak.

Güvenlik sonuçları: çok bulut tek sağlayıcıya bağımlılığı azaltır ama her sağlayıcının ayrı kimlik modeli, terminolojisi ve tuzakları olduğu için ekibin bilişsel yükünü ve yanlış yapılandırma riskini artırır. Hibrit yapılarda kurum içi ile bulut arasındaki bağlantı noktaları yeni ve kritik bir saldırı yüzeyidir. Genel kural: **her yeni sınır, korunması gereken yeni bir cephedir**; mimari ne kadar dağıtıksa tutarlı güvenlik duruşu o kadar zordur.

Sonraki adım: hizmet modelinin sorumluluğu nasıl böldüğü — [paylaşılan sorumluluk](topic:cloud-shared-responsibility).

**Ek açıklama (kaynak dışı):** Kitaptaki özellik listesi NIST SP 800-145 tanımındaki beş temel özelliğe karşılık gelir: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service. NIST dağıtım modellerine dördüncü olarak **topluluk bulutunu (community cloud)** da ekler; "çok bulut" ise NIST'in değil sektörün terimidir. Pizza benzetmesinin yaygın sürümünde "pişirmeye hazır pizzayı alıp evde pişirmek" IaaS'e, "eve sipariş" PaaS'e denk düşer; benzetmenin farklı sürümleri vardır, sınavda kitaptaki eşlemeyi esas al.
