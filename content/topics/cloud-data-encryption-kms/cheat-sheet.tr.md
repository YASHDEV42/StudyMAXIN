## Sınav özeti

- Veri sınıflandırma + şifreleme her modelde **müşteride**. Soru: "erişse bile ne görür?"
- Bulutta zorluk algoritma değil **anahtar yönetimi** (üret, sakla, döndür, erişimi denetle).

|       | At rest (dinlenirken)         | In transit (aktarılırken) |
| ----- | ----------------------------- | ------------------------- |
| Yer   | Disk, kova, veritabanı, yedek | Ağ                        |
| Araç  | AES                           | TLS                       |
| Korur | Çalınan disk, ifşa olan yedek | Ağ dinlemesi              |

- **Biri diğerini kapsamaz**; ikisi de varsayılan olmalı.
- **Zarf şifreleme:** veri → **DEK** (AES) ile; DEK → **KEK** ile; şifreli DEK verinin yanında. KEK **KMS**'de (HSM korumalı), asla çıplak çıkmaz, diske düz yazılmaz.
- Çözme: şifreli DEK → KMS → IAM izni denetimi → açılmış DEK döner → günlüğe yazılır.
- 3 getiri: (1) DEK sızarsa yalnız küçük parça; (2) KEK döndürme = DEK'leri yeniden sarmak, veriyi yeniden şifrelemek yok; (3) "kim çözebilir?" = "KMS'de KEK'i kullanma izni kimde?" + her çözme denetim günlüğünde.

| Anahtar modeli          | Kontrol                                                                      |
| ----------------------- | ---------------------------------------------------------------------------- |
| Sağlayıcı yönetimli     | Sağlayıcı; kolay, müşteri kontrolü az                                        |
| Müşteri yönetimli (CMK) | KMS'de; müşteri politika, döndürme, iptal → erişimi anında kesebilir         |
| BYOK                    | Müşteri anahtarı kendi ortamında üretip KMS'ye aktarır (kitaba göre en katı) |

- Kontrol ↑ → esneklik ↑ + operasyonel sorumluluk ↑. Anahtarı devre dışı bırakmak = acil durum düğmesi; yanlışlıkla basılırsa kendi sistemini kilitler.
- **Şifreleme çalınan diske karşı korur, çalınan kimliğe karşı korumaz** (meşru erişimde veri zaten çözülmüş gelir).
- Şifreleme + IAM/en az yetki + günlükleme birlikte. "Şifreledik, güvendeyiz" = açık kovalardan sonra en pahalı ikinci yanılgı.
