## RAG neden var?

Ham dil modelleri iki kısıtla gelir: yalnızca eğitildikleri ana kadarki bilgiyi “bilirler” ve kuruma özel, gizli verileri hiç görmemişlerdir. **Erişim destekli üretim** (İng. _Retrieval-Augmented Generation_, RAG) bu iki kısıtı birden aşmanın en yaygın yoludur; bu yüzden kurumsal yapay zekâ uygulamalarının bel kemiğidir.

## RAG nasıl çalışır?

1. Belgeler (kurum belgeleri, ürün kılavuzları, destek biletleri) önceden sayısal **gömme** (embedding) vektörlerine çevrilip bir **vektör veritabanında** saklanır.
2. Soru da bir vektöre çevrilir; anlamsal olarak en yakın belge parçaları getirilir.
3. Getirilen parçalar isteme eklenir ve model yanıtını bu bağlama dayandırır.

```python
def rag_yanit(soru, vektor_db, llm):
    soru_vek = gomme(soru)                          # soruyu vektöre çevir
    parcalar = vektor_db.en_yakin(soru_vek, k=5)    # anlamsal olarak en yakın 5 belge
    baglam = "\n\n".join(p.metin for p in parcalar)
    istem = istem_kur(sistem_talimati="Yalnızca aşağıdaki bağlama dayanarak yanıtla.",
                      guvenilmez_veri=baglam)       # dış içeriği spotlight'la
    return llm(istem + "\n\nSoru: " + soru)
```

Bu mimari modeli daha doğru ve güncel yapar, ama güvenlikte iki yeni cephe açar.

## Birinci cephe: bilgi tabanı yoluyla enjeksiyon (LLM08)

Bu, [dolaylı istem enjeksiyonunun](topic:ai-llm-prompt-injection) RAG’e özgü hâlidir (OWASP LLM08, vektör/gömme zayıflıkları). Bilgi tabanına zararlı bir belge sızabiliyorsa, o belge getirildiğinde içindeki gizli talimat doğrudan modelin istemine girer. Bilgi tabanı, dolaylı enjeksiyon için hazır bir **taşıyıcıya** dönüşür.

- Bir çalışanın kurumsal wiki’ye eklediği masum görünen sayfa ya da destek sistemine gönderilen zararlı bilet, aylar sonra başka bir kullanıcının sorusu yanıtlanırken modele talimat taşıyabilir.
- Zehirli belge yalnızca “uygun” soru sorulduğunda getirildiği için, **bir arka kapı gibi** çoğu zaman gizli kalır.

## İkinci cephe: yetki sızıntısı

RAG sistemleri sıklıkla yetki ayrımını ihmal eder. Bilgi tabanında farklı kullanıcıların görmeye yetkili olduğu belgeler karışık durabilir; model, düşük yetkili bir kullanıcıya yanıt verirken yüksek gizlilikli bir belgeden parça çekip sızdırabilir.

**Altın kural:** erişim denetimini **arama aşamasında**, yani model belgeleri görmeden önce uygula (Kod 12.18):

```python
def guvenli_getir(soru, kullanici, vektor_db, k=5):
    soru_vek = gomme(soru)
    aday = vektor_db.en_yakin(soru_vek, k=30)       # geniş aday havuzu
    # YETKİ DENETİMİ burada, model belgeyi HİÇ görmeden yapılır:
    izinli = [p for p in aday if kullanici.gorebilir(p.gizlilik_etiketi)]
    return izinli[:k]
# YANLIŞ: tüm belgeleri getirip modele "yetkisizleri gösterme" demek.
# Model kandırılabilir; veri ona hiç ULAŞMAMALI.
```

Bu hata tanıdıktır: 4. Haftadaki yetkilendirme ilkesinin yeni bir mimaride unutulması (bkz. [bozuk erişim denetimi](topic:broken-access-control-idor)). Yetki, modele “lütfen gösterme” diyerek değil, **veriyi hiç ulaştırmayarak** sağlanır.

**Ek açıklama (kaynak dışı):** Kodda önce 30 aday çekilip sonra süzülmesi, yetkili belge sayısı azsa k=5’ten az sonuç dönebileceği anlamına gelir. Pratikte vektör veritabanının kendi meta veri süzgeci (ör. sorguya `gizlilik_etiketi` filtresi eklemek) kullanılarak süzme doğrudan arama sırasında yapılır; ilke aynıdır.

## Ajanlar: riskin katlandığı yer

Yalnızca metin üreten bir modelin zararı sınırlıdır. Ona araçlar verip bir **ajana** (İng. _agent_) dönüştürdüğümüzde — web’de arama, dosya okuma-yazma, e-posta gönderme, kod çalıştırma, başka sistemleri çağırma — her kandırılışı gerçek bir eyleme dönüşebilir. Ajanlarda haftanın riskleri birleşir:

- **Dolaylı enjeksiyon** ajanı yanlış yönlendirir,
- **aşırı yetki** bu yönlendirmeyi yıkıcı kılar,
- **uygunsuz çıktı işleme** ajanın ürettiği komutu körü körüne çalıştırır.

Somut karşılığı: riskli araçları bir **onay ve yetki kapısının** arkasına koymak (Kod 12.19):

```python
RISKLI_ARACLAR = {"eposta_gonder", "dosya_sil", "odeme_yap", "kod_calistir"}

def araci_calistir(arac, argumanlar, kullanici, oturum):
    # 1) En az yetki: ajanın bu araca hiç izni var mı?
    if arac.ad not in oturum.izinli_araclar:
        raise GuvenlikHatasi(f"{arac.ad} bu ajana yetkili değil")
    # 2) Riskli ve geri döndürülemez eylemde İNSAN ONAYI
    if arac.ad in RISKLI_ARACLAR:
        if not insan_onayi_iste(kullanici, arac.ad, argumanlar):
            return "[İPTAL: kullanıcı onaylamadı]"
    # 3) Her aracın kendi yetki sınırı içinde çalıştır + denetim kaydı
    kaydet(oturum, arac.ad, argumanlar)
    return arac.calistir(argumanlar)
```

## Ajan tasarımının altın kuralları

1. En dar araç kümesi ([en az yetki](glossary:least-privilege)).
2. Riskli eylemlerde insan onayı.
3. Her aracın kendi yetki sınırı.
4. Ajanın gördüğü tüm dış içerik “güvenilmez” sayılır.
5. Her eylem denetlenebilir biçimde kaydedilir ([denetim kaydı](glossary:audit-log)).
