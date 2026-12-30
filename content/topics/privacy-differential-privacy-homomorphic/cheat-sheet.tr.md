## Sınav özeti

- **PET (privacy‑enhancing technologies):** veriyi görmeden kullanma. Dört teknik: diferansiyel gizlilik, homomorfik şifreleme, sıfır‑bilgi ispatı, MPC.

### Diferansiyel gizlilik

- Amaç: toplu istatistik, **bireyin varlığı gizli**. Yöntem: kontrollü **rastgele gürültü**. Sezgi: "kalabalıkta saklanmak".
- **ε (gizlilik bütçesi):** bir bireyin girip çıkmasının çıktı olasılığını değiştirebileceği üst sınır.
  - Küçük ε (0,1) → güçlü gizlilik, çok gürültü, düşük doğruluk.
  - Büyük ε (5) → zayıf gizlilik, az gürültü, yüksek doğruluk.
- **Duyarlılık Δf:** tek kişinin sonucu değiştirebileceği en büyük miktar; **sayma sorgusunda Δf = 1**.
- **Laplace mekanizması:** `f~(D) = f(D) + Laplace(Δf/ε)`, ölçek **b = Δf / ε**.

| Δf  | ε   | b   |
| --- | --- | --- |
| 1   | 0,1 | 10  |
| 1   | 0,5 | 2   |
| 1   | 2   | 0,5 |
| 1   | 5   | 0,2 |

- **ε bir bütçedir:** tekrar eden sorgularda toplam ε birikir → sorgu sayısı takip edilmeli.
- Kullanım: Apple, Google, **ABD 2020 nüfus sayımı**.
- Alıştırma 7.2: hassas sağlık sayımı → **ε = 0,1** (b = 10), ε = 5 ise b = 0,2.

### Homomorfik şifreleme

- Şifreli veri üzerinde **çözmeden** hesap; sonuç şifreli, çözülünce doğru. Anahtar kullanıcıda kalır ("kilitli kasada hesap").
- **Ders kitabı RSA → çarpma:** `E(m1)·E(m2) = E(m1·m2) mod n`. Örnek n = 3233, e = 17, d = 2753: E(5)·E(7) çözülünce **35**.
- Ders kitabı RSA yalnızca çarpma yapar, dolgusuz kullanımı güvensizdir.
- **Paillier → toplama.** **FHE → toplama + çarpma, sınırsız**; **2009, Craig Gentry**.
- Henüz yavaş ama umut verici (bulutta görmeden sağlık analizi, aranan şeyi öğrenmeden arama).
