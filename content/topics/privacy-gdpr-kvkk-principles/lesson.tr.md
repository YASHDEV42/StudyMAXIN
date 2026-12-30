## Mahremiyetin hukuki çerçevesi

Mahremiyet yalnızca mühendislik ya da etik meselesi değildir; güçlü bir hukuki çerçevesi vardır.

- **GDPR** (General Data Protection Regulation, Genel Veri Koruma Tüzüğü): Avrupa Birliği, **2018**'de yürürlüğe girdi; alanın küresel referansı oldu ve dünyadaki düzenlemeleri etkiledi.
- **KVKK**: Türkiye'de **6698 sayılı Kişisel Verilerin Korunması Kanunu**; denetleyicisi **Kişisel Verileri Koruma Kurumu**.

İki düzenleme büyük ölçüde benzer ilkelere dayanır. Bir yazılımcı veya güvenlik uzmanı için bu ilkeleri bilmek seçenek değil gerekliliktir, çünkü ihlaller ciddi **idari para cezalarıyla** sonuçlanabilir. KVKK ve etik/hukuk çerçevesinin genel tanıtımı için bkz. [güvenlik yönetişimi, etik ve hukuk](topic:security-governance-ethics-law).

## Temel ilkeler

Her ilke doğrudan bir mühendislik kararına dönüşür.

| İlke                         | Ne anlama gelir?                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------- |
| Hukuka uygunluk ve açık rıza | Veri ancak geçerli bir hukuki sebep (rıza, sözleşme, yasal yükümlülük) varsa işlenir. |
| Amaçla sınırlılık            | Veri yalnızca toplanma amacı için kullanılır; sonradan başka amaca kaydırılamaz.      |
| Veri minimizasyonu           | Amaç için gereğinden fazla veri toplanamaz.                                           |
| Saklama sınırı               | Veri gerektiğinden uzun tutulmaz; işi biten veri silinir.                             |
| Doğruluk                     | Veri güncel ve doğru tutulur.                                                         |
| Bütünlük ve gizlilik         | Uygun güvenlik önlemleriyle korunur.                                                  |
| Hesap verebilirlik           | İşleyen taraf ilkelere uyduğunu kanıtlayabilmelidir.                                  |

**En somut ilke: veri minimizasyonu.** Tipik ihlaller: bülten aboneliği için kimlik numarası istemek; bir mobil oyunun rehbere ve konuma erişmek istemesi. Bu ilke aynı zamanda en güçlü güvenlik stratejilerinden biridir: **var olmayan veri çalınamaz** (saldırı yüzeyi küçülür).

## İlgili kişinin hakları

Verisi işlenen kişiye (**ilgili kişi** / veri sahibi) somut haklar tanınır. Sistem tasarımcısı bu hakları **teknik olarak karşılayabilen** bir mimari kurmakla yükümlüdür; örneğin silme hakkını yerine getirmek için verinin nerede tutulduğunu bilmek gerekir.

| Hak                    | Ne anlama gelir?                                                |
| ---------------------- | --------------------------------------------------------------- |
| Bilgi talep etme       | Hakkında hangi verinin, neden işlendiğini öğrenme.              |
| Erişim ve kopya        | İşlenen kişisel verinin kopyasını isteme.                       |
| Düzeltme               | Eksik veya yanlış verinin düzeltilmesini isteme.                |
| Silme ("unutulma")     | Belirli koşullarda verinin silinmesini isteme.                  |
| İşlemeye itiraz        | Belirli işleme faaliyetlerine karşı çıkma.                      |
| Veri taşınabilirliği   | Verisini yapılandırılmış biçimde alıp başka yere taşıma.        |
| Otomatik karara itiraz | Yalnızca otomatik işlemeye dayalı önemli kararlara karşı çıkma. |

## Tasarımdan ve varsayılandan gizlilik

Düzenlemeler iki tasarım ilkesini **yasal zorunluluğa** dönüştürür:

- **Tasarımdan gizlilik (privacy by design):** mahremiyet sonradan eklenen bir yama değil, en baştan mimarinin parçasıdır; tıpkı güvenliğin "sonradan eklenen özellik" olmaması gibi (1. hafta).
- **Varsayılandan gizlilik (privacy by default):** kullanıcı hiçbir şey yapmasa bile en mahremiyet‑dostu ayarlar **varsayılan** olmalıdır; gizlilik kullanıcının arayıp açması gereken bir seçenek değil, kutudan çıktığı gibi açıktır. Bkz. [güvenlik tasarım ilkeleri](topic:security-design-principles) ve [güvenli varsayılanlar](glossary:secure-defaults).

**İhlal bildirimi:** ciddi bir [veri ihlali](glossary:personal-data-breach) olduğunda denetim otoritesine ve gerektiğinde ilgili kişilere **zamanında** bildirim zorunludur. İhlali gizlemek, ihlalin kendisinden daha ağır sonuç doğurabilir.

## İlkeler ve teknik araçlar

Bu ilkeler veri minimizasyonu ve şeffaflıkla birleşince mahremiyeti somut bir mühendislik gereksinimine dönüştürür. Kaynak, haftanın teknik konularıyla şu bağı kurar:

- E2EE → **bütünlük ve gizlilik** ilkesini,
- veri minimizasyonu → **saklama sınırı**nı,
- [diferansiyel gizlilik](topic:privacy-differential-privacy-homomorphic) → **amaçla sınırlılığı** teknik olarak gerçekleştirir.

Kaynak ayrıca lab bölümünde bir web formunun verilerinin bu ilkelerle değerlendirileceğini ve bir "veri minimizasyonu kontrol listesi" uygulanacağını belirtir.

## Çözümlü alıştırmalar

**9.1 — İlkeyi uygula.** Hava durumu uygulaması kayıtta ad, e‑posta, telefon, tam adres, doğum tarihi ve rehber erişimi istiyor. Hangi ilke ihlal ediliyor, nasıl düzeltilir?
**Çözüm:** **Veri minimizasyonu** ihlal ediliyor. Hava durumu için yalnızca konum (hatta yaklaşık konum/şehir) yeterlidir; telefon, adres, doğum tarihi, rehber amaçla ilgisizdir. Düzeltme: yalnızca yaklaşık konumu iste, gerisini kaldır; **varsayılandan gizlilik** gereği konum paylaşımını "yalnızca kullanırken" ve isteğe bağlı yap. Hem yasaya uyulur hem çalınabilecek veri (saldırı yüzeyi) küçülür.

**9.2 — Hakkı mimariye çevir.** Sosyal uygulama "silme (unutulma)" hakkını sunmak istiyor. Hangi tasarım kararları gerekir?
**Çözüm:** Silme ancak verinin nerede olduğu biliniyorsa yapılabilir:

1. kişisel veri **envanteri ve akışının** belgelenmesi (hangi tablo, hangi yedek, hangi üçüncü taraf işleyici);
2. **yedeklerde ve loglarda** da silmeyi mümkün kılan saklama/rotasyon politikası;
3. silme işleminin **tek çağrıyla** tüm bu yerlere yayılabildiği bir mekanizma.

Veri minimizasyonu işi kolaylaştırır: hiç toplanmamış veriyi silmek gerekmez.

**Ek açıklama (kaynak dışı):** (1) Tablodaki ilk ilke GDPR'da "hukuka uygunluk, adalet ve şeffaflık" adını taşır; rıza işleme şartlarından yalnızca biridir, her işleme için açık rıza gerekmez. (2) GDPR, ihlalin farkına varıldıktan sonra denetim otoritesine **72 saat** içinde bildirim ister; Kişisel Verileri Koruma Kurulu da "en kısa sürede ve en geç 72 saat" kuralını benimsemiştir. GDPR'da idari para cezası 20 milyon avroya veya küresel yıllık cironun %4'üne kadar çıkabilir. (3) Kaynağın hak tablosu iki düzenlemenin ortak bir özetidir: örneğin veri taşınabilirliği GDPR'da açıkça düzenlenir, KVKK'nın 11. maddesinde ise ayrı bir hak olarak sayılmaz; KVKK buna karşılık verinin aktarıldığı üçüncü kişileri bilme ve zararın giderilmesini talep etme haklarını sayar. (4) Kaynağın "veri minimizasyonu saklama sınırını, diferansiyel gizlilik amaçla sınırlılığı gerçekleştirir" eşlemesi gevşek bir eşlemedir; minimizasyon ve saklama sınırı ayrı ilkelerdir, diferansiyel gizlilik ise en çok minimizasyon ve gizlilik ilkelerine hizmet eder.
