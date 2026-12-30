## Sınav özeti

### Sıfır-bilgi ispatı (ZKP)

- Bir şeyi bildiğini, onu **açıklamadan** kanıtlamak. 1980'ler, **Goldwasser–Micali–Rackoff**.
- **Ali Baba mağarası:** rastgele koldan gir → "şu koldan çık" → sözü bilen her seferinde başarır. Bilmeyen tur başına %50; k turda **(1/2)ᵏ**.
- Üç özellik: **tamlık** (dürüst ispatçı ikna eder), **sağlamlık** (yalancı yakalanır), **sıfır‑bilgi** (doğrulayıcı "doğru" dışında bir şey öğrenmez).
- **Schnorr** (y = gˣ mod p, x gizli):
  1. Taahhüt: taze r, **t = gʳ**
  2. Meydan okuma: rastgele **c**
  3. Yanıt: **s = r + c·x**
  4. Doğrulama: **gˢ = t · yᶜ (mod p)**, çünkü g^(r+cx) = gʳ·(gˣ)ᶜ.
- x, her turda taze r ile **maskelenir** → doğrulayıcı x'i öğrenemez.
- **Aynı r iki kez** (Alıştırma 7.3): s₁ − s₂ = (c₁ − c₂)x → **x = (s₁ − s₂)(c₁ − c₂)⁻¹** → gizli anahtar sızar (ECDSA nonce tekrarıyla aynı hata).
- Kullanım: parolasız kimlik doğrulama, blok zinciri (**zk‑SNARK**), "18 yaşından büyüğüm" kanıtı.

### Güvenli çok taraflı hesaplama (MPC)

- Taraflar girdilerini gizli tutarak ortak fonksiyon hesaplar, **yalnız sonucu** öğrenir.
- Kurucu örnek: **Yao'nun milyonerler problemi** (1980'ler).
- **Toplamsal gizli paylaşım:** değer, toplamı ona eşit (mod p) rastgele paylara bölünür; **tek pay bilgi vermez**; kısmi toplamlar birleşince toplam çıkar.
- Örnek: 8000 + 12000 + 9500 = **29500**, ortalama ≈ **9833,3**; p = 2⁶¹ − 1.
- Kullanım: ortak dolandırıcılık tespiti, hastaneler arası araştırma, kara para aklamayla mücadele.

### PET eşleştirme

| Senaryo                                           | PET                                |
| ------------------------------------------------- | ---------------------------------- |
| Toplu istatistik, bireyi izlememek (emoji)        | Diferansiyel gizlilik (ε, gürültü) |
| Bulut veriyi görmeden işlesin                     | Homomorfik şifreleme               |
| Veriyi açıklamadan önerme kanıtla (18+)           | Sıfır‑bilgi ispatı                 |
| Girdiyi paylaşmadan ortak hesap (maaş ortalaması) | MPC (gizli paylaşım)               |
