> Bu hafta sınav kapsamı dışında olabilir; kısa özet.

## Olay müdahalesi (IR)

Kitabın NIST döngüsü: **Hazırlık → Tespit ve Analiz → Sınırlama → Kök Kazıma → Kurtarma → Çıkarılan Dersler** (çember, dersler hazırlığa geri beslenir). SANS **PICERL**: Preparation, Identification, Containment, Eradication, Recovery, Lessons learned. Runbook/playbook ve masaüstü (tabletop) tatbikatları kriz anındaki düşünme yükünü azaltır.

- **Sınırlama kök kazımadan önce gelir:** önce yayılmayı ve C2'yi durdur; aceleyle temizlik saldırgana kaçma fırsatı verir ve kanıtı yok eder.
- Kök kazıma ancak kök neden anlaşıldıktan sonra; aksi hâlde saldırgan geri döner.
- Çıkarılan dersler: suçsuz otopsi (blameless postmortem).
- Şiddet sınıfları: kritik (etki alanı ele geçirme, aktif fidye), yüksek, orta, düşük.
- Teknik dışı boyut: hukuk, yönetim, iletişim; GDPR'da denetim otoritesine 72 saat içinde bildirim.

**Ek açıklama (kaynak dışı):** NIST SP 800-61r2 aynı adımları dört aşamada toplar (hazırlık; tespit ve analiz; sınırlama, kök kazıma ve kurtarma; olay sonrası etkinlik). 2025'teki r3 sürümü ise müdahaleyi NIST CSF 2.0 işlevlerine bağlar.

## Dijital adli bilişim

Üç ilke:

1. **Kanıt bütünlüğü:** bit-bit imaj alınır, inceleme kopyada yapılır; orijinal ve kopyanın karması (hash) eşit olmalı; yazma engelleyici kullanılır.
2. **Uçuculuk sırası:** işlemci kayıtları/önbellek → **RAM** (süreçler, bağlantılar, dosyasız kötücül yazılım, anahtarlar) → ağ durumu/oturumlar → disk → uzak loglar/arşivler. Makineyi hemen kapatmak RAM kanıtını yok eder.
3. **Gözetim zinciri** (chain of custody): delili kimin, ne zaman, nerede tuttuğunun kesintisiz kaydı; tek boşluk delili geçersiz kılabilir.

Süreç: tanımlama → koruma → analiz → raporlama. Windows artefaktları: 4624 başarılı giriş, 4625 başarısız, 4688 süreç oluşturma, 4698 zamanlanmış görev; Linux: `/var/log/auth.log`, `.bash_history`. **Süper zaman çizelgesi** tüm kaynakları tek kronolojide birleştirir.

## Tehdit istihbaratı (CTI)

[IOC](glossary:indicator-of-compromise) somut izdir (hash, IP, alan adı) ve çabuk eskir; **IOA** davranışa odaklanır, daha dayanıklıdır. **Acı Piramidi** (David Bianco, alttan üste): hash, IP, alan adı, ağ/host artefaktları, araçlar, **TTP** (saldırgana en pahalı). **Elmas Modeli**: düşman, yetenek, altyapı, kurban. CTI katmanları: stratejik (yönetim), operasyonel (kampanyalar), taktik (IOC/IOA). Döngü: yönlendirme, toplama, işleme, analiz, yayma, geri bildirim. Atıf zordur (yanlış bayrak), güven düzeyiyle söylenir. Paylaşım: STIX (biçim), TAXII (taşıma). [Sorumlu açıklama](topic:coordinated-vulnerability-disclosure): önce satıcıya bildir, düzeltme süresi tanı.

## Uçtan uca vaka ve alıştırmalardan dersler

Bankadaki zincir: oltalama T1566 → kodlu PowerShell T1059.001 → zamanlanmış görev T1053.005 (EventID 4698) → lsass dökümü T1003 → pass-the-hash T1021 (4624 tür 3) → HTTPS beacon T1071 → sızdırma T1041. Saldırganın 7 halkanın hepsini tamamlaması gerekir; savunanın birini yakalaması yeter.

- Olgun olmayan kuruma önce zafiyet taraması + sızma testi; kırmızı takım sonra.
- Aktif fidye yazılımında: izole et (kapatma), kapsamı belirle, bellek dökümü ve disk imajı al, sonra kök kazı.
- Önce RAM toplanır; disk kalıcıdır.
- Bütçeyi Acı Piramidinin tepesine (TTP) yatır; certutil gibi LOLBin'ler bağlamdan yakalanır.
- Yanlış pozitif çoksa filtre ekle (`secim and not filtre_mesru`) ve sürekli ayarla.
