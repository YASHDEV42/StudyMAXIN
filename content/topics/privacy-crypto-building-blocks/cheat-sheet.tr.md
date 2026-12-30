## Sınav özeti

- **Simetrik:** hızlı, büyük veri; zayıf halka = anahtarı ilk paylaşım. **Asimetrik:** açık/özel çift, paylaşımı çözer ama büyük veride yavaş.
- **Hibrit:** mesaj → rastgele simetrik oturum anahtarıyla; oturum anahtarı → alıcının açık anahtarıyla kilitlenir; alıcı özel anahtarla oturum anahtarını, sonra mesajı açar. (PGP; kitaba göre TLS de.)
- **KDF:** ideal olmayan kaynak sırdan (ör. DH çıktısı) + tuz + bağlam etiketinden tekdüze görünen anahtar(lar) üretir.
- **HKDF** (HMAC tabanlı), iki aşama: **extract** (entropiyi tek PRK'ye sıkıştır, 32 bayt SHA-256) → **expand** (PRK'den istenen kadar alt anahtar).
- Ham DH sonucu **tekdüze değil** → doğrudan anahtar olmaz; extract bunu düzeltir.
- Bağlam etiketi (info) = **anahtar ayrımı**; aynı sırdan farklı amaçlara farklı anahtar.
- Kod örneği: 64 bayt malzeme → ilk 32 bayt şifreleme anahtarı, sonraki 32 bayt MAC anahtarı.
- Diffie–Hellman: **1976**, Whitfield Diffie & Martin Hellman; X3DH'nin temeli.
- **Geçici (ephemeral)** DH: oturum başına taze, iş bitince silinir → **ileri gizlilik**: uzun ömürlü anahtar sonra çalınsa da geçmiş oturumlar güvende.
- **Harvest now, decrypt later:** bugün kaydet, ileride çöz; ileri gizlilik ve post-kuantum geçişinin aciliyeti buradan.
- Kimliksiz şifreleme → **MITM** (her bacak şifreli, saldırgan ortada). Signal: güvenlik numarası; PGP: parmak izi + güven ağı.
- "Şifreleme içeriği gizler, kimlik doğrulama kiminle konuştuğunu garanti eder."
