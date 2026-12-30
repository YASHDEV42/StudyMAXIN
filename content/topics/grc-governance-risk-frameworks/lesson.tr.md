> Bu hafta sınav kapsamı dışında olabilir; kısa özet.

## Yönetişim ve GRC

**Yönetim** işlerin nasıl yapıldığıyla, **yönetişim** neyin yapılacağı, kimin karar vereceği ve kime hesap verileceğiyle ilgilenir. **GRC**: Yönetişim (ne yapmalı, kim karar verir?), Risk (neyden ne kadar korkmalı?), Uyum (yasa ve sözleşme en az neyi zorunlu kılıyor?). NIST CSF 2.0'a 2024'te **Govern** işlevi eklendi.

Aktörler: yönetim kurulu → CISO (riski iş diline çeviren köprü) → operasyonel roller. **RACI**: Responsible (yapan), Accountable (hesap veren), Consulted (danışılan), Informed (bilgilendirilen); her satırda **tam bir A** olmalı.

**Üç savunma hattı:** 1. hat operasyonel yönetim (riskin sahibi iş birimidir), 2. hat risk ve uyum (CISO ofisi, GRC), 3. hat bağımsız iç denetim (kurula raporlar); dışarıda dış denetçi ve düzenleyici. Üst düzey çerçeveler: COBIT, ISO/IEC 27014.

## Riskin dili

Risk = Olasılık × Etki; risk ancak varlık + tehdit + zafiyet buluşunca doğar. Döngü: bağlam/varlıklar → belirleme → analiz/önceliklendirme → strateji seç → uygula → izle. **Risk kaydı**: ID, tanım, olasılık, etki, sahip, strateji, artık risk.

**Nitel** değerlendirme düşük/orta/yüksek/kritik ölçeği ve **risk matrisi** (ısı haritası) kullanır; risk iştahı çizgisi üstü işlenir. **Nicel** formüller:

- SLE = AV × EF
- ALE = SLE × ARO
- Koruma değeri = (ALE öncesi − ALE sonrası) − yıllık kontrol maliyeti
- ROSI = [(ALE öncesi − ALE sonrası) − maliyet] / maliyet

Kitabın örneği: AV 2.000.000 TL, EF 0,4 → SLE 800.000; ARO 0,5 → ALE 400.000 TL/yıl. Kontrol seçenekleri: eğitim (30.000, ALE 320.000) net +50.000, ROSI ≈ %167; MFA + izleme + eğitim (120.000, ALE 200.000) net +80.000, ROSI ≈ %67; dış SOC (300.000, ALE 120.000) net −20.000. En yüksek ROSI ile en yüksek mutlak fayda farklı olabilir; nicel girdiler tahmindir.

**Dört işleme stratejisi:** azalt (kontrol ekle), aktar (sigorta, dış kaynak; riski yok etmez), kaçın (faaliyeti bırak, ör. kart verisini hiç saklama), kabul et (bilinçli ve belgeli). Doğal risk − kontroller = **artık risk**; sıfıra inmez.

## Standartlar ve çerçeveler

Çerçeve "ne"yi söyler (NIST CSF), standart bağlayıcı ve sertifikalanabilir (ISO 27001, PCI-DSS), kontrol tek somut önlemdir.

- **ISO/IEC 27001**: ISMS kurar, PUKÖ (Plan-Do-Check-Act). Ek A (2022): 93 kontrol, 4 tema: örgütsel 37, insan 8, fiziksel 14, teknolojik 34. Uygulanabilirlik Bildirgesi (SoA) hangi kontrolün neden uygulanmadığını yazar. Belge "hacklenemez" demek değildir.
- **NIST CSF 2.0**: Govern, Identify, Protect, Detect, Respond, Recover. Katmanlar: Kısmi, Risk Bilinçli, Tekrarlanabilir, Uyarlanır; mevcut ve hedef profil.
- **SOC 2**: hizmet sağlayıcı denetim raporu; 5 ölçüt (Güvenlik zorunlu, Erişilebilirlik, İşleme Bütünlüğü, Gizlilik, Mahremiyet); Tip I an, Tip II 6–12 ay işleyiş.
- **PCI-DSS**: kart verisi için zorunlu; 6 hedef, 12 gereksinim (v4.0).
- **CIS Controls**: önceliklendirilmiş pratik liste.
- Olgunluk (CMMI): Başlangıç, Yönetilen, Tanımlı, Ölçülen, Optimize.
