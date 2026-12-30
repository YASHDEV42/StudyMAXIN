## Şifreleme "ne", anonimlik "kim"

Şifreleme **ne söylediğini** gizler; anonimlik ağları **kim olduğunu** ve **nereden bağlandığını** gizlemeye çalışır. En bilinen örnek **Tor** (The Onion Router) ağıdır. Kökeni ABD deniz araştırma laboratuvarındaki soğan yönlendirme araştırmasına dayanır; bugün kâr amacı gütmeyen Tor Projesi tarafından açık kaynak olarak sürdürülür ve dünyadaki gönüllü sunucularla çalışır.

## Soğan yönlendirmenin temel fikri

**Soğan yönlendirme** (onion routing): trafik doğrudan hedefe gitmez; gönüllü sunuculardan (**röle/düğüm**) oluşan rastgele bir zincir, yani bir **devre** (circuit) üzerinden, iç içe geçmiş şifreleme katmanlarıyla taşınır. Varsayılan devre üç düğümlüdür: **giriş – orta – çıkış**.

- Her düğüm yalnızca **kendi katmanını** çözer ve yalnızca **bir sonraki durağı** öğrenir.
- Bütün yolu hiçbir düğüm bilmez.
- Giriş düğümü: **kimi bilir, nereyi bilmez**. Çıkış düğümü: **nereyi bilir, kimi bilmez**.

## Katmanlı şifreleme: sarmak ve soymak

İstemci her düğümle ayrı bir simetrik anahtar kurmuştur: giriş için K1, orta için K2, çıkış için K3. Gönderirken veriyi **içten dışa** sarar: önce K3, sonra K2, en dışta K1. Düğümler katmanları **dıştan içe** soyar.

```python
# İSTEMCİ: içten dışa üç kat sarma
kat3 = enc(K3, veri)                 # çıkış katmanı
kat2 = enc(K2, "->cikis" + kat3)     # orta: sonraki adres + yük
kat1 = enc(K1, "->orta" + kat2)      # giriş: sonraki adres + yük
# HER DÜĞÜM: kendi katmanını çöz, sonraki adrese ilet
icerik = dec(benim_anahtarim, gelen)
sonraki_adres, kalan_yuk = ayikla(icerik)
ilet(sonraki_adres, kalan_yuk)       # kalanın içini bilmeden
```

Giriş düğümü K1 ile dış katmanı soyunca yalnızca "orta düğüme git" bilgisini ve hâlâ **iki kat şifreli** yükü görür. Çıkış düğümü K3 ile son katmanı soyup gerçek veriyi görür ama yükün ilk kaynağını bilmez, yalnızca orta düğümden geldiğini bilir. Böylece **kimlik ile faaliyet birbirinden koparılır**.

## Devre kurulumu: teleskopik el sıkışma

Anahtarlar, orta ve çıkış düğümüne istemcinin IP'si gösterilmeden **teleskopik** (telescoping) biçimde kurulur; devre bir teleskop gibi her adımda bir düğüm uzatılır:

1. **Girişle anahtar:** İstemci giriş düğümüyle doğrudan [Diffie–Hellman](topic:diffie-hellman-key-exchange) yapar → K1. Giriş istemcinin IP'sini görür, ötesini bilmez.
2. **Orta düğüme uzatma:** İstemci K1 altında şifreli bir "orta ile DH kur" komutu yollar; DH mesajları giriş üzerinden aktarılır ama giriş K2'yi öğrenemez. Orta düğüm bağlantıyı girişten gelmiş görür.
3. **Çıkışa uzatma:** Aynı işlem orta düğüm üzerinden (K2 altında) yapılır → K3. Çıkış, bağlantıyı ortadan gelmiş görür; gerçek kaynağı asla görmez.

Her adımda yalnızca bir düğüm ötesi görünür; devrenin tamamını **yalnızca istemci** bilir. Devre kurulunca veri katmanlı şifrelemeyle akar.

## Neden hiçbir düğüm tüm resmi göremez?

| Düğüm | Bilir                           | Bilmez            |
| ----- | ------------------------------- | ----------------- |
| Giriş | Senin IP'ni (kim)               | Hedefi (nereye)   |
| Orta  | Önceki ve sonraki düğümü        | Kaynağı ve hedefi |
| Çıkış | Hedefi (ve HTTPS yoksa içeriği) | İlk kaynağı (kim) |

## Dikkat: çıkış düğümü riski

Son Tor katmanını çıkış düğümü çözer; sonrasında trafik hedefe Tor şifrelemesi olmadan gider. Bağlantı **HTTPS değilse**, kötü niyetli bir çıkış düğümü **düz metni okuyabilir**. Tor kimliği gizler ama uçtan uca içerik şifrelemesinin yerini tutmaz: Tor üzerinde de mutlaka **HTTPS** kullan. İkisi farklı katmanlarda birbirini tamamlar.

## Tarayıcı parmak izi

IP gizli olsa bile site seni **tarayıcı parmak izi** (browser fingerprinting) ile tanıyabilir. Tarayıcı farkında olmadan ayrıntılar sızdırır: ekran çözünürlüğü, kurulu yazı tipleri, saat dilimi, dil, işletim sistemi, tarayıcı sürümü, canvas/WebGL çizim davranışı, ses donanımı imzası. Her biri tek başına yaygındır; **birleşimi** seni milyonlar arasında neredeyse benzersiz kılabilir. Site "kim olduğunu" değil, "aynı tuhaf bileşime sahip ziyaretçi yine geldi" demeyi bilmesi yeterlidir.

Bu yüzden önerilen kullanım, sıradan bir tarayıcıyı Tor'a bağlamak değil, sertleştirilmiş **Tor Browser**'dır. Tor Browser kullanıcıları birbirine benzetir: aynı pencere boyutuna yönlendirir, yazı tipi listesini standartlaştırır, canvas/WebGL sorgularını engeller veya rastgeleleştirir, saat dilimini maskeler. Amaç "kalabalıkta bir kişi daha" olmaktır (diferansiyel gizlilikteki "kalabalıkta saklanma" fikrinin tarayıcı karşılığı). Bu nedenle Tor Browser'ı **kişiselleştirmek** (eklenti, yazı tipi, büyük pencere) anonimliği **bozar**.

## Onion servisleri (.onion)

Tor yalnızca kullanıcıyı değil, **sunucunun konumunu** da gizleyebilir: **onion services** (gizli servisler). `.onion` adreslerinde istemci ve sunucu birbirinin ağ konumunu bilmeden buluşur. Kullanım: sansüre dayanıklı yayıncılık, ihbar platformları, mahremiyet odaklı hizmetler; birçok büyük haber kuruluşu belge göndermek için `.onion` ihbar adresi işletir.

## Tor ile VPN aynı şey değildir

VPN'de tüm trafik **tek bir sağlayıcıdan** geçer; sağlayıcı hem gerçek IP'ni hem gittiğin yerleri görebilir. VPN güveni İSS'den VPN şirketine **devreder**; gizlilik o şirketin kayıt tutmama sözüne bağlıdır. Tor güveni **dağıtır**.

| Ölçüt                   | VPN                                            | Tor                          |
| ----------------------- | ---------------------------------------------- | ---------------------------- |
| Güven modeli            | Tek sağlayıcıya güven                          | Güven çok düğüme dağıtılır   |
| Her şeyi kim görebilir? | VPN sağlayıcısı (IP + hedef)                   | Hiçbir tek düğüm             |
| Hız                     | Genelde hızlı                                  | Belirgin biçimde yavaş       |
| Asıl amaç               | IP gizleme, coğrafi kısıt aşma, güvensiz Wi‑Fi | Güçlü anonimlik, sansür aşma |
| Anonimlik gücü          | Zayıf (tek nokta görür)                        | Güçlü (dağıtık)              |

Özet: VPN kolaylık ve IP gizleme içindir ama bir anonimlik aracı değildir; Tor güçlü anonimlik sunar, bedeli **hız**tır (üç düğüm + katmanlı şifreleme). Bkz. [VPN, IPsec ve WireGuard](topic:vpn-ipsec-wireguard).

## Tor'un sınırları

- **Uçtan uca trafik korelasyonu:** Hem girişe giren hem çıkıştan çıkan trafiği aynı anda gözleyebilen (çok geniş ağ görünürlüğüne sahip) bir saldırgan, **zamanlama ve boyut** örüntülerini eşleştirerek anonimliği kısmen çözebilir.
- **Kullanıcı hataları:** Tor Browser'ı değiştirmek, Tor üzerinden kişisel hesaba girmek, indirilen dosyayı Tor dışında açmak anonimliği kolayca bozar. Güvenlik teknolojiden çok **kullanım disiplinine** bağlıdır.

Kaynak, Tor'un kullanıcı tabanının büyük ölçüde meşru olduğunu vurgular: baskıcı rejimlerdeki gazeteciler ve muhalifler, ihbarcılar, sansürü aşmak isteyen yurttaşlar, aile içi şiddet mağdurları, izlenmek istemeyen araştırmacılar. Kötüye kullanılabilmesi, koruduğu milyonları görmezden gelmeye gerekçe değildir (zarflar ve perdeler gibi).

## Çözümlü alıştırmalar

**6.1 — Katmanları izle.** Giriş düğümü bankacılık sitesine gittiğini görebilir mi? Çıkış düğümü kim olduğunu görebilir mi?
**Çözüm:** Giriş hedefi göremez; trafik hâlâ iki kat şifrelidir ve giriş yalnızca orta düğümü bilir. Çıkış kim olduğunu göremez; yalnızca orta düğümden geldiğini bilir. Site HTTPS ise çıkış içeriği de göremez; HTTP ise içeriği görebilir ama yine de seni tanımlayamaz.

**6.2 — Parmak izi paradoksu.** Kullanıcı Tor Browser'a reklam engelleyici ve özel yazı tipleri kurup pencereyi tam ekran yapıyor. Anonimlik artar mı?
**Çözüm:** **Azalır.** Tor Browser herkesi aynı pencere boyutu, yazı tipi listesi ve eklenti setine hizalayarak korur; özel eklenti, yazı tipi ve alışılmadık pencere boyutu kullanıcıyı kalabalıktan ayırır. IP gizli olsa bile site onu ziyaretler arasında tanıyabilir. Doğrusu: Tor Browser'ı **varsayılan hâliyle** kullanmak.

**Ek açıklama (kaynak dışı):** Onion servis bağlantısında istemci ve servis ayrı devrelerle bir "buluşma noktası" (rendezvous point) rölesinde birleşir; bu yüzden uçtan uca yol normal Tor devresinden uzundur ve çıkış düğümü kullanılmaz. Ayrıca Tor, giriş düğümü olarak uzun süre aynı kalan "guard" röleleri kullanarak kötü niyetli bir girişe denk gelme olasılığını azaltır. Tor Browser'ın pencere boyutunu standartlaştırma tekniğine "letterboxing" denir.
