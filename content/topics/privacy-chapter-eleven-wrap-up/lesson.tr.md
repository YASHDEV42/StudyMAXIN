## Mahremiyet bir sistem özelliğidir

Haftanın dağınık görünen konuları tek bir çatı altında toplanır:

- **Uçtan uca şifreleme (E2EE)** içeriği korur; **Signal protokolü** bunu ileri ve gelecek gizliliğiyle en güçlü hâline taşır.
- **PGP** aynı hedefi merkezsiz bir güven modeliyle, ama daha zor bir kullanımla dener (bkz. [PGP ve güven ağı](topic:pgp-and-web-of-trust)).
- İçerik kusursuz korunsa bile **metadata** sızmaya devam eder ([metadata](topic:privacy-metadata-traffic-analysis)); **anonimlik ağları (Tor)** iletişimin varlığını gizleyerek bu boşluğu doldurmaya çalışır ([Tor](topic:privacy-tor-onion-routing)).
- **Gizlilik artırıcı teknolojiler** sorunu başka bir yere taşır: veriyi hiç ifşa etmeden kullanmak ([DP ve homomorfik şifreleme](topic:privacy-differential-privacy-homomorphic), [ZKP ve MPC](topic:privacy-zero-knowledge-mpc)).
- Bu teknik katmanın üzerinde Snowden sonrası dünyanın toplumsal ve hukuki çerçevesi durur: güvenlik–mahremiyet dengesi, kripto savaşları ([gözetim](topic:privacy-mass-surveillance-backdoors)), GDPR ve KVKK ([hukuki çerçeve](topic:privacy-gdpr-kvkk-principles)).

**Ana ders:** mahremiyet tek bir araçla "çözülen" bir sorun değildir; güvenlik gibi **katmanlı ve süreklidir**. Doğru şifreleme, doğru kimlik doğrulama, metadata farkındalığı, veri minimizasyonu ve yasal uyum birlikte, birbirini tamamlayarak çalışmalıdır.

**Gelecek hafta:** yapay zekâ güvenliği. Bu haftanın kavramları, özellikle veri mahremiyeti ve diferansiyel gizlilik, makine öğrenmesi bağlamında yeniden karşımıza çıkacak; mahremiyet ile yapay zekâ arasındaki gerilim önümüzdeki on yılın en önemli güvenlik tartışmalarından biri olacak.

## Kendini sına: sorular ve cevaplar

**1. Taşıma şifrelemesi ile uçtan uca şifreleme arasındaki temel fark nedir? Hangisinde sunucu içeriği okuyabilir?**
Taşıma şifrelemesinde her bacak ayrı şifrelenir; sunucu ortada veriyi **düz metin** görür. E2EE'de anahtarlar yalnızca uçlardadır; sunucu yalnızca şifreli "baloncuğu" iletir, içeriği okuyamaz.

**2. Signal'da ileri gizlilik ile gelecek gizliliği (self‑healing) farkı nedir? Her birini hangi cırcır sağlar?**
**İleri gizlilik:** cihaz bugün ele geçirilse bile geçmiş mesajlar çözülemez; **simetrik cırcır** eski anahtarları yok eder. **Gelecek gizliliği:** kısa süreli bir ihlalden sonra **DH cırcırı** taze rastgelelik enjekte eder, sistem kendini onarır ve çalınan anahtar geçersizleşir.

**3. X3DH'nin çözdüğü problem nedir? Dört DH'den hangisi kimlik doğrulamayı, hangisi ileri gizliliği sağlar?**
Karşı taraf **çevrimdışıyken** güvenli anahtar anlaşması. **DH1 ve DH2** (kimlik anahtarlarını içerenler) kimlik doğrulamayı; **DH3/DH4** (geçici ve tek seferlik anahtarlar) ileri gizliliği sağlar.

**4. Double Ratchet'ta kök, zincir ve mesaj anahtarı ne işe yarar? Simetrik cırcır nasıl "çevrilir"?**
**Kök anahtar** konuşmanın omurgasıdır, yalnız DH cırcırında güncellenir. **Zincir anahtarı** her mesajda bir adım ilerler. **Mesaj anahtarı** tek mesajı şifreleyip atılır. Simetrik cırcır bir HMAC/KDF çağrısıyla zincir anahtarından hem mesaj anahtarını hem bir sonraki zincir anahtarını türetir ve eskisini siler.

**5. PGP'nin güven ağı PKI'den nasıl ayrılır? Yaygınlaşmasını zorlaştıran üç neden?**
Güven ağı **merkezsizdir**, güven insandan insana köprülenir; PKI merkezî bir otoriteye dayanır. Zorluklar: karmaşık anahtar yönetimi, kullanıcı için zor parmak izi doğrulama, **ileri gizlilik yokluğu**.

**6. Mükemmel E2EE'de bile hangi bilgi açığa çıkabilir? Neden içerik kadar tehlikeli?**
**Metadata** (kim, kime, ne zaman, ne sıklıkta); içeriği bilmeden sosyal ağı, rutini ve ilişkileri ifşa edebilir.

**7. Tor'un giriş ve çıkış düğümleri neyi bilir? Devre neden teleskopik kurulur?**
Giriş **kim** (IP) olduğunu bilir, **nereye** gittiğini bilmez; çıkış nereye gittiğini bilir, kim olduğunu bilmez. Teleskopik kurulum, istemcinin her düğümle anahtarı, **önceki düğümler göremeden**, devreyi adım adım bir düğüm uzatarak kurmasını sağlar.

**8. Çıkış düğümü riski nedir? Parmak izi neden Tor Browser'ı kişiselleştirmekle artar?**
HTTPS yoksa çıkış düğümü içeriği okuyabilir; Tor üzerinde de mutlaka **HTTPS** kullanılmalı. Tor Browser kullanıcıları benzeterek korur; eklenti, yazı tipi, pencere boyutu değişikliği kullanıcıyı kalabalıktan ayırıp **benzersiz** yapar.

**9. ε neyi ayarlar? Δf = 1 ve ε = 0,5 için Laplace gürültü ölçeği nedir?**
ε, gizlilik–doğruluk dengesini ayarlar: küçük ε güçlü gizlilik + çok gürültü, büyük ε zayıf gizlilik + az gürültü. **b = Δf / ε = 1 / 0,5 = 2.**

**10. Schnorr'un üç adımı nedir? Doğrulayıcı neden gizli anahtarı öğrenmez?**
**Taahhüt** (t = gʳ), **meydan okuma** (rastgele c), **yanıt** (s = r + cx); doğrulama gˢ = t · yᶜ. x her turda **taze rastgele r** ile maskelendiği için öğrenilemez.

**11. "İyilere açık, kötülere kapalı arka kapı" neden imkânsız?**
Bir zafiyet bir kez inşa edilirse onu bulan herkes (düşman devletler, suçlular) kullanabilir; şifreleme seçici biçimde "yalnızca iyiler için" zayıflatılamaz.

**12. Veri minimizasyonu ve varsayılandan gizliliği örnekle açıkla. Minimizasyon neden güvenlik önlemidir?**
**Veri minimizasyonu:** amaç için gereğinden fazla veri toplamamak (bülten aboneliğinde kimlik no istememek). **Varsayılandan gizlilik:** en koruyucu ayarların kullanıcı hiçbir şey yapmadan açık olması. Minimizasyon güvenlik önlemidir çünkü **var olmayan veri çalınamaz**; saldırı yüzeyi küçülür.

## Haftanın özeti

- **Taşıma şifrelemesi** veriyi sunucuya kadar korur, sunucuda düz metne döner; **E2EE** anahtarları uçlara koyar, sunucu "kör postacı" olur. "Şifreli" ≠ E2EE. **AEAD** tek işlemde gizlilik + bütünlük sağlar; **nonce asla tekrar etmemeli**.
- **Signal:** X3DH (dört DH) ile çevrimdışı taraflar arasında kimlik doğrulamalı anahtar anlaşması; **Double Ratchet** kök/zincir/mesaj anahtarlarını her mesajda tazeler → ileri gizlilik (simetrik cırcır) + gelecek gizliliği (DH cırcırı).
- **PGP/GPG:** hibrit şifreleme, birincil anahtar + alt anahtarlar; güven ağı merkezsiz. `--full-generate-key`, `--encrypt --sign`, `--verify` komutları gizlilik, kimlik ve bütünlük sunar. E‑posta şifrelemesi ileri gizlilik yokluğu ve kullanılabilirlik nedeniyle yaygınlaşamadı.
- **Metadata** "kim, kime, ne zaman"ı açığa çıkarır, çoğu zaman içerik kadar tehlikelidir; E2EE tek başına çözmez.
- **Tor:** katmanlı şifreleme + teleskopik devre, güveni dağıtır; hiçbir düğüm hem kaynağı hem hedefi bilmez. Çıkış düğümü HTTPS olmayan trafiği görebilir; parmak izi IP gizliyken bile tanıyabilir; Tor Browser kullanıcıları benzeterek korur.
- **PET'ler:** diferansiyel gizlilik (ε, Laplace), homomorfik şifreleme, sıfır‑bilgi ispatı (Schnorr: taahhüt–meydan okuma–yanıt), MPC (gizli paylaşım) → veriyi görmeden kullanma.
- **Snowden ifşaları** kitlesel gözetim tartışmasını başlattı; iyilere açık arka kapı imkânsız, "saklayacak bir şeyim yok" çürük.
- **GDPR ve KVKK:** veri minimizasyonu, ilgili kişi hakları, tasarımdan/varsayılandan gizlilik ile mahremiyeti hukuki zorunluluk yapar. **Var olmayan veri çalınamaz.**

**Ek açıklama (kaynak dışı):** 1–5 numaralı sorular haftanın ilk yarısındaki (11.1–11.4) E2EE, Signal ve PGP konularına aittir; cevaplar kaynağın cevap anahtarındaki hâliyle verildi ve hesap gerektiren tek soru olan 9. sorunun sonucu (b = 2) kontrol edildi.
