## Sınav özeti

- Sorun: binlerce kaynak, birçok hesap, sürekli değişim → elle izlenemez; kontroller **sürekli** doğru kalmalı.
- **CSPM** (Cloud Security Posture Management): yapılandırmayı sürekli tarar; açık kova, aşırı izin, şifresiz veri, açık yönetim portu → otomatik tespit, rapor, düzeltme önerisi. Soru: "Ortam doğru mu kurulmuş?" Yanlış yapılandırma "sessiz salgınının" panzehiri; dakikalar içinde uyarı.
- **CWPP** (Cloud Workload Protection Platform): çalışan VM/konteynerleri **çalışma zamanında** korur (beklenmedik süreç, açık sömürüsü, anormal ağ). Soru: "İş yükleri güvende mi?"
- **CNAPP** (Cloud-Native Application Protection Platform): CSPM + CWPP + kimlik/izin analizi tek çatı; koddan buluta ve çalışma zamanına tüm yaşam döngüsü.
- Bu araçlar izlemeyi insan hızından makine hızına taşır (SOC tek başına yetişemez).
- **Denetim günlükleri:** bulutta her eylem merkezî yönetim düzleminden geçer → "kim, ne zaman, hangi kaynakta, ne yaptı?" tek sorguyla. Ama birçok hizmette varsayılan **kapalı/kısa süreli** → müşteri açık, değiştirilemez, uzun saklanır yapmalı.
- Günlüğün iki değeri: **tespit** (aniden yüzlerce kaynağı listeleme, alışılmadık coğrafya, günlüklemenin kapatılması) ve **adli analiz** (saldırı adımlarını geriye dönük kurma).
- Olgun uygulama: ayrı **yazılabilir-ama-silinemez** depo + merkezî izleme sistemine akış + otomatik tespit kuralları.
- "Göremediğin saldırıyı durduramazsın."
- **SASE** (Secure Access Service Edge): ağ + güvenlik hizmetleri bulut tabanlı, kullanıcıya yakın tek katmanda; erişim **konuma değil**, her istekte doğrulanan **kimlik + cihaz durumu + bağlama** göre (sıfır güven).
- Eski model (tüm trafik merkezdeki güvenlik duvarından) anlamını yitirdi; kullanıcılar ve uygulamalar artık merkezde değil.
