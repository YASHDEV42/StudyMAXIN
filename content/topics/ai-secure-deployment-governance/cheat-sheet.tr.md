## Sınav özeti

- **YZ güvenlik duvarı / guardrail:** model ile dış dünya arasında girdi ve çıktıyı denetleyen aracı katman. Akış: Girdi → girdi süzgeci → model → çıktı süzgeci → eylem; riskli eylemde insan onayı; her şey izlenir.
- Girdi süzme: dış içerik talimat değil **güvenilmez veri**. Çıktı süzme: sızıntı/zararlı içerik; **doğrulamadan çalıştırma yok**.
- **Üç ilke:** en az yetki · insan onayı (ajan tek başına tetiği çekmez) · izleme ve günlükleme.
- Model ve veri = tedarik zinciri bileşeni → kaynak, bütünlük, sürüm; **AI-BOM** = SBOM’un YZ uzantısı.
- **NIST AI RMF (2023):** dört işlev **Govern – Map – Measure – Manage**; yaşam döngüsü boyunca yönetişim; 2024 üretken YZ profili; güvenilir YZ özellikleri (geçerlilik, güvenilirlik, güvenlik, hesap verebilirlik, açıklanabilirlik, gizlilik, adalet).
- **MITRE ATLAS:** gerçek dünyada gözlenen çekişmeli ML taktik/teknik bilgi tabanı → “hangi somut saldırılar?”
- **EU AI Act (2024):** risk düzeyine göre sınıflandırma; yüksek riskliye sağlamlık, şeffaflık, insan gözetimi.
- Kontrol listesi alanları: girdi, çıktı, yetki, insan onayı, izleme, tedarik zinciri, gizlilik (RAG yetkisi aramada, DP), yalıtım (çift-model), kırmızı takım, çerçeve eşlemesi.
- **Kronoloji:** 2004–12 spam · 2013–15 Szegedy, FGSM, GAN · 2016–17 çalma/tersine çevirme/üyelik, chatbot zehirleme, PGD, BadNets · 2018–19 fiziksel örnek, Neural Cleanse, sertifikalı savunma · 2023 NIST AI RMF, OWASP LLM ilk sürüm · 2024–26 ajanlar, dolaylı enjeksiyon, deepfake, EU AI Act, OWASP LLM 2025.
- Örüntü: her yeni yetenek → yeni saldırı sınıfı.
