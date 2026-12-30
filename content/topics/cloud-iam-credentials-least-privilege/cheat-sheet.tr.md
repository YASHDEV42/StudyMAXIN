## Sınav özeti

- Kalıcı erişim anahtarları = bulutun **en sık sızan varlığı** → rol üstlenme + geçici kimlik bilgisi.
- Rolün iki yüzü: **izin politikası** (neye erişir?) + **güven politikası** (kim üstlenebilir?). Örnek: `"Principal": {"Service": "ec2.amazonaws.com"}`, `"Action": "sts:AssumeRole"`.
- `sts:AssumeRole` → kısa ömürlü, kendiliğinden geçersizleşen kimlik bilgisi; kodda/diskte kalıcı anahtar yok. Metadata servisi de bu mantıkla çalışır.
- Sızan anahtarı ilk bulan **botlar** (gitleaks, trufflehog; saniyeler/dakikalar). "Kimse görmemiştir" ölümcül → **derhal iptal + döndür**. En iyisi: kalıcı anahtar üretmemek.
- Desen: kalıcı anahtar `AKIA…`, geçici anahtar `ASIA…` (kitap yalnızca AKIA der; kaynak dışı düzeltme).
- **Federasyon:** sistemin zaten sahip olduğu kimliği bulut kabul eder. İnsan → SSO; iş yükü → OIDC belirteci → geçici kimlik.
- CI/CD: kalıcı anahtar yerine imzalı kısa ömürlü belirteç; bulut depo/dalı doğrular; dakikalık, dar kapsamlı kimlik. **"En güvenli sır, hiç var olmayan sırdır"** (cosign anahtarsız akışıyla aynı felsefe).
- Bulutta "yönetim" = izin meselesi → tek kimlik, tüm ortamı yönetebilir → en az yetki daha kritik.
- **Privilege sprawl:** geri alınmayan geçici geniş izinler, kopyalanan çalışan izinleri → kimse kimin neye eriştiğini bilmez.
- **Yetki yükseltme yolu:** kendine yetki atayabilen kimlik = dolaylı yönetici.
- Önlemler: düzenli denetim, "kullanılmayan izin, alınması gereken izindir", otomatik dönen kısa ömürlü kimlik, **just-in-time access** (gerektiğinde, onaylı, süreli).
- Açık S3 kovaları: hack değil yanlış onay kutusu; "herkese açık" ≠ "kurum içindeki herkese açık". Önlem: varsayılan kapalı + hesap düzeyinde "genel erişimi engelle".
- 5 IAM hatası: kök hesabı günlük kullanmak; MFA atlamak; anahtarı koda gömmek; anahtarı döndürmemek; joker `*` izinler. Ortak payda: kolaylık > güvenlik.
- İşlenmiş örnek: `storage:*` + ele geçirilen kütüphane → tüm depolama sızar; tek kovaya yazma yeterliydi → derinlemesine savunma.
