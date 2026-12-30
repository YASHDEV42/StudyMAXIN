## لماذا التنسيق orchestration؟

إدارة بضع حاويات يدوياً سهلة، لكن تشغيل آلاف الحاويات على أجهزة مختلفة وتوزيع الحمل بينها وإعادة تشغيل ما ينهار لا يمكن يدوياً. هذا عمل أدوات **التنسيق** orchestration (orkestrasyon)، ومعيارها الفعلي **Kubernetes**.

## نظرة سريعة على البنية

- **مستوى التحكم** control plane (kontrol düzlemi): عقل العنقود.
  - **خادم API:** البوابة المركزية التي تمرّ منها كل عملية في العنقود.
  - **etcd:** المخزن الذي تُحفظ فيه حالة العنقود — **بما فيها الأسرار secrets**.
  - **المجدول scheduler:** يضع أحمال العمل على العُقد المناسبة.
- **العُقد العاملة** worker nodes (işçi düğümleri): الأجهزة التي تعمل عليها أحمال العمل فعلاً.
- **Pod:** أصغر وحدة نشر؛ غلاف يضم حاوية واحدة أو أكثر.

قلب أمن Kubernetes سؤالان: **من يستطيع فعل ماذا** عبر خادم API (RBAC)، و**بأي صلاحيات** تعمل الـ Pods (أمن الـ Pod)، ويُضاف إليهما سياسات الشبكة وإدارة الأسرار.

## RBAC: من يملك الإذن بماذا؟

[RBAC](glossary:role-based-access-control) أي التحكم بالوصول المبني على الأدوار (Rol Tabanlı Erişim Kontrolü) يحدد عبر الأدوار من يستطيع تنفيذ أي أفعال على أي موارد؛ وهو مقابل [الحد الأدنى من الصلاحيات](glossary:least-privilege) في IAM داخل Kubernetes. يتكوّن من ثلاثة أجزاء:

1. **الدور** Role أو ClusterRole: أي أفعال verbs على أي موارد
2. **الفاعل** subject: مستخدم أو حساب خدمة ServiceAccount
3. **الربط** RoleBinding أو ClusterRoleBinding: يربط الدور بالفاعل

مثال ضيّق بأقل صلاحية:

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  namespace: uygulama
  name: pod-okuyucu
rules:
  - apiGroups: [""]
    resources: ["pods"]
    verbs: ["get", "list", "watch"] # لا كتابة ولا حذف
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

قوته في نطاقه: هو **Role** وليس ClusterRole، أي صالح فقط في مساحة الأسماء `uygulama`؛ الأفعال قراءة فقط؛ والصلاحية لحساب الخدمة `izleme` وحده.

أما ربط "الراحة" الخطير فهو:

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: her-seye-yetki
subjects:
  - kind: ServiceAccount
    name: web # حمل عمل مكشوف للإنترنت
    namespace: uygulama
roleRef:
  kind: ClusterRole
  name: cluster-admin # صلاحية غير محدودة على العنقود كله
  apiGroup: rbac.authorization.k8s.io
```

الـ Pod المكشوف للإنترنت هو نقطة الدخول الأرجح؛ إن اختُرق فالمهاجم يقرأ كل Pod، و**يأخذ كل سرّ**، ويشغّل ما يشاء — أي يستولي على العنقود كله. في التدقيق يكون ClusterRoleBinding الذي يحوي `cluster-admin` أول علامة خطر يُبحث عنها، تماماً مثل `"Action": "*"` في IAM.

## سياسات الشبكة network policies

افتراضياً **يستطيع كل Pod التحدث مع كل Pod** ("شبكة مسطّحة")، فمن يخترق Pod الويب يصل إلى Pod قاعدة البيانات بلا عائق. سياسات الشبكة (ağ politikaları) تقيّد من يتحدث مع من وعلى أي منفذ، أي تطبّق الحد الأدنى من الصلاحيات على طبقة الشبكة ([التقسيم الدقيق](glossary:microsegmentation)). النهج الناضج: **أغلق كل شيء أولاً ثم افتح الضروري فقط.**

```yaml
# 1) الرفض الافتراضي: الدخول والخروج مغلقان لكل Pod في المساحة
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: varsayilan-ret
  namespace: uygulama
spec:
  podSelector: {}
  policyTypes: ["Ingress", "Egress"] # لا قواعد ← كل شيء مرفوض
---
# 2) web ← قاعدة البيانات فقط، وعلى المنفذ 5432 فقط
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

النتيجة: لا يقبل Pod قاعدة البيانات اتصالاً إلا من Pods الموسومة `rol: web` وعلى TCP 5432 فقط؛ فحتى لو اختُرق Pod الويب تنحصر الحركة الجانبية في ممر ضيّق مرسوم مسبقاً.

**توضيح خارج المصدر:** بما أن سياسة الرفض الافتراضي تغلق **Egress** أيضاً، فلا يكفي فتح الدخول إلى قاعدة البيانات؛ يلزم كذلك قاعدة Egress تسمح لـ Pods الويب بالخروج إلى قاعدة البيانات على 5432 (وغالباً إلى DNS على المنفذ 53)، وإلا انقطع الاتصال المشروع أيضاً. كما أن سياسات الشبكة لا تعمل إلا مع إضافة شبكة CNI تطبّقها.

## أمن الـ Pod وsecurityContext

أمن الـ Pod يحدد بأي امتيازات تعمل الـ Pods: منع التشغيل كـ root، ومنع الـ Pods المميّزة، ومنع الوصول المباشر لنظام ملفات المضيف أو شبكته، والسماح بالقدرات الضرورية فقط. إنها مبادئ [تقوية الحاويات](topic:cloud-container-hardening) مفروضةً على مستوى العنقود.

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
      type: RuntimeDefault # تقييد استدعاءات النظام الخطرة
  containers:
    - name: web
      image: benim-uygulama:1.4.2
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]
```

### معايير أمن الـ Pod Pod Security Standards

بدل فرض القواعد واحدة واحدة، تقدّم Kubernetes ثلاثة مستويات جاهزة؛ تثبّت مساحة أسماء على أحدها فتُرفض الـ Pods المخالفة:

| المستوى    | ماذا يفرض؟                                                   |
| ---------- | ------------------------------------------------------------ |
| privileged | لا قيود تقريباً — لأحمال البنية التحتية الموثوقة فقط          |
| baseline   | يمنع أخطر الإعدادات المعروفة (الوضع المميّز، شبكة/PID المضيف) |
| restricted | الأشد: تشغيل بغير root، إسقاط القدرات وغيرها إلزامياً         |

الهدف للإنتاج هو **restricted**. فرض المستوى على مساحة الأسماء يحوّل انضباطاً هشاً يعتمد على تذكّر كل فريق إلى قاعدة يفرضها النظام آلياً.

**توضيح خارج المصدر:** يذكر الكتاب أن restricted يفرض أيضاً "جذراً للقراءة فقط"، لكن الملف الرسمي لـ restricted في Kubernetes **لا يشترط** `readOnlyRootFilesystem`. أهم ما يشترطه: `runAsNonRoot: true` و`allowPrivilegeEscalation: false` و`capabilities.drop: ["ALL"]` (يُسمح بإضافة NET_BIND_SERVICE فقط) و`seccompProfile` من نوع RuntimeDefault أو Localhost وأنواع وحدات تخزين محددة. يبقى الجذر للقراءة فقط ممارسة جيدة. ويُطبّق المستوى بوسم مساحة الأسماء `pod-security.kubernetes.io/enforce: restricted`.

## الأسرار: base64 ليس تشفيراً

كائن **Secret** المدمج في Kubernetes، خلافاً لما يوحي اسمه، يخزّن القيمة افتراضياً بترميز **base64** فقط، وهو تمثيل يستطيع أي أحد عكسه فوراً وليس تشفيراً.

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: db-parola
type: Opaque
data:
  parola: UzNuR2l6bGk= # "S3nGizli" مرمّزة لا مشفّرة
```

```bash
echo "UzNuR2l6bGk=" | base64 -d
# S3nGizli
```

كل من يرى الكائن أو مخزن **etcd** يقرأ السرّ كأنه نص صريح تقريباً. الحل: **تشفير etcd على القرص** encryption at rest، وتقييد الوصول إليه بإحكام عبر **RBAC**، واستخدام **خزنة أسرار خارجية** إن أمكن.

## أشيع أخطاء إعداد Kubernetes

- أدوار RBAC واسعة جداً (الإسراف في cluster-admin)
- غياب أي سياسة شبكة (شبكة مسطّحة)
- Pods تعمل كـ root أو بوضع مميّز
- خادم API أو لوحة الإدارة مكشوفان للإنترنت بلا مصادقة
- أسرار غير مشفّرة
- صور قديمة تحمل ثغرات تعمل في العنقود

كل بند يُغلق بضابط واحد، لكن العنقود لا يُعدّ آمناً ما لم تُطبّق كلها معاً.

## أدوات حديثة (حتى 2025)

- **كشف التهديدات وقت التشغيل المبني على eBPF:** يراقب استدعاءات النظام وأحداث الشبكة دون تعديل النواة، ويطلق تنبيهاً فورياً عند سلوك غير متوقع كاتصال شبكي غريب أو فتح shell داخل حاوية.
- **السياسة ككود** policy as code (politika-kod-olarak): تُطبّق القواعد على العنقود ككود، و**وحدة تحكم القبول** admission controller (kabul kontrolörü) ترفض الموارد المخالفة قبل إنشائها.

هذه الأدوات تحوّل الأمن من قائمة تدقيق لمرة واحدة إلى عملية مستمرة آلية: الأمن عملية وليس منتجاً.

## مصطلحات تركية أساسية

| بالإنجليزية            | بالتركية                    |
| ---------------------- | --------------------------- |
| control plane          | (kontrol düzlemi)           |
| worker node            | (işçi düğümü)               |
| network policy         | (ağ politikası)             |
| Pod Security Standards | (Pod Güvenlik Standartları) |
| admission controller   | (kabul kontrolörü)          |
