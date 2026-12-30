## Sınav özeti

- Signal protokolü: **Moxie Marlinspike & Trevor Perrin**; kökü **TextSecure** (Open Whisper Systems). Açık ve akademik incelemeye açık; WhatsApp, Google Messages, Messenger gizli sohbet de kullanır → E2EE'nin fiilî standardı.
- Üç zor soru: tanışmadan ortak sır, **çevrimdışı alıcıya** ilk mesaj, cihaz ele geçirilince geçmiş/gelecek. İlk ikisi **X3DH**, üçüncüsü **Double Ratchet**.
- **X3DH = Extended Triple Diffie–Hellman.** Sunucuya açık anahtar demeti yüklenir:
  - **IK** kimlik anahtarı: uzun ömürlü.
  - **SPK** imzalı ön-anahtar: orta ömürlü, yenilenir, IK ile imzalı.
  - **OPK** tek seferlik ön-anahtar: konuşma başına bir, kullanılınca atılır.
  - Ayşe ayrıca konuşmaya özgü geçici **EK_A** üretir.
- Dört DH:

|     | Hesap           | Rol                   |
| --- | --------------- | --------------------- |
| DH1 | DH(IK_A, SPK_B) | Ayşe'nin kimliği      |
| DH2 | DH(EK_A, IK_B)  | Barış'ın kimliği      |
| DH3 | DH(EK_A, SPK_B) | İleri gizlilik (taze) |
| DH4 | DH(EK_A, OPK_B) | Ek tazelik (varsa)    |

- **SK = KDF(DH1 ∥ DH2 ∥ DH3 ∥ DH4)**; Barış başlıktaki IK_A ve EK_A ile aynı DH'leri ters yönden hesaplar (DH simetrik).
- Adı "üçlü" ama OPK varsa **dört** DH.
- Üç kritik ayrıntı: (1) **SPK imzası mutlaka doğrulanır** (yoksa kötü sunucu → MITM); (2) EK_A taze üretilip **silinir** → ileri gizlilik; (3) tek DH hem kimlik doğrulama hem ileri gizlilik veremez → birleştirilir.
- Sezgi: çok kilit delikli posta kutusu; kalıplar panoda (sunucu); OPK = bir kez kullanılan kilit deliği.
- **Alıştırma 3.3:** yalnız DH3 → **kimlik doğrulama** kaybolur; DH1 + DH2 sırrı kimlik anahtarlarına bağlar. (Kaynak dışı not: en kesin kayıp Ayşe'nin kimliğidir; Barış SPK imzası doğrulanırsa dolaylı olarak doğrulanır.)
- (Kaynak dışı) Signal 2023'ten beri **PQXDH**: X3DH + post-kuantum KEM (ML-KEM/Kyber).
