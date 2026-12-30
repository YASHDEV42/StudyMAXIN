## Sınav özeti

- **Şifreleme = ne söylediğin; anonimlik = kim olduğun ve nereden bağlandığın.**
- **Tor (The Onion Router):** kökeni ABD deniz araştırma laboratuvarı; bugün Tor Projesi, açık kaynak, gönüllü röleler.
- **Soğan yönlendirme:** rastgele devre (circuit), varsayılan **giriş – orta – çıkış**; her düğüm yalnızca kendi katmanını çözer ve sonraki durağı öğrenir.
- **Sarma içten dışa** (K3 → K2 → K1), **soyma dıştan içe** (K1 → K2 → K3).
- **Teleskopik devre kurulumu:** girişle doğrudan DH (K1) → K1 altında ortaya uzat (K2) → K2 altında çıkışa uzat (K3). Önceki düğüm sonraki anahtarı göremez; devrenin tamamını **yalnızca istemci** bilir.

| Düğüm | Bilir                    | Bilmez          |
| ----- | ------------------------ | --------------- |
| Giriş | Kim (IP)                 | Nereye          |
| Orta  | Önceki/sonraki düğüm     | Kaynak ve hedef |
| Çıkış | Nereye (HTTP ise içerik) | Kim             |

- **Çıkış düğümü riski:** HTTPS yoksa çıkış düz metni okuyabilir → Tor üzerinde de **HTTPS** şart. Tor, E2E içerik şifrelemesinin yerini tutmaz.
- **Tarayıcı parmak izi:** çözünürlük, yazı tipleri, saat dilimi, dil, OS, sürüm, canvas/WebGL, ses imzası → birleşim seni benzersiz yapar, IP'ye gerek kalmaz.
- **Tor Browser** herkesi benzetir (pencere boyutu, yazı tipi listesi, canvas/WebGL engelleme, saat dilimi maskeleme). **Kişiselleştirmek anonimliği azaltır** (Alıştırma 6.2).
- **Onion servisleri (.onion):** sunucunun konumunu da gizler; ihbar platformları, sansüre dayanıklı yayın.

| Ölçüt          | VPN                                       | Tor                          |
| -------------- | ----------------------------------------- | ---------------------------- |
| Güven          | Tek sağlayıcı                             | Dağıtık                      |
| Her şeyi gören | VPN sağlayıcısı                           | Hiçbir tek düğüm             |
| Hız            | Hızlı                                     | Yavaş                        |
| Amaç           | IP gizleme, coğrafi kısıt, güvensiz Wi‑Fi | Güçlü anonimlik, sansür aşma |
| Anonimlik      | Zayıf                                     | Güçlü                        |

- **VPN güveni İSS'den VPN şirketine devreder**; anonimlik aracı değildir.
- **Sınırlar:** uçtan uca **trafik korelasyonu** (giriş + çıkış aynı anda gözlenirse zamanlama/boyut eşleştirme); kullanıcı hataları (tarayıcıyı değiştirmek, kişisel hesaba girmek, dosyayı Tor dışında açmak).
- Alıştırma 6.1: giriş hedefi göremez; çıkış kimliği göremez; HTTPS varsa çıkış içeriği de göremez.
