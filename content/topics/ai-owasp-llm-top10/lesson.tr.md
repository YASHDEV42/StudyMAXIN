## Neden ayrı bir “ilk on” listesi?

Haftanın ilk yarısındaki saldırılar (çekişmeli örnek, zehirleme, model çalma…) çoğunlukla sınıflandırma modellerini hedefler. Büyük dil modelleri (LLM) ise kendine özgü yeni bir saldırı yüzeyi getirir. Bu yüzden OWASP, 2023’ten bu yana yalnızca dil modeli uygulamalarına ayrılmış bir risk listesi yayımlar ve onu düzenli olarak günceller. Kaynak, listenin 2025 sürümünü temel alır.

## Kök neden: talimat ile veri arasında sınır yok

Listenin tamamını anlamak için tek bir gerçek yeter: **dil modeli için talimat ile veri arasında katı bir sınır yoktur.**

- Klasik bir programda kod ve veri ayrıdır; işlemci veri bölgesindeki baytları komut olarak çalıştırmaz (8. Haftadaki bellek güvenliği önlemleri, ör. DEP/NX).
- Dil modeli ise sistemin gizli talimatını da, kullanıcının yapıştırdığı belgeyi de **aynı metin akışı** olarak okur ve hepsine uymaya meyleder.
- Model için “bunu yap” cümlesi, kaynağı ne olursa olsun bir talimat gibi görünür.

Bu tek zayıflık listenin birinci sırasındaki riski, [istem enjeksiyonunu](topic:ai-llm-prompt-injection), doğurur ve dolaylı olarak diğer risklerin çoğunu tetikler.

## OWASP LLM Top 10 (2025)

| Kod   | Risk                           | Kısa açıklama                                                                    |
| ----- | ------------------------------ | -------------------------------------------------------------------------------- |
| LLM01 | İstem Enjeksiyonu              | Girdideki/dış içerikteki metin modelin talimatlarını ele geçirir; en kritik risk |
| LLM02 | Hassas Bilgi İfşası            | Sistem istemi, eğitim verisi veya kullanıcı verisinin çıktıya sızması            |
| LLM03 | Tedarik Zinciri                | Üçüncü taraf model, veri kümesi ve eklentilerin güvenilmezliği                   |
| LLM04 | Veri ve Model Zehirleme        | Eğitim / ince ayar / gömme verisinin bozulması, arka kapı                        |
| LLM05 | Uygunsuz Çıktı İşleme          | Model çıktısına körü körüne güvenip çalıştırmak (XSS, SQLi, RCE)                 |
| LLM06 | Aşırı Yetki (Excessive Agency) | Modele/ajana gereğinden fazla araç, izin ve özerklik vermek                      |
| LLM07 | Sistem İstemi Sızıntısı        | Sistem istemine gömülen sırların açığa çıkması                                   |
| LLM08 | Vektör ve Gömme Zayıflıkları   | RAG’de gömme/vektör veritabanı yoluyla enjeksiyon ve yetki sızıntısı             |
| LLM09 | Yanlış Bilgi (Misinformation)  | Halüsinasyon; güvenle sunulan yanlış veya uydurma çıktı                          |
| LLM10 | Sınırsız Tüketim               | Denetimsiz sorguyla kaynak/maliyet tüketimi, hizmet reddi (DoS)                  |

## Listeyi üç kümede düşünmek

Ezberlemek yerine riskleri nerede ortaya çıktıklarına göre gruplamak daha kalıcıdır:

| Küme          | Riskler                                                                                                   |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| Girdi tarafı  | LLM01 istem enjeksiyonu (doğrudan/dolaylı), LLM04 zehirleme, LLM08 vektör/gömme zayıflıkları              |
| Çıktı tarafı  | LLM02 hassas bilgi ifşası, LLM07 sistem istemi sızıntısı, LLM05 uygunsuz çıktı işleme, LLM09 yanlış bilgi |
| Sistem tarafı | LLM06 aşırı yetki, LLM03 tedarik zinciri, LLM10 sınırsız tüketim                                          |

## 2025 sürümünde öne çıkan değişiklikler

Kaynağa göre önceki sürüme kıyasla en dikkat çekici değişiklikler:

- **Sistem istemi sızıntısı (LLM07)** ayrı bir madde olarak eklendi.
- Ajanların ve RAG’in yaygınlaşmasıyla **aşırı yetki (LLM06)** ve **vektör/gömme riskleri (LLM08)** listede daha görünür bir yer edindi.

**Ek açıklama (kaynak dışı):** OWASP’ın 2023 (v1.1) listesiyle karşılaştırıldığında LLM08 “Vektör ve Gömme Zayıflıkları” ve LLM09 “Yanlış Bilgi” de 2025’te yeni maddelerdir (yanlış bilgi, eski “aşırı güven / overreliance” maddesinin yerini aldı). “Sınırsız Tüketim”, eski “Model Hizmet Reddi” maddesini genişletir; eski “Güvensiz Eklenti Tasarımı” ve “Model Çalma” maddeleri ayrı madde olmaktan çıkıp başka maddelere dağıtıldı. Aşırı yetki 2023’te LLM08 iken 2025’te LLM06’ya yükseldi. Kaynaktaki on maddelik 2025 listesi OWASP’ın resmî listesiyle sıra ve adlar bakımından uyumludur.

## Neden önemli?

Bu kök neden, klasik [SQL enjeksiyonu](topic:sql-injection) ile aynı aileden bir soruna işaret eder: veri olarak gelmesi beklenen alana komut kaçırmak. Fark şudur: SQL’de kod ve veriyi parametreli sorgularla kesin olarak ayırabiliyoruz; dil modelinde böyle temiz bir ayrım bugün yoktur. Bu yüzden LLM riskleri tek bir yama ile değil, [katmanlı savunma](topic:ai-llm-layered-defenses-output-agency) ile azaltılır.
