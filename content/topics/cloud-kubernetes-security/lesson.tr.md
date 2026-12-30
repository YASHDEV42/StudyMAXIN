## Neden orkestrasyon?

Birkaç konteyneri elle yönetmek kolaydır; ama binlerce konteyneri farklı makinelerde çalıştırmak, aralarında yük dağıtmak, çökeni yeniden ayağa kaldırmak elle yapılamaz. Bu işi **orkestrasyon** (orchestration) araçları üstlenir; fiilî standart **Kubernetes**'tir.

## Mimariye kısa bakış

- **Kontrol düzlemi (control plane):** kümenin beyni.
  - **API sunucusu:** kümedeki her işlemin geçtiği merkezî kapı.
  - **etcd:** kümenin durumunun tutulduğu depo — **secrets dâhil**.
  - **Zamanlayıcı (scheduler):** iş yüklerini uygun düğümlere yerleştirir.
- **İşçi düğümleri (worker nodes):** iş yüklerinin gerçekten çalıştığı makineler.
- **Pod:** en küçük dağıtım birimi; bir veya birkaç konteyneri birlikte barındıran kabuk.

Kubernetes güvenliğinin kalbi iki sorudur: API sunucusuna **kim neyi yapabilir** (RBAC) ve Pod'lar **ne kadar yetkiyle** çalışır (Pod güvenliği). Bunlara ağ politikaları ve sır yönetimi eklenir.

## RBAC: kimin neye izni var?

[RBAC](glossary:role-based-access-control) (Role-Based Access Control), kimin hangi kaynaklarda hangi eylemleri yapabileceğini roller aracılığıyla tanımlar; IAM'deki [en az yetkinin](glossary:least-privilege) Kubernetes karşılığıdır. Üç parça:

1. **Rol** (Role / ClusterRole): hangi kaynakta hangi eylemler (verbs)
2. **Özne** (subject): kullanıcı ya da hizmet hesabı (ServiceAccount)
3. **Bağlama** (RoleBinding / ClusterRoleBinding): rolü özneye bağlar

Dar, en az yetkili örnek:

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  namespace: uygulama
  name: pod-okuyucu
rules:
  - apiGroups: [""]
    resources: ["pods"]
    verbs: ["get", "list", "watch"] # yazma/silme yok
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  namespace: uygulama
  name: izleme-pod-okuyucu
subjects:
  - kind: ServiceAccount
    name: izleme
    namespace: uygulama
roleRef:
  kind: Role
  name: pod-okuyucu
  apiGroup: rbac.authorization.k8s.io
```

Gücü kapsamındadır: **Role** (ClusterRole değil) → yalnızca `uygulama` ad alanında geçerli; fiiller yalnızca okuma; yetki yalnızca `izleme` hizmet hesabına.

Tehlikeli "kolaylık" bağlaması:

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: her-seye-yetki
subjects:
  - kind: ServiceAccount
    name: web # internete açık iş yükü
    namespace: uygulama
roleRef:
  kind: ClusterRole
  name: cluster-admin # tüm küme üzerinde sınırsız yetki
  apiGroup: rbac.authorization.k8s.io
```

İnternete açık web Pod'u en olası giriş noktasıdır; ele geçirilirse saldırgan her Pod'u okur, **her sırrı alır**, istediği iş yükünü çalıştırır — tüm kümeyi devralır. Denetimlerde `cluster-admin` içeren bir **ClusterRoleBinding**, IAM'deki `"Action": "*"` gibi ilk aranan tehlike işaretidir.

## Ağ politikaları (network policies)

Varsayılan olarak bir kümedeki **her Pod her Pod ile serbestçe konuşabilir** ("düz ağ"). Web Pod'una giren saldırgan engelsiz veritabanı Pod'una ulaşır. Ağ politikaları hangi Pod'un hangisiyle, hangi portta konuşacağını kısıtlar; ağ katmanında en az yetkidir ([mikrosegmentasyon](glossary:microsegmentation)). Olgun yaklaşım: **önce her şeyi kapat, sonra gerekeni aç.**

```yaml
# 1) Varsayılan-ret: ad alanındaki tüm Pod'lara giriş/çıkış kapalı
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: varsayilan-ret
  namespace: uygulama
spec:
  podSelector: {} # tüm Pod'lar
  policyTypes: ["Ingress", "Egress"] # kural yok → her şey reddedilir
---
# 2) Yalnız web → veritabanı, yalnız 5432
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: db-yalniz-web
  namespace: uygulama
spec:
  podSelector:
    matchLabels: { rol: veritabani }
  policyTypes: ["Ingress"]
  ingress:
    - from:
        - podSelector:
            matchLabels: { rol: web }
      ports:
        - protocol: TCP
          port: 5432
```

Sonuç: veritabanı Pod'u yalnızca `rol: web` etiketli Pod'lardan ve yalnızca TCP 5432'den bağlantı kabul eder; web Pod'u ele geçirilse bile yanal hareket dar bir koridora sıkışır.

**Ek açıklama (kaynak dışı):** Varsayılan-ret politikası **Egress**'i de kapattığı için, yalnızca veritabanına giriş açmak yetmez: web Pod'larının veritabanına 5432'den **çıkışına** izin veren bir Egress kuralı (ve genellikle DNS için UDP/TCP 53 çıkışı) da gerekir; aksi hâlde meşru bağlantı da kesilir. Ayrıca NetworkPolicy nesneleri ancak bunları uygulayan bir ağ eklentisi (CNI) varsa etkilidir.

## Pod güvenliği ve securityContext

Pod güvenliği, Pod'ların hangi ayrıcalıklarla çalışabileceğini sınırlar: root çalışmayı yasaklamak, ayrıcalıklı Pod'lara izin vermemek, ana sistemin dosya sistemine/ağına doğrudan erişimi engellemek, yalnızca gerekli çekirdek yeteneklerine izin vermek. Bunlar [konteyner sertleştirme](topic:cloud-container-hardening) ilkelerinin küme düzeyinde dayatılmış hâlidir.

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: web
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 10001
    seccompProfile:
      type: RuntimeDefault # tehlikeli sistem çağrılarını kısıtla
  containers:
    - name: web
      image: benim-uygulama:1.4.2
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]
```

### Pod Güvenlik Standartları (Pod Security Standards)

Kurallar tek tek elle değil, üç hazır düzeyle sunulur; bir ad alanı bir düzeye sabitlenince uymayan Pod'lar kabul edilmez:

| Düzey      | Ne dayatır?                                                          |
| ---------- | -------------------------------------------------------------------- |
| privileged | Neredeyse hiç kısıt yok — yalnızca güvenilir altyapı iş yükleri için |
| baseline   | Bilinen en tehlikeli ayarları (ayrıcalıklı mod, ana ağ/PID) yasaklar |
| restricted | En sıkı: root olmayan çalışma, yetenek düşürme vb. zorunlu           |

Üretim için hedef **restricted**'tır. Düzeyi ad alanına dayatmak, her ekibin her Pod'da doğru ayarı hatırlamasına bağlı kırılgan disiplini otomatik bir kurala çevirir.

**Ek açıklama (kaynak dışı):** Kaynak restricted düzeyinin "salt-okunur kök" de dayattığını söyler; Kubernetes'in resmî restricted profilinde `readOnlyRootFilesystem` **zorunlu değildir**. Restricted'ın istediği başlıca ayarlar: `runAsNonRoot: true`, `allowPrivilegeEscalation: false`, `capabilities.drop: ["ALL"]` (yalnızca NET_BIND_SERVICE eklenebilir), `seccompProfile` RuntimeDefault/Localhost ve izinli birim türleri. Salt-okunur kök yine iyi bir uygulamadır. Düzey, ad alanına `pod-security.kubernetes.io/enforce: restricted` etiketiyle uygulanır.

## Sırlar: base64 şifreleme değildir

Kubernetes'in yerleşik **Secret** nesnesi, adının aksine veriyi varsayılan olarak yalnızca **base64** ile kodlar — bu şifreleme değil, herkesin anında geri çevirebileceği bir gösterimdir.

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: db-parola
type: Opaque
data:
  parola: UzNuR2l6bGk= # "S3nGizli" kodlanmış, şifrelenmemiş
```

```bash
echo "UzNuR2l6bGk=" | base64 -d
# S3nGizli
```

Nesneyi ya da onu tutan **etcd**'yi gören herkes sırrı neredeyse düz metin okur. Çözüm: etcd'yi **diskte şifrelemek** (encryption at rest), erişimi **RBAC** ile sıkı kısıtlamak ve mümkünse **harici bir sır kasası** kullanmak.

## En yaygın Kubernetes yanlış yapılandırmaları

- Aşırı geniş RBAC (cluster-admin savurganlığı)
- Hiç ağ politikası olmaması (düz ağ)
- Root veya ayrıcalıklı çalışan Pod'lar
- API sunucusunun/yönetim panelinin kimlik doğrulamasız internete açılması
- Şifrelenmemiş secrets
- Güncellenmemiş, açık taşıyan imajlar

Her madde tek bir kontrolle kapatılabilir, ama hepsi birlikte uygulanmadıkça küme güvenli sayılmaz.

## Güncel araçlar (2025 itibarıyla)

- **eBPF tabanlı çalışma zamanı tespiti:** çekirdeği değiştirmeden sistem çağrılarını ve ağ olaylarını gözler; beklenmeyen ağ bağlantısı ya da konteyner içinde kabuk açılması gibi davranışlarda anında uyarı üretir.
- **Politika-kod-olarak** (policy as code): kurallar kümeye kod olarak uygulanır; kural dışı kaynaklar daha oluşturulmadan bir **kabul kontrolörü** (admission controller) tarafından reddedilir.

Bu araçlar güvenliği tek seferlik denetim listesinden sürekli, otomatik bir sürece çevirir: güvenlik bir ürün değil, bir süreçtir.
