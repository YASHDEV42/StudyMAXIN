## Sınav özeti

- Trusting Trust: derleyici hedefe arka kapı ekleyebilir; derleyici kaynağı da kendini yeniden üreten davranışı gizleyebilir.
- Köken (kaynak dışı): Ken Thompson, “Reflections on Trusting Trust”, 1983 Turing Ödülü konuşması (CACM, Ağustos 1984); Thompson böyle bir derleyiciyi gerçekten yazdığını belirtti.
- Kaynak kod incelemesi, build zinciri ve ikili doğrulamasının yerine geçmez.
- Güven zinciri: compiler, assembler, linker, library, build script, CI, bağımlılıklar, imza anahtarı.
- Reproducible build aynı girdilerin aynı çıktısını karşılaştırır; kötü girdiyi/araç zincirini tek başına kanıtlamaz.
- DDC bağımsız derleme karşılaştırmasıdır; bootstrap varsayımları vardır.
- İmza bütünlük ve kaynağı doğrular; imzalayanın güvenilirliğini varsayar.
- XZ CVE-2024-3094 (kaynak dışı): xz/liblzma 5.6.0–5.6.1; bazı dağıtımlarda `libsystemd` → `liblzma` yoluyla OpenSSH `sshd` hedeflendi; Mart 2024’te Andres Freund sshd yavaşlığı/CPU kullanımından fark etti; “Jia Tan” kimliğiyle yıllarca süren sosyal mühendislik; tetikleyici `build-to-host.m4` yalnızca release tarball’da, yük Git’teki ikili test dosyalarında.
