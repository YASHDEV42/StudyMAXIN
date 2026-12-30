## Karmaşayı yönetmek

Bulut ayak izi büyüdükçe — birçok hesap, binlerce kaynak, sürekli değişen yapılandırmalar — hiçbir insan ekibi tüm yüzeyi elle takip edemez. IAM, ağ, konteyner ve tedarik zinciri kontrolleri tek tek doğru olsa bile, binlerce kaynak üzerinde **sürekli** doğru kaldıklarından nasıl emin olunur? Bu soru için tamamlayıcı araç sınıfları doğdu.

## CSPM ve CWPP

| Araç | Açılım                                                              | Odak               | Yanıtladığı soru                 |
| ---- | ------------------------------------------------------------------- | ------------------ | -------------------------------- |
| CSPM | Cloud Security Posture Management (Bulut Güvenlik Duruşu Yönetimi)  | Yapılandırma       | "Ortam doğru mu kurulmuş?"       |
| CWPP | Cloud Workload Protection Platform (Bulut İş Yükü Koruma Platformu) | Çalışan iş yükleri | "Çalışan iş yükleri güvende mi?" |

- **CSPM:** bulut yapılandırmalarını sürekli tarar; açık kovalar, aşırı geniş izinler, şifrelenmemiş veri, internete açık yönetim portları gibi yanlış yapılandırmaları otomatik tespit eder, raporlar ve çoğu zaman düzeltme önerir. Haftanın başındaki "sessiz salgının" (yanlış yapılandırma) panzehiridir: kova yanlışlıkla açıldığında birinin fark etmesini beklemek yerine dakikalar içinde uyarı üretir.
- **CWPP:** odağı yapılandırmadan çalışan iş yüklerine (sanal makineler, konteynerler) kaydırır ve onları **çalışma zamanında** korur: beklenmedik süreçler, bilinen açıkların sömürülmesi, anormal ağ davranışı.

**CNAPP** (Cloud-Native Application Protection Platform): son yıllarda bu yetenekler tek çatı altında birleşme eğilimindedir; amaç **koddan buluta ve çalışma zamanına** tüm yaşam döngüsünü tek bütünsel görünümle kapsamaktır. Çatı altında üç soru birleşir: yapılandırma doğru mu (CSPM), iş yükleri güvende mi (CWPP), yetkiler aşırı mı (kimlik/izin analizi).

Bir güvenlik operasyon merkezi ([SOC](glossary:security-operations-center)) binlerce kaynağın duruşunu elle izleyemez; CSPM, CWPP ve CNAPP bu izlemeyi otomatikleştirip insan hızından **makine hızına** taşır.

## Denetim günlükleri: bulutta neyin olduğunu bilmek

Tüm bu araçların altında çoğu zaman hafife alınan temel: [denetim günlükleri](glossary:audit-log) (audit logs). Bulutta neredeyse her eylem — kaynak oluşturma/silme, izin değiştirme, sır okuma — merkezî bir **yönetim düzleminden** geçtiği için ilke olarak eksiksiz kaydedilebilir. "Kim, ne zaman, hangi kaynakta, ne yaptı?" sorusu tek sorguyla yanıtlanabilir; bu geleneksel ortamlara göre büyük avantajdır.

Ama avantaj yalnızca **günlükleme açıksa ve kayıtlar saklanıp izleniyorsa** gerçektir. Birçok bulut hizmeti denetim günlüklerini varsayılan olarak **kapalı ya da kısa süreli** tutar; müşteri bunları açık, değiştirilemez ve yeterince uzun saklanır yapmazsa olay anında hiçbir iz kalmaz (paylaşılan sorumluluktaki boşluk).

Günlüklerin değeri iki aşamada ortaya çıkar:

1. **Olay sırasında — tespit:** anormal davranışlar otomatik uyarılara bağlanır. Örnekler: bir kimliğin aniden yüzlerce kaynağı listelemesi, alışılmadık coğrafyadan yönetim işlemleri, **günlüklemenin aniden kapatılması**.
2. **Olay sonrasında — adli analiz:** saldırganın hangi kimlikle girdiği, hangi adımları attığı, hangi verilere dokunduğu geriye dönük yeniden kurulur; hasarı sınırlamak ve aynı açığın tekrar sömürülmesini önlemek için hayatidir.

Olgun ekiplerin üç uygulaması:

- Günlükleri ayrı, **yazılabilir-ama-silinemez** bir depoda tutmak (saldırgan izini silemesin)
- Merkezî bir güvenlik izleme sistemine akıtmak
- Üzerinde **otomatik tespit kuralları** çalıştırmak

Akılda kalacak cümle: **göremediğin saldırıyı durduramazsın**; bulutta görmek, günlüklemeyi bilinçli olarak açıp korumakla başlar. (Tespit ve müdahale döngüsü 13. haftada ayrıntılanır.)

## SASE ve sıfır güven

**SASE** (Secure Access Service Edge), ağ ile güvenliğin bulut çağındaki yakınsamasını tanımlar.

- Eskiden tüm trafiği şirket merkezindeki bir güvenlik duvarından geçirmek mantıklıydı; bugün ne kullanıcılar ne uygulamalar orada — kullanıcılar her yerden, her cihazdan bulut hizmetlerine erişiyor.
- SASE, **ağ hizmetleriyle güvenlik hizmetlerini** bulut tabanlı, **kullanıcının yakınında** konumlanmış tek bir katmanda birleştirir.
- Bunu [sıfır güven](topic:zero-trust-architecture) ile harmanlar: erişim, kullanıcının **ağdaki konumuna göre değil**, her istekte yeniden doğrulanan **kimliğine, cihaz durumuna ve bağlamına** göre verilir.

SASE, haftanın konularını (bulut, kimlik, sıfır güven) kurumsal ağ mimarisi düzeyinde birleştiren güncel bir çerçevedir ve bulut güvenliğinin olgunluğunun işaretidir; 13. ve 14. haftalarda güvenlik operasyonları ve yönetişim bağlamında yeniden ele alınır.

**Ek açıklama (kaynak dışı):** SASE terimi 2019'da Gartner tarafından ortaya atılmıştır; tipik bileşenleri SD-WAN ile güvenli web ağ geçidi (SWG), CASB, hizmet olarak güvenlik duvarı (FWaaS) ve sıfır güven ağ erişimidir (ZTNA). Kitap bu ayrıntılara girmez.
