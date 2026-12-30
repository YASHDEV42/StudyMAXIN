## Sınav özeti

- Bulutta "ağın içi" yok → güvenlik duvarının yerini büyük ölçüde **IAM** alır. **Kimlik, yeni çevre güvenliğidir.**
- Saldırgana çoğu zaman tek sızmış anahtar veya fazla yetkili tek hesap yeter.
- **Kimlik:** aktör (insan, uygulama, hizmet); "kimsin?" (doğrulama) + "neye iznin var?" (yetkilendirme). Makine kimlikleri insanlardan çok daha fazla ve genelde daha yetkili → en az yetki asıl orada önemli.
- **Politika:** kim + neyi (eylem) + nerede (kaynak) + izin/ret.
- **Rol:** önceden tanımlı izin paketi; geçici olarak **üstlenilir (assume)** → gereken izin, gereken süre.

| Öğe       | Görev                                    |
| --------- | ---------------------------------------- |
| Effect    | Allow / Deny                             |
| Principal | Kimlik                                   |
| Action    | İşlemler                                 |
| Resource  | Kaynak                                   |
| Condition | Bağlam (IP, MFA…)                        |
| Sid       | İnsan için etiket                        |
| Version   | Dil sürümü ("2012-10-17"), daima yazılır |
| Statement | Bağımsız değerlendirilen bildirim dizisi |

- **Değerlendirme sırası:** açık ret var mı? → ret. Yoksa açık izin var mı? → izin. Yoksa → **örtük ret**. Açık ret her zaman izni ezer (güvenli varsayılan).
- `ListBucket` → kovanın kendisi (`arn:aws:s3:::kova`); `GetObject` → nesneler (`arn:aws:s3:::kova/*`). Karıştırma!
- Condition: `aws:SourceIp` + `aws:MultiFactorAuthPresent` → ikisi birlikte (VE) sağlanmalı.
- Kritik işlemi kilitleme kalıbı: ayrı bir `Deny` bildirimi (ör. `s3:DeleteObject`).
- Güvensiz: `"Action": "*"` + `"Resource": "*"` = fiilen hesap yöneticisi. Güvenli: tek eylem (`s3:PutObject`) + tek kova.
- **Yıldız (`*`) = denetimde ilk aranan tehlike işareti.** "İzinleri denetle, güvenlik duvarını değil."
- Kimlik tabanlı politikada `Principal` yazılmaz; kaynak tabanlı (kova, güven politikası) politikada yazılır (kaynak dışı not).
