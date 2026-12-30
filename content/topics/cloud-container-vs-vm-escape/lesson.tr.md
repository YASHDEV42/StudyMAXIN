## Konteyner mi, sanal makine mi?

Konteyneri anlamanın en iyi yolu onu sanal makineyle (VM) karşılaştırmaktır.

- **Sanal makine:** sanallaştırma katmanı (hipervizör) üzerinde kendi tam işletim sistemini ve **kendi çekirdeğini** çalıştırır. Güçlü ama ağır bir yalıtım.
- **Konteyner:** aynı makinedeki tüm konteynerler ana sistemin **tek çekirdeğini paylaşır**; yalnızca kullanıcı alanında, [ad alanları ve cgroup'larla](topic:cloud-containers-namespaces) birbirinden yalıtılır. Hafif, hızlı başlar, yoğun paketlenir; ama yalıtım sınırı incedir.

Katman yığınları:

- VM: fiziksel donanım → ana işletim sistemi → sanallaştırma katmanı → her VM'de misafir İS (tam çekirdek) → uygulama
- Konteyner: fiziksel donanım → ana işletim sistemi (tek çekirdek) → konteyner çalışma zamanı → her konteynerde uygulama + bağımlılıklar

| Ölçüt            | Sanal Makine                 | Konteyner                         |
| ---------------- | ---------------------------- | --------------------------------- |
| Çekirdek         | Kendi çekirdeği              | Ana sistemin çekirdeğini paylaşır |
| Yalıtım          | Güçlü (sanallaştırma sınırı) | Daha ince (ad alanı + cgroup)     |
| Başlangıç süresi | Saniyeler–dakikalar          | Milisaniyeler–saniyeler           |
| Boyut            | Gigabaytlar                  | Megabaytlar                       |
| Yoğunluk         | Makine başına onlarca        | Makine başına yüzlerce            |
| Saldırı yüzeyi   | Tam işletim sistemi          | Minimal olabilir (küçük imaj)     |
| Kaçış riski      | Düşük (iki sınır)            | Çekirdek açığında daha yüksek     |

VM'den çıkmak için saldırganın hem misafir işletim sistemini hem sanallaştırma katmanını aşması gerekir (iki sınır). Konteynerde ise paylaşılan çekirdekteki **tek bir zafiyet** kaçış için yeterli olabilir.

İkisi rakip değil, farklı denge noktalarıdır: çok güvenilmez iş yükleri için VM veya ek yalıtım katmanı (**sandbox / "kum havuzu" konteyner çalışma zamanları**), çeviklik için konteyner seçilir. Genel yalıtım fikri için bkz. [Sandbox ve süreç yalıtımı](topic:sandboxing-isolation).

## Konteyner kaçışı (container escape)

Konteyner kaçışı, saldırganın ele geçirdiği konteynerin sınırını aşıp ana sisteme — dolayısıyla o makinedeki **tüm diğer konteynerlere** — ulaşmasıdır. Üç tipik yol:

1. **Yanlış yapılandırma:** ayrıcalıklı (privileged) modda çalışan ya da ana sistemin bir dizinini — özellikle **Docker soketini** veya **kök dosya sistemini** — bağlamış konteyner zaten yarı açık bir kapıdır; çekirdek açığına bile gerek kalmaz.
2. **Aşırı yetenek:** gereksiz çekirdek yetenekleriyle ([Linux capabilities](glossary:linux-capability)) çalışan konteyner, saldırgana normalde erişemeyeceği ayrıcalıklı işlemleri açar.
3. **Paylaşılan çekirdekte zafiyet (en tehlikelisi):** çekirdekte ya da konteyner çalışma zamanında tek bir açık yalıtımı tümüyle çökertebilir.

### Gerçek örnekler

| Açık                       | Yıl  | Nerede                                 | Etki                                                                                                                           |
| -------------------------- | ---- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| CVE-2019-5736              | 2019 | runc (yaygın konteyner çalışma zamanı) | Kötü niyetli konteyner ana sistemdeki runc ikili dosyasının üzerine yazıp ana sistemde kod çalıştırabiliyordu → doğrudan kaçış |
| Dirty Pipe (CVE-2022-0847) | 2022 | Linux çekirdeği                        | Salt-okunur olması gereken verinin üzerine yazmaya izin veriyordu; yetkisiz süreç bile ayrıcalık yükseltip kaçış deneyebilirdi |

Ders: **konteyner yalıtımı altındaki çekirdek kadar sağlamdır**; çekirdek paylaşıldığı için bir konteynerin güvenliği aslında tüm makinenin güvenliğidir.

## Kaçışa karşı katmanlı savunma

- **Root olmayan, yeteneği düşürülmüş** konteynerler çalıştırmak → kaçışın başlangıç zeminini daraltır.
- Ana sistemi ve çalışma zamanını **hızla yamalamak** → bilinen açıkları kapatır.
- [seccomp](glossary:seccomp) ve **zorunlu erişim kontrolü** ([MAC](glossary:mandatory-access-control)) profilleriyle tehlikeli sistem çağrılarını kısmak.
- Gerçekten güvenilmez iş yükleri için konteyneri **hafif bir sanal makinede** çalışan "kum havuzu" çalışma zamanlarıyla sarmalamak.

Hiçbiri tek başına kaçışı imkânsız kılmaz; birlikte saldırganın önündeki engelleri katbekat artırır ([derinlemesine savunma](glossary:defense-in-depth)). Bu önlemlerin imaj ve çalışma zamanı ayarları [konteyner sertleştirme](topic:cloud-container-hardening) konusunda somutlaşır.

**Ek açıklama (kaynak dışı):** Kitap "kum havuzu" çalışma zamanlarının adını vermez; yaygın örnekler gVisor (kullanıcı alanında çekirdek benzeri katman) ve Kata Containers'tır (her konteyner/pod için hafif VM).
