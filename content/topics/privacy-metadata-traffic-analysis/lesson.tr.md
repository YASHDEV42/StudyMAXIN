## İçerik gizli, izler açık

Kusursuz bir uçtan uca şifreleme (E2EE) kurduğunu varsay: sunucu mesajın ne dediğini okuyamıyor. Buna rağmen sunucu çoğu zaman mesajın **kimden kime**, **ne zaman**, **hangi sıklıkta**, **hangi konumdan** ve **ne boyutta** gittiğini görebilir. "Veri hakkındaki veri" olan bu bilgilere **metadata** (üstveri) denir. E2EE içeriği korur; metadata'yı kendiliğinden korumaz.

## Metadata neden içerik kadar tehlikeli?

Kaynak, eski bir ABD istihbarat yöneticisinin "metadata'ya dayanarak öldürüyoruz" anlamındaki sözünü aktarır. Mesaj şudur: **kiminle** konuştuğun, çoğu zaman **ne** konuştuğundan daha belirleyicidir.

Kitaptaki örnekler:

- Gece geç saatte bir psikiyatristi, ardından eczaneyi, ertesi sabah bir hukuk bürosunu aramak: içerik bilinmeden bile çok kişisel bir hikâye ortaya çıkar.
- İki muhalifin belirli saatlerde düzenli yazışması: mesajlar okunmadan bir ilişki ağı haritalanabilir.

Metadata; sosyal ilişkileri, günlük rutini, sağlık durumunu, siyasi/dinî eğilimleri ve konum geçmişini istatistiksel olarak ele verebilir. Bu yüzden "yalnızca metadata topluyoruz, içeriğe bakmıyoruz" ifadesi **yanıltıcıdır**.

## Trafik analizi

Metadata'nın gücü tek bir kayıtta değil, kayıtlar biriktiğinde oluşan **örüntülerdedir**. Kimin kiminle, ne zaman ve ne sıklıkta haberleştiğini inceleyerek içeriğe dokunmadan ilişki ağı çıkarmaya **trafik analizi** (traffic analysis) denir. Bu analizle şunlar görülebilir:

- ağdaki "merkez" kişi kim,
- kim kime bağlı,
- hangi gruplar hangi zamanlarda hareketleniyor.

Örnek: E2EE "Yarın saat üçte..." içeriğini gizler; ama "kimden: Ayşe, kime: Barış, saat: 23.14, boyut: 2 KB, günde kırk mesaj" gibi çevresel bilgiler açık kalabilir ve birleşince çok şey anlatır.

## Metadata'yı azaltmak: sealed sender ve ötesi

Metadata'yı gizlemek içeriği gizlemekten **çok daha zordur**, çünkü ağın mesajı teslim edebilmesi için "kimden kime" bilgisine bir ölçüde ihtiyacı vardır. Bazı uygulamalar bunu azaltmaya çalışır:

- **Sealed sender (mühürlü gönderici):** Signal'ın, sunucunun mesajın **kimden** geldiğini görmesini engellemeye çalışan özelliği.
- Kişi keşfi ve iletişim bilgilerini sunucuda **en aza indiren** tasarım.

Yine de güçlü metadata gizliliği mesajlaşma uygulamalarının değil, **anonimlik ağlarının** (ör. [Tor](topic:privacy-tor-onion-routing)) asıl alanıdır. Metadata sorunu, mahremiyetin yalnızca "mesajı şifrele" denklemine sığmadığını gösterir.

## Çözümlü alıştırma 5.1 — Neyin sızdığını ayırt et

**Soru:** Bir muhabir kaynağıyla E2EE bir uygulamada yazışıyor; devlet içeriği çözemiyor. Muhabiri kaynağına bağlamak için hangi bilgi yine de yeterli olabilir?

**Çözüm:** Metadata. İki hesabın belirli gün ve saatlerde düzenli haberleştiği ve bu yoğunluğun haberin yayım tarihiyle örtüştüğü bilgisi kaynağı işaret edebilir. Gerçek kaynak koruması yalnızca içeriği değil, **iletişimin varlığını** da gizlemeyi gerektirir; Tor gibi anonimlik araçları burada devreye girer.

**Ek açıklama (kaynak dışı):** Kaynaktaki söz genellikle eski NSA ve CIA direktörü Michael Hayden'a atfedilen "We kill people based on metadata" cümlesidir. Ayrıca sealed sender, göndericinin kimliğini sunucudan saklasa da alıcıyı ve IP adresi/zamanlama gibi ağ düzeyindeki izleri tamamen gizlemez; bu nedenle tek başına tam metadata koruması değildir.
