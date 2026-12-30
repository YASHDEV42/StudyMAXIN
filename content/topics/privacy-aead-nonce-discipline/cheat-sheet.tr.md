## Sınav özeti

- **AEAD** = gizlilik (şifreleme) + bütünlük/kimlik doğrulama (etiket) **tek işlemde**.
- Klasik şifreleme yalnız gizlilik verir; saldırgan şifreli metni değiştirebilir, fark edilmeyebilir.
- **İlişkili veri (A):** şifrelenmez ama bütünlüğü korunur (ör. mesaj başlığı).
- Girdi: **K** (anahtar), **N** (nonce, her mesajda farklı, gizli değil), **M** (düz metin), **A**. Çıktı: **C** (şifreli metin) + **T** (etiket).
- Çözmede T yeniden hesaplanır; tek bit değişse bile çözme başarısız, düz metin hiç çıkmaz.
- Örnek AEAD'ler: **AES-GCM**, **ChaCha20-Poly1305**; GCM nonce'u tipik olarak **96 bit (12 bayt)**.
- **Kural:** sayaç kipli AEAD'de **(anahtar, nonce) çifti asla tekrar etmez.**
- Tekrarın bedeli: aynı anahtar akışı → **C1 ⊕ C2 = M1 ⊕ M2** (içerik sızar) + GCM **kimlik doğrulama anahtarı kurtarılabilir** (sahtecilik).
- Doğru çözüm: taze rastgele 96 bit nonce **veya** tekrar etmeyen sayaç; en sağlamı her mesaja taze anahtar (Signal cırcırı).
- Başlığı (gönderen, sıra no, DH açık anahtarı) **ilişkili veriye** koy: gizli değil ama dokunulmaz.
- Alıştırma 1.3 kalıbı: "sabit nonce hız için" → ölümcül hata; gizlilik **ve** bütünlük çöker.
