## İlişkinin ikinci yönü

Yapay zekâ yalnızca saldırganın değil, savunanın da elindeki güçtür. Modern güvenliğin ölçeği insan gücünün tek başına baş edebileceğinin çok ötesindedir; savunma yönü en az saldırı yönü kadar önemlidir.

## 1. Anomali tespiti: en olgun kullanım

Bir kurum günde milyarlarca günlük satırı, ağ akışı ve süreç olayı üretir; tek bir saldırının ince izini bu denizde insan gözüyle aramak imkânsızdır. Yapay zekânın savunmadaki ilk ve en olgun kullanımı **anomali tespitidir** (İng. _anomaly detection_):

- Genellikle **gözetimsiz öğrenmeye** dayanır; etiket gerekmez.
- Model bir sistemin ya da kullanıcının **“normal”** davranışını öğrenir.
- Normalden sapmaları işaretler: alışılmadık saatte erişim, olağandışı veri transferi hacmi, daha önce hiç görülmemiş süreç zinciri.

Kaynaktaki örnek (Kod 12.20) scikit-learn’ün `IsolationForest` sınıfını kullanır:

```python
from sklearn.ensemble import IsolationForest
# Yalnızca NORMAL kabul edilen geçmiş davranışla eğit (etiket gerekmez)
dedektor = IsolationForest(contamination=0.01, random_state=0)
dedektor.fit(normal_gunluk_ozellikleri)   # ör. [giris_saati, veri_hacmi, ...]

def olayi_degerlendir(olay_ozellikleri):
    skor = dedektor.decision_function([olay_ozellikleri])[0]
    if dedektor.predict([olay_ozellikleri])[0] == -1:
        return uyari_uret(olay_ozellikleri, skor)   # anomali: normalden sapma
    return None
```

`predict` çıktısı `-1` ise olay anomali sayılır. Gücü şuradan gelir: model bir **imza** değil bir **normallik modeli** kurar; saldırı çoğu zaman anormal olduğundan, imza tabanlı klasik sistemlerin (ör. imza tabanlı antivirüs, bkz. [IDS/IPS](topic:intrusion-detection-prevention)) yakalayamadığı, **daha önce görülmemiş** saldırıları yakalama potansiyeli vardır.

## 2. SOC yardımcıları (copilot)

[Güvenlik operasyon merkezlerinde (SOC)](glossary:security-operations-center) analistlerin yanında çalışan dil modeli tabanlı yardımcılar. 2024’ten itibaren büyük güvenlik ürünleri şunları yapan yardımcılar sunmaya başladı:

- bir uyarıyı sade dille özetlemek,
- ilgili günlükleri toplayıp bağlamlandırmak,
- soruşturma için sorgu önermek.

Deneyimli analist kıtlığı çeken bu alanda tekrarlayan işi otomatikleştirir, insanı asıl kararlara odaklar ve bir olayı anlamlandırma süresini kısaltabilir.

**Dikkat:** SOC yardımcısının kendisi de bir dil modeli uygulamasıdır; işlediği günlükler dış içerik olduğundan [dolaylı istem enjeksiyonuna](topic:ai-llm-prompt-injection) açıktır. Saldırganın kendi kaydına gizlediği bir talimat analistin yardımcısını kandırabilir.

## 3. Kötücül yazılım sınıflandırma

Bir dosyanın davranışını ve yapısını inceleyip zararlı/zararsız etiketleyen modeller (9. Hafta). Tek tek imzaları değil **örüntüyü** öğrendikleri için imza tabanlı yaklaşımların kaçırdığı **yeni türevleri** yakalayabilirler.

## Sınırlar: neden yapay zekâ son söz olamaz?

| Sınır                                   | Açıklama                                                                                                                                                                                                            |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Yanlış pozitif / yanlış negatif dengesi | Çok hassas ayar → meşru ama alışılmadık davranış saldırı sanılır, **uyarı yorgunluğu** (alert fatigue) gerçek tehdidi kaçırtır. Çok gevşek ayar → gerçek saldırılar kaçar.                                          |
| Taban oran yanılgısı                    | Gerçek saldırılar çok seyrek olduğundan %99 doğrulukta bir dedektör bile milyonlarca olayda o kadar çok yanlış alarm üretir ki her alarmın gerçek olma olasılığı düşük kalır.                                       |
| Savunma aracı da bir YZ sistemidir      | Kötücül yazılım sınıflandırıcı **çekişmeli örneklerle** kandırılabilir; anomali modelinin eğitim verisi **zehirlenirse** saldırgan kendi davranışını yavaş yavaş “normal” diye öğretebilir (“kaynatma” benzetmesi). |
| Açıklanabilirlik eksikliği              | Model “şüpheli” dediğinde nedenini her zaman gerekçelendiremez; gerekçesiz uyarıyla bir çalışanı suçlamak ya da sistemi kapatmak ciddi sonuç doğurur.                                                               |

**Ek açıklama (kaynak dışı) — taban oran hesabı:** 1.000.000 olayın yalnız 10’u gerçek saldırı olsun. Dedektör saldırıların %99’unu yakalasın ve normal olayların %1’ine yanlışlıkla alarm versin. Doğru alarm ≈ 0,99 × 10 = 9,9; yanlış alarm ≈ 0,01 × 999.990 ≈ 10.000. Bir alarmın gerçek saldırı olma olasılığı ≈ 9,9 / (9,9 + 10.000) ≈ **%0,1**. Yani “%99 doğru” bir dedektörde alarmların yaklaşık binde biri gerçektir.

## Doğru konumlandırma: insan döngüde

Kaynağın önerisi: YZ destekli güvenlik aracını **deneyimli ama bazen yanılan bir stajyer** gibi düşün. Hız ve kapsam sunar, dikkati doğru yere çeker; ama kritik kararı deneyimli bir insan doğrulamalıdır. Yapay zekâ analistin **yerine geçmek için değil, onu güçlendirmek için** kullanılır. Bu, **insan döngüde** (İng. _human-in-the-loop_) ilkesinin savunma tarafındaki karşılığıdır.
