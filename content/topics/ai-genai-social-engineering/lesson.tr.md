## İlişkinin “saldırganın silahı” yönü

Yapay zekânın güvenliğe etkisi yalnızca modelleri hedef alan saldırılarla sınırlı değildir. Üretken yapay zekâ, klasik saldırıların **ölçeğini ve ikna gücünü** kökten değiştirdi. Bu bölüm, yapay zekânın saldırganın elinde nasıl bir araç olduğuna bakar.

## Ölçeklenen ve kişiselleşen oltalama

1. ve 9. Haftalarda [sosyal mühendisliğin](glossary:social-engineering) en pahalı güvenlik duvarını bile aşan insan zayıflığını sömürdüğünü gördük. Üretken yapay zekâ bu saldırıyı **ucuzlattı, hızlandırdı ve kişiselleştirdi**.

- Eskiden bir [oltalama](glossary:phishing) e-postasını dilbilgisi hatalarından, garip ifadelerden, kültüre uymayan tonundan tanıyabiliyorduk; farkındalık eğitimlerinin çoğu bu “işaretleri tanı” sezgisine dayanıyordu.
- Bugün bir dil modeli; kusursuz, akıcı, hedefin diline ve kültürüne uyan, hatta hedefin sosyal medya paylaşımlarından derlenen ayrıntılarla kişiselleştirilmiş metinleri saniyeler içinde ve **binlerce farklı varyasyonla** üretebilir.
- Sonuç: “kötü yazılmış e-postayı tanı” sezgisi büyük ölçüde işe yaramaz hâle geldi.

Savunma artık içeriğin diline değil, **isteğin doğasına ve bağlamına** bakmayı öğretmelidir: “Bu kişi neden benden aciliyetle para ya da parola istiyor?”

## Deepfake: ses ve yüz artık kanıt değil

Deepfake, üretken yapay zekânın en ürkütücü kötüye kullanımıdır:

- Bir kişinin sesini birkaç saniyelik örnekten klonlamak ya da yüzünü canlı görüntülü görüşmede taklit etmek artık geniş kitlelerin erişebileceği kadar kolaydır.
- Kaynağa göre 2024–2025’te dolandırıcıların üst düzey yöneticinin sesini veya görüntüsünü taklit edip çalışanları **acil para transferine** ikna ettiği vakalar bildirildi.
- Bir çalışanın “patronunun” sesini telefonda tanıması ya da video toplantıda “yöneticilerini” görmesi artık **kimlik kanıtı değildir**.

Bu durum, kimlik doğrulamanın (4. Hafta) neden **sahip olunan ve çoklu faktörlere** dayanması gerektiğini ve riskli işlemler için **önceden kararlaştırılmış geri arama** ile doğrulama kanallarının önemini yeniden gösterir (bkz. [çok faktörlü kimlik doğrulama](topic:multi-factor-authentication)).

## Güvenilirliğin temeli sarsılıyor

Onlarca yıl boyunca bir ses, bir yüz ya da akıcı ve tutarlı bir metin, karşımızdakinin gerçekliğine dair güçlü kanıt sayıldı. Üretken yapay zekâ bu varsayımı geçersiz kıldı. Savunmanın yanıtı:

- **Kültürel/süreçsel:** “tanıdık bir sesin talimatı” gibi **tek kanallı güvenlere** dayanan süreçler, **birden çok bağımsız kanaldan doğrulama** gerektiren süreçlerle değiştirilmelidir.
- **Teknik:** içerik kaynağını doğrulayan standartlar. Örnek: **C2PA** (Content Credentials) bir görüntünün/videonun kaynağını ve düzenleme geçmişini kriptografik olarak imzalayan bir **köken** (provenance) altyapısıdır — 2. ve 3. Haftadaki [dijital imza](topic:digital-signatures) mantığının medya kimliğine uygulanması.
- **Çekirdek ilke:** kritik ve geri döndürülemez bir işlemi **tek bir kanaldan gelen tek bir “kanıta”** dayandırma.

**Ek açıklama (kaynak dışı):** C2PA (Coalition for Content Provenance and Authenticity) standardı geliştiren kuruluşun adıdır; “Content Credentials” ise bu standardın kullanıcıya gösterilen etiket/marka adıdır. Köken imzası “bu içerik şu araçla, şu tarihte üretildi/düzenlendi” bilgisini doğrular; imzası olmayan ya da imzası silinmiş bir içeriğin sahte olduğunu tek başına kanıtlamaz.

## Saldırganın yeni verimliliği

Üretken yapay zekâ saldırının diğer aşamalarını da hızlandırır:

- Keşif aşamasında toplanan dağınık bilgiyi düzenleme,
- hedef hakkında ikna edici bir **bahane** ([pretexting](glossary:pretexting)) kurgulama,
- belirli görevlerde kod yazımına yardım.

Bu, **“saldırının demokratikleşmesi”** denen eğilimi besler: daha az becerili aktörler, eskiden uzmanlık gerektiren işleri bir asistanla yapabilir.

**Slopsquatting (2024–2025):** kod üreten modeller bazen **var olmayan paket adları uydurur**. Saldırganlar sık uydurulan bu adları önceden paket depolarına zararlı paket olarak yükler; modele güvenip paketi kuran geliştiriciler hedef olur. Bu, yeni bir tedarik zinciri riskidir ([typosquatting](glossary:typosquatting) ile akrabadır; bkz. [bağımlılık tedarik zinciri](topic:dependency-supply-chain-log4shell)).

Sonuç karamsar değil gerçekçidir: saldırının maliyeti düştükçe savunmanın da **ölçeklenmesi, otomatikleşmesi ve akıllanması** gerekir. Bu da bizi ilişkinin ikinci yönüne, [savunma için yapay zekâya](topic:ai-for-defense-power-limits) götürür.
