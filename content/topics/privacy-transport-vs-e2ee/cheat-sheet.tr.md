## Sınav özeti

- Asıl soru: şifre var mı değil, **şifreyi kim çözebiliyor?**
- **Güvenlik:** yetkisiz erişime karşı koruma ("dışarıdaki düşman"). **Mahremiyet:** yetkili tarafların bile veriyi hangi amaçla, ne kadar, ne süre işleyeceğini sınırlama ("içerideki meşru aktör").
- Hastane örneği: kırılamayan veritabanı + gereksiz kayıt okuyan çalışan = güvenli ama mahremiyet ihlali.
- **Veri minimizasyonu:** var olmayan veri çalınamaz; mahremiyet mühendisliğinin altın kuralı.
- TLS 1.3 (2018): sürüm/şifre takımı anlaşması → sertifikayla sunucu kimliği (PKI) → geçici DH ile oturum anahtarı → AEAD (AES-GCM / ChaCha20-Poly1305).
- TLS yalnız **cihaz ↔ sunucu** bacağını korur; mesajlaşmada iki tünelin ortasında (sunucuda) veri **düz metin**.
- **E2EE:** anahtarlar yalnız iki uçta; sunucu = kör postacı. Mahkeme kararında "verecek içerik yok".
- E2EE kullananlar (kitap): WhatsApp, Signal, iMessage, Google Messages (RCS).
- E2EE **içeriği** korur, **metadata'yı** genelde korumaz.

| Ölçüt               | Şifresiz | TLS    | E2EE          |
| ------------------- | -------- | ------ | ------------- |
| Ağ dinleyicisi okur | Evet     | Hayır  | Hayır         |
| Sunucu okur         | Evet     | Evet   | Hayır         |
| Mahkemeyle içerik   | Evet     | Evet   | Hayır         |
| Metadata korunur    | Hayır    | Kısmen | Genelde hayır |
| Kolaylık            | En kolay | Kolay  | Değişken      |

- Dört yanılgı: (1) "şifreli" = E2EE değil; test sorusu: "sağlayıcı isteseydi okuyabilir miydi?" (2) E2EE her zaman varsayılan değil ("gizli sohbet"). (3) Bulut yedeği E2EE'yi baypas edebilir. (4) E2EE metadata'yı gizlemez.
- Alıştırma 1.1: sunucu tarafı içerik araması varsa E2EE **olamaz** (anahtar sağlayıcıda).
- Alıştırma 1.2: ödeme sayfası → HTTPS (karşı taraf zaten sunucu); gazeteci–kaynak → E2EE. **Tehdit modeli aracı belirler.**
