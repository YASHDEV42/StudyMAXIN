## Konteyner neden doğdu?

"Benim makinemde çalışıyordu" sorunu: uygulama geliştiricinin bilgisayarında çalışır, sunucuda farklı kütüphane sürümleri ve ayarlar yüzünden çöker. Konteyner (container), uygulamayı bağımlılıklarıyla birlikte taşınabilir bir paket hâline getirerek bu sorunu çözer; en yaygın aracı **Docker**'dır. Bulutun esnekliğinden tam yararlanmak için yazılımın da bu şekilde taşınabilir olması gerekir.

## Köken: chroot'tan Docker'a

Konteyner ani bir icat değil, işletim sistemi yalıtımının uzun evrimidir:

1. **chroot** fikri: bir sürecin gördüğü dosya sistemi kökünü daraltıp onu küçük bir alt ağaca "hapsetmek".
2. Farklı işletim sistemlerinde daha güçlü yalıtım sağlayan "hapishane" (jail) ve "bölge" (zone) kavramları.
3. Linux çekirdeğinin iki yeteneğinin olgunlaşması: **ad alanları** ([namespaces](glossary:linux-namespace)) ve **kaynak grupları** ([cgroups](glossary:cgroup)).

Docker'ın 2013'teki katkısı bu çekirdek yeteneklerini icat etmek değildi; onları herkesin kullanabileceği bir araç ve ortak bir **paketleme biçimi** (imaj) etrafında birleştirmekti.

## Ad alanları: sürecin daraltılmış dünyası

Ad alanı, bir sistem kaynağının görünümünü dilimlere ayırır; içindeki süreç yalnızca kendi dilimini görür. Örneğin PID ad alanında konteynerin ilk süreci kendini PID 1 sanar ve ana sistemin diğer süreçlerini görmez. Bir konteyner birçok ad alanını aynı anda kullanır:

| Ad alanı      | Neyi yalıtır?                   | Güvenlik anlamı                                    |
| ------------- | ------------------------------- | -------------------------------------------------- |
| PID           | Süreç kimlikleri                | Ana sistemin süreçlerini göremez/öldüremez         |
| Mount (mnt)   | Dosya sistemi bağlama noktaları | Yalnızca kendi dosya ağacını görür                 |
| Network (net) | Ağ arayüzleri, portlar          | Her konteynerin kendi sanal ağ yığını olur         |
| UTS           | Ana bilgisayar adı              | Konteyner adını değiştirse ana sistem etkilenmez   |
| IPC           | Süreçler arası iletişim         | Paylaşımlı bellek ve kuyruklar yalıtılır           |
| User          | Kullanıcı/grup kimlikleri       | Konteyner içindeki root dışarıda yetkisiz olabilir |
| Cgroup        | Kaynak grubu görünümü           | Konteyner kendi kaynak sınırlarını çıplak göremez  |

**En kritik satır kullanıcı ad alanıdır (user namespace).** Doğru yapılandırıldığında konteyner içindeki root (UID 0), ana sistemde sıradan, yetkisiz bir kullanıcıya (ör. UID 100000) eşlenir. Saldırgan içeride root olsa da dışarıda "bir hiç"tir; bu, kaçış hasarını ciddi biçimde sınırlar.

Ad alanları Docker olmadan da yaratılabilir:

```bash
sudo unshare --pid --net --mount --uts --ipc --fork bash
hostname konteyner-1   # UTS: yalnızca bu dünyayı etkiler
ps aux                 # PID ad alanı: ilk süreç kendini 1 sanır
lsns                   # etkin ad alanlarını listeler
```

Sonuç: "konteyner" dediğimiz şey, özünde birçok ad alanıyla çevrelenmiş ve kaynakları sınırlanmış **sıradan Linux süreçleridir**. Docker bu ad alanlarını birlikte ayarlayıp üstüne imaj ve ağ kolaylıkları ekler.

**Ek açıklama (kaynak dışı):** Kitaptaki örnekte açıklama "kullanıcı ad alanı" der ama komutta `--user` yoktur, `--ipc` vardır; kullanıcı ad alanı için `--user` (çoğu zaman `--map-root-user` ile) eklenmelidir. Ayrıca `ps` bilgiyi `/proc`'tan okur; yeni bir proc dosya sistemi bağlanmazsa (`--mount-proc`) `ps aux` hâlâ ana sistemin süreçlerini gösterir. Kitaptaki "neredeyse hiç süreç yok" çıktısı `unshare ... --fork --mount-proc bash` ile elde edilir.

## Kaynak grupları (cgroups): tüketimi sınırlamak

Ad alanları **görünürlüğü** yalıtır; cgroup'lar **tüketimi** sınırlar. Bir cgroup, süreç grubunun kullanabileceği CPU, bellek, disk G/Ç ve süreç (PID) sayısına tavan koyar. Bu, "gürültücü komşu" ve hizmet reddi ([DoS](glossary:denial-of-service)) sorunlarına karşı savunmadır: sınırsız bir konteyner tüm belleği/CPU'yu tüketip komşularını aç bırakabilir.

```bash
docker run --memory=256m --cpus=0.5 --pids-limit=128 --name=web nginx
cat /sys/fs/cgroup/memory.max   # cgroup v2 altında: 268435456
```

256 MB = 256 × 1024 × 1024 = **268435456 bayt**. Sınırı aşan konteyner OOM-killer ile durdurulur; böylece tek konteyner makineyi çökertemez. `--pids-limit` süreç bombasına (fork bomb) karşı korur.

İki temel sınır: **ne görebilirim?** (ad alanı) ve **ne kadar tüketebilirim?** (cgroup). Ama ikisi de **aynı çekirdek** üzerinde çalışır; çekirdekteki bir açık her iki sınırı da aşan bir kaçışa yol açabilir.

## İmajlar ve katmanlar

Konteyner bir **imajdan** (image) üretilir. İmaj salt-okunur bir şablondur ve **katmanlardan** (layers) oluşur; her katman bir öncekinin üzerine yapılan değişikliktir:

1. Minimal taban işletim sistemi
2. Çalışma zamanı (ör. dil ortamı)
3. Bağımlılıklar (kütüphaneler)
4. Uygulama kodu

Çalışırken en üste ince, **geçici yazılabilir katman** eklenir; konteyner silinince bu katmandaki değişiklikler kaybolur.

Dockerfile'da katman üreten komutlar `FROM`, `RUN`, `COPY`'dir (`WORKDIR`, `CMD` meta veridir):

```dockerfile
FROM python:3.12-slim              # Katman 1: taban imaj
WORKDIR /app                       # meta veri
COPY requirements.txt .            # Katman 2: bağımlılık listesi
RUN pip install -r requirements.txt  # Katman 3: kütüphaneler
COPY . .                           # Katman 4: uygulama kodu
CMD ["python", "app.py"]           # meta veri: çalışma komutu
```

`docker history <imaj>` katmanları ve boyutlarını (ör. taban 123MB, pip katmanı 58MB, kod 4.2MB) Dockerfile ile aynı sırada gösterir; imajın neden şiştiğini bulmanın ilk aracıdır. Bağımlılık listesini kodun **önünde** kopyalamak, kod her değiştiğinde 58MB'lık pip katmanının yeniden kurulmasını önbellek sayesinde engeller.

### Katmanların güvenlik sonuçları

- **Verimlilik:** ortak katmanlar imajlar arasında paylaşılır; yalnızca değişen katman yeniden inşa edilip indirilir.
- **Her katman bir sorumluluktur:** aylar önce yayımlanmış, güncellenmemiş bir taban imaj, o katmandaki bilinen tüm açıkları uygulamana miras bırakır.
- **Katmanlar kalıcıdır:** bir katmanda eklenen dosya (ör. bir sır) sonraki katmanda "silinse" bile önceki katmanda durur ve imaja erişen herkes onu geri çıkarabilir.

### Birleşik dosya sistemi: OverlayFS

Katmanlar çalışma anında **union filesystem** ile (Linux'ta çoğunlukla **OverlayFS**) tek dosya sistemi gibi görünür:

- `lowerdir`: alttaki salt-okunur katmanlar
- `upperdir`: üstteki ince yazılabilir katman
- `merged`: konteynerin gördüğü birleşik görünüm

Dosya değiştirilince **kopyala-yaz** (copy-on-write) ile önce üst katmana kopyalanır, değişiklik orada yapılır; alttaki katman değişmez. Silinen dosya için üst katmana bir **whiteout** (silme işareti) konur; dosya alt katmanda fiziksel olarak durur, yalnızca birleşik görünümde gizlenir. İmaja giren bir sırrın "silinse" bile kurtarılabilmesinin çekirdek düzeyindeki nedeni budur (bkz. [konteyner sertleştirme](topic:cloud-container-hardening)).
