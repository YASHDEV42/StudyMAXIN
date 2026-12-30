## Sınav özeti

- **Ana ders:** mahremiyet tek araçla çözülmez; güvenlik gibi **katmanlı ve sürekli**dir (şifreleme + kimlik doğrulama + metadata farkındalığı + veri minimizasyonu + yasal uyum).

| Katman             | Neyi korur / çözer?                     |
| ------------------ | --------------------------------------- |
| Taşıma şifrelemesi | Yol boyunca; sunucuda düz metin         |
| E2EE (Signal, PGP) | İçerik; sunucu "kör postacı"            |
| Tor                | Kimlik ve iletişimin varlığı (metadata) |
| PET'ler            | Veriyi ifşa etmeden kullanma            |
| GDPR / KVKK        | Hukuki zorunluluk, ilgili kişi hakları  |

### Öz-test cevapları (kısa)

1. Taşıma: sunucu düz metin görür; E2EE: anahtar uçlarda, sunucu okuyamaz.
2. İleri gizlilik = geçmiş korunur (**simetrik cırcır**); gelecek gizliliği = kendini onarma (**DH cırcırı**).
3. X3DH: çevrimdışı tarafla anahtar anlaşması; **DH1, DH2 → kimlik doğrulama**, **DH3/DH4 → ileri gizlilik**.
4. Kök: omurga (DH cırcırında güncellenir); zincir: her mesajda ilerler; mesaj anahtarı: tek kullanımlık. KDF/HMAC → yeni mesaj + yeni zincir anahtarı, eskisi silinir.
5. Güven ağı merkezsiz, PKI merkezî; zorluklar: anahtar yönetimi, parmak izi doğrulama, ileri gizlilik yok.
6. **Metadata**.
7. Giriş: kim / nereye değil; çıkış: nereye / kim değil. Teleskopik: önceki düğüm sonraki anahtarı göremez.
8. HTTPS yoksa çıkış içeriği okur → HTTPS şart; kişiselleştirme parmak izini benzersizleştirir.
9. ε gizlilik–doğruluk dengesi; **b = 1/0,5 = 2**.
10. Taahhüt t = gʳ, meydan okuma c, yanıt s = r + cx; gˢ = t·yᶜ; x taze r ile maskelenir.
11. Zafiyeti bulan herkes kullanır; seçici zayıflatma yok.
12. Minimizasyon (bültene kimlik no yok), varsayılandan gizlilik (koruyucu ayar varsayılan); **var olmayan veri çalınamaz**.

### Haftanın özetinden akılda kalacaklar

- "Şifreli" ≠ E2EE; AEAD = gizlilik + bütünlük; **nonce tekrar etmez**.
- GPG: `--full-generate-key`, `--encrypt --sign`, `--verify`.
- Tor: hiçbir düğüm hem kaynağı hem hedefi bilmez.
- PET'ler: DP (ε, Laplace), HE, ZKP (Schnorr), MPC (gizli paylaşım).
- Snowden → kitlesel gözetim tartışması; arka kapı imkânsız; "saklayacak bir şeyim yok" çürük.
- Gelecek hafta: yapay zekâ güvenliği (diferansiyel gizlilik ML'de yeniden çıkar).
