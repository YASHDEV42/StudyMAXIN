## Sınav özeti

- Konteyner, "benim makinemde çalışıyordu" sorununu çözer; en yaygın araç Docker (2013).
- Evrim: chroot (dosya sistemi kökünü daraltma) → jail/zone → Linux **namespaces + cgroups** → Docker.
- Docker'ın katkısı: çekirdek yeteneklerini icat etmek değil, araç + **paketleme biçimi** (imaj) etrafında birleştirmek.
- **Ad alanı = görünürlük**, **cgroup = tüketim**. İkisi de aynı çekirdekte çalışır → çekirdek açığı ikisini de aşabilir.
- Konteyner = ad alanlarıyla çevrili, kaynakları sınırlı sıradan Linux süreçleri.

| Ad alanı | Yalıttığı                          |
| -------- | ---------------------------------- |
| PID      | Süreç kimlikleri (ilk süreç PID 1) |
| mnt      | Bağlama noktaları / dosya ağacı    |
| net      | Ağ arayüzleri, portlar             |
| UTS      | Ana bilgisayar adı                 |
| IPC      | Paylaşımlı bellek, kuyruklar       |
| User     | UID/GID eşlemesi                   |
| Cgroup   | Kaynak grubu görünümü              |

- **En kritik: user namespace** → içerideki root (UID 0) dışarıda yetkisiz UID'ye (ör. 100000) eşlenir; kaçış hasarı sınırlanır.
- `unshare --pid --net --mount --uts --ipc --fork bash` ile araçsız ad alanı; `lsns` listeler. (Kaynak dışı not: user ad alanı için `--user`, temiz `ps` çıktısı için `--mount-proc` gerekir.)
- cgroup: CPU, bellek, disk G/Ç, PID tavanı → gürültücü komşu ve DoS savunması.
- `--memory=256m` → `memory.max` = 268435456 bayt; aşan konteyner OOM-killer ile durur. `--pids-limit=128` süreç bombasına karşı.
- İmaj = salt-okunur katmanlar (taban OS → çalışma zamanı → bağımlılıklar → kod) + çalışırken geçici yazılabilir katman.
- Katman üreten komutlar: `FROM`, `RUN`, `COPY`; `WORKDIR`, `CMD` meta veri. `docker history` katmanları gösterir.
- Bağımlılıkları kodun önünde kopyala → önbellek, daha az yeniden kurulum.
- Güncellenmemiş taban imaj = o katmandaki tüm bilinen açıklar miras.
- **Katmanlar kalıcı**: sonradan silinen sır önceki katmanda durur.
- OverlayFS: `lowerdir` (salt-okunur) + `upperdir` (yazılabilir) = `merged`; değişiklik **copy-on-write**, silme **whiteout** işareti (dosya alt katmanda kalır).
