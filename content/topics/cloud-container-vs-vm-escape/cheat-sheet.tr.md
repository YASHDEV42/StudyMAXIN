## Sınav özeti

- **VM:** kendi tam İS + kendi çekirdeği; ağır, yavaş başlar, güçlü yalıtım (misafir İS + hipervizör = iki sınır).
- **Konteyner:** ana sistemin **tek çekirdeğini paylaşır**; ad alanı + cgroup ile kullanıcı alanında yalıtım; hafif ama ince sınır.

| Ölçüt     | VM                | Konteyner                |
| --------- | ----------------- | ------------------------ |
| Başlangıç | saniye–dakika     | milisaniye–saniye        |
| Boyut     | GB                | MB                       |
| Yoğunluk  | onlarca/makine    | yüzlerce/makine          |
| Yüzey     | tam İS            | minimal olabilir         |
| Kaçış     | düşük (iki sınır) | çekirdek açığında yüksek |

- İkisi rakip değil, denge noktası: çok güvenilmez iş yükü → VM veya sandbox ("kum havuzu") çalışma zamanı; çeviklik → konteyner.
- **Container escape:** konteynerden ana sisteme ve oradan tüm komşu konteynerlere ulaşmak.
- Kaçışın üç yolu: (1) yanlış yapılandırma — `--privileged`, Docker soketi veya kök dosya sistemi bağlamak (çekirdek açığı gerekmez); (2) aşırı çekirdek yeteneği; (3) paylaşılan çekirdek/çalışma zamanı zafiyeti (en tehlikeli).
- **CVE-2019-5736:** runc; ana sistemdeki runc ikilisinin üzerine yazarak ana sistemde kod çalıştırma.
- **Dirty Pipe, CVE-2022-0847:** Linux çekirdeği; salt-okunur verinin üzerine yazma → ayrıcalık yükseltme/kaçış.
- Ders: konteyner yalıtımı çekirdek kadar sağlam; bir konteynerin güvenliği = tüm makinenin güvenliği.
- Savunma: root olmayan + yeteneği düşürülmüş konteyner, hızlı yama, seccomp + MAC profilleri, güvenilmez iş yükü için hafif VM'li sandbox çalışma zamanı. Hiçbiri tek başına yetmez → katmanlı savunma.
