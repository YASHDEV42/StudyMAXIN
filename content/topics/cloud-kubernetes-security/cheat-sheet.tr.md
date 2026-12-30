## Sınav özeti

- Kubernetes = orkestrasyonun fiilî standardı (çok makinede konteyner yerleştirme, yük dağıtma, çökeni yeniden başlatma).
- **Kontrol düzlemi:** API sunucusu (her işlemin geçtiği kapı), **etcd** (küme durumu, **secrets dâhil**), zamanlayıcı. **İşçi düğümleri** iş yükünü çalıştırır. **Pod** = en küçük dağıtım birimi.
- Güvenliğin kalbi: API'de kim neyi yapabilir (RBAC) + Pod'lar ne kadar yetkiyle çalışır.
- **RBAC üç parça:** Rol (kaynak + verbs) + Özne (kullanıcı/ServiceAccount) + Bağlama.
- **Role** tek ad alanında; **ClusterRole** tüm kümede. Dar örnek: `pods` üzerinde `get/list/watch`, tek ServiceAccount.
- Tehlike işareti: `cluster-admin` içeren **ClusterRoleBinding** (IAM'deki `"Action": "*"` gibi); internete açık Pod ele geçirilirse tüm küme, tüm sırlar gider.
- **Varsayılan ağ düzdür:** her Pod her Pod ile konuşur → yatay hareket kolay.
- NetworkPolicy: önce **varsayılan-ret** (`podSelector: {}`, Ingress+Egress, kural yok), sonra dar izin (`rol: web` → `rol: veritabani`, TCP **5432**).
- Kaynak dışı not: varsayılan-ret Egress'i de kapattığı için web için 5432 çıkış (ve DNS) izni de gerekir; politika CNI desteği ister.
- securityContext: `runAsNonRoot: true`, `runAsUser: 10001`, `seccompProfile: RuntimeDefault`, `allowPrivilegeEscalation: false`, `readOnlyRootFilesystem: true`, `capabilities.drop: ["ALL"]`.
- **Pod Security Standards:** privileged (kısıt yok) < baseline (ayrıcalıklı mod, host ağı/PID yasak) < **restricted** (en sıkı, üretim hedefi). Ad alanına dayatılır → uymayan Pod kabul edilmez.
- Kaynak dışı not: resmî restricted profili `readOnlyRootFilesystem`'ı zorunlu kılmaz.
- **Secret = base64, şifreleme DEĞİL:** `UzNuR2l6bGk=` → `S3nGizli`. Çözüm: etcd'yi diskte şifrele + RBAC ile kısıtla + harici sır kasası.
- Yaygın hatalar: geniş RBAC, ağ politikası yok, root/ayrıcalıklı Pod, kimlik doğrulamasız açık API/panel, şifresiz secrets, eski imajlar.
- Güncel: **eBPF** çalışma zamanı tespiti (beklenmeyen bağlantı, içeride kabuk); **policy as code** + **admission controller** kural dışı kaynağı oluşmadan reddeder.
