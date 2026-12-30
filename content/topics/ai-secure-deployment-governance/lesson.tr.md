## Yeni ilkeler değil, uyarlanmış eski ilkeler

Bir yapay zekâ sistemini güvenle üretime almanın ilkeleri büyük ölçüde dönem boyunca öğrendiğimiz klasik güvenlik ilkelerinin yapay zekâya uyarlanmış hâlidir. Bu süreklilik işin cesaret verici yanıdır.

## Girdi/çıktı süzme ve “yapay zekâ güvenlik duvarı”

Tıpkı bir web uygulamasında olduğu gibi modelin önüne ve arkasına güvenlik katmanları konur:

- **Girdi süzme** (input filtering): kullanıcıdan ve dış kaynaklardan gelen içerik bilinen enjeksiyon kalıplarına ve zararlı desenlere karşı denetlenir; dış içerik (web, belge, e-posta) modele “talimat” olarak değil, açıkça “işlenecek, güvenilmez veri” olarak sunulur.
- **Çıktı süzme** (output filtering): modelin ürettiği metin hassas bilgi sızıntısı ve zararlı içerik açısından taranır; **asla doğrulanmadan çalıştırılmaz**.
- Model ile dış dünya arasına girdiyi ve çıktıyı denetleyen aracı bir katman — “yapay zekâ güvenlik duvarı” ya da **koruma bandı** (guardrail) — koymak giderek standart bir mimari desen hâline gelmektedir.

Akış: `Girdi → Girdi süzgeci → Model → Çıktı süzgeci → Eylem`; riskli eylemde **insan onayı**, tümünün üzerinde **izleme ve günlükleme**.

## Tekrar eden üç ilke

1. **En az yetki:** modele ve ajanlara işini görecek en dar araç ve izin kümesini verin; geri döndürülemez eylemleri kesinlikle sınırlayın; her aracın kendi yetki sınırı olsun ([en az yetki](glossary:least-privilege)).
2. **İnsan onayı:** yüksek riskli, geri döndürülemez ya da maliyetli her eylemi bir insanın açıkça onayladığı bir kontrol noktasına bağlayın; ajanı asla tek başına “tetiği çeken” konuma koymayın.
3. **İzleme ve günlükleme:** istemleri, yanıtları ve eylemleri denetlenebilir biçimde kaydedin; görünürlük olmadan ne bir saldırıyı fark edebilir ne de olaydan sonra ne olduğunu anlayabilirsiniz.

Ek olarak **modeller ve veriler birer tedarik zinciri bileşenidir**: kaynağını doğrulayın, bütünlüğünü kontrol edin, sürümünü izleyin. 10. Haftadaki [SBOM](glossary:software-bill-of-materials) mantığının yapay zekâ için uzantısı **AI-BOM** kavramıdır (bkz. [tedarik zinciri](topic:dependency-supply-chain-log4shell)).

## Yönetişim: NIST AI RMF

ABD standart kurumu NIST’in **2023’te** yayımladığı **Yapay Zekâ Risk Yönetimi Çerçevesi** (AI Risk Management Framework), bu ilkeleri kurumsal dile döken en önemli güncel çerçevedir. Kaynak onu 1. Haftadaki [NIST CSF 2.0](glossary:nist-csf)’ın kardeşi olarak tanıtır. Dört işlevi:

| İşlev   | Türkçe karşılık |
| ------- | --------------- |
| Govern  | Yönetişim       |
| Map     | Bağlamı çıkar   |
| Measure | Riski ölç       |
| Manage  | Riski yönet     |

- Özü: yapay zekâyı güvenilir kılmak yalnızca teknik bir mesele değil, **tüm yaşam döngüsü boyunca sürdürülen bir yönetişim disiplinidir**.
- **2024’te** eklenen **üretken yapay zekâ profili**, dil modeli risklerine özel rehberlik getirir.
- “Güvenilir yapay zekâ”, geçerlilik, güvenilirlik, güvenlik, hesap verebilirlik, açıklanabilirlik, gizlilik ve adalet gibi özelliklerin birlikte dengelenmesini gerektirir.

## MITRE ATLAS ve EU AI Act

- **NIST AI RMF** “ne yönetmeliyim?” sorusuna kurumsal bir çatı sunar.
- **MITRE ATLAS** “hangi somut saldırılara karşı?” sorusunu yanıtlar: gerçek dünyada gözlemlenmiş **çekişmeli makine öğrenmesi taktik ve tekniklerinin bilgi tabanıdır**; çekişmeli örnek, zehirleme, model çalma, istem enjeksiyonu gibi saldırıların çoğuna karşılık gelen kayıtlar içerir.
- **EU AI Act (2024):** Avrupa Birliği Yapay Zekâ Yasası, sistemleri **risk düzeylerine göre sınıflandırır** ve yüksek riskli sistemlere **sağlamlık, şeffaflık ve insan gözetimi** yükümlülükleri getirerek teknik ilkelerin bir kısmını yasal zorunluluğa çevirmeye başlar (bkz. [yönetişim ve hukuk](topic:security-governance-ethics-law)).

**Ek açıklama (kaynak dışı):** NIST AI RMF 1.0 Ocak 2023’te, NIST CSF 2.0 ise Şubat 2024’te yayımlandı; “kardeş” benzetmesi ikisinin aynı kurumdan gelen, işlevlere dayalı risk çerçeveleri olmasını anlatır. Üretken YZ profili NIST AI 600-1 (Temmuz 2024) belgesidir. EU AI Act Ağustos 2024’te yürürlüğe girmiş, yükümlülükleri ise aşamalı olarak (2025–2027) uygulanmaya başlamıştır.

## Güvenli dağıtım kontrol listesi

| Alan            | Sorulacak soru                                                                              |
| --------------- | ------------------------------------------------------------------------------------------- |
| Girdi           | Dış içerik “güvenilmez veri” olarak mı işleniyor, “talimat” olarak mı? Spotlighting var mı? |
| Çıktı           | Çıktı çalıştırılmadan/gösterilmeden önce süzülüp doğrulanıyor mu (kaçış/izin listesi)?      |
| Yetki           | Ajanın araçları en az yetkiye uyuyor mu? Geri döndürülemez eylem sınırlı mı?                |
| İnsan onayı     | Riskli eylemler bir insan kontrol noktasına bağlı mı?                                       |
| İzleme          | İstemler, yanıtlar ve eylemler denetlenebilir biçimde kaydediliyor mu?                      |
| Tedarik zinciri | Model ve veri kaynağı doğrulandı mı? Sürüm, imza ve bütünlük izleniyor mu (AI-BOM)?         |
| Gizlilik        | RAG’de yetki arama aşamasında mı uygulanıyor? Sızıntı test edildi mi? DP gerekli mi?        |
| Yalıtım         | Güvenilmez içeriği işleyen model ayrıcalıklı eylemlerden yalıtıldı mı (çift-model)?         |
| Kırmızı takım   | Sistem istem enjeksiyonu, jailbreak ve çekişmeli örnek için bilinçli olarak sınandı mı?     |
| Çerçeve         | NIST AI RMF / MITRE ATLAS ile eşleştirildi mi? EU AI Act kapsamı değerlendirildi mi?        |

İlgili konular: [katmanlı savunma](topic:ai-llm-layered-defenses-output-agency), [RAG ve ajan güvenliği](topic:ai-rag-agent-security).

## Kısa kronoloji

Çekişmeli makine öğrenmesi sanılandan eskidir: spam filtrelerini atlatmaya çalışan saldırganlar 2000’lerin başında istatistiksel modelleri kandırma sorununu ortaya koymuştu. Modern hâli derin öğrenmenin yükselişiyle şekillendi.

| Dönem     | Gelişme                                                                                 |
| --------- | --------------------------------------------------------------------------------------- |
| 2004–2012 | Spam filtrelerine karşı çekişmeli örnekler; alanın erken kuramı                         |
| 2013–2015 | Derin ağlarda çekişmeli örnekler (Szegedy 2013); Goodfellow: FGSM ve GAN                |
| 2016–2017 | Model çalma / tersine çevirme / üyelik çıkarımı; sohbet botu zehirlenmesi; PGD, BadNets |
| 2018–2019 | Fiziksel çekişmeli örnekler (yol işareti); Neural Cleanse; sertifikalı savunmalar       |
| 2023      | NIST AI RMF; OWASP LLM Top 10’un ilk sürümü; istem enjeksiyonu gündeme oturur           |
| 2024–2026 | Ajanlar, dolaylı enjeksiyon ve deepfake dolandırıcılığı; EU AI Act; OWASP LLM 2025      |

Ders: **her yeni yetenek dalgası yeni bir saldırı sınıfı getirdi** — derin öğrenme çekişmeli örnekleri, öğrenen sistemler zehirlemeyi, büyük dil modelleri istem enjeksiyonunu, ajanlar dolaylı enjeksiyonun yıkıcı hâlini. Yapay zekâ daha çok yetki ve özerklik kazandıkça güvenlik mühendisinin sorumluluğu azalmayacak, artacaktır.

**Ek açıklama (kaynak dışı):** Kronolojideki tarihler yaklaşık dönemlerdir; örneğin model tersine çevirme ilk kez 2015’te (Fredrikson vd.), FGSM ve GAN makaleleri 2014’te yayımlandı. Sınavda dönem sırası ve “yetenek → yeni saldırı sınıfı” örüntüsü önemlidir.
