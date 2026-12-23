# Blog Konu Kuyruğu

Sıradaki yazı, **"Sıradaki Konular"** listesindeki ilk `[ ]` satırıdır. Yazı yayınlanınca satır
"Yayınlananlar" bölümüne taşınır. Sırayı değiştirmek, konu eklemek veya çıkarmak için bu dosya
elle düzenlenir.

Konu seçim kuralları:

- Yalnızca sitede zaten sunulan hizmetlerle ilgili konular (bkz. `src/lib/services.ts`).
- Mevcut yazılarla (`src/content/blog/`) aynı arama niyetini hedefleyen konu eklenmez; o yazı
  güncellenir.
- Konu gerçekten aranıyor olmalı: hedef sorgu Google otomatik tamamlamada çıkmalı.
- **Eklenmeyecekler:** seans ücreti / fiyat yazıları (sağlık tanıtım mevzuatı), ilçe bazlı
  "X psikolog" sayfaları (tek lokasyon — doorway sayfa riski), sunulmayan hizmetler
  (ör. çift terapisi, aile danışmanlığı, özel eğitim programı).
- **Dil kuralı:** hastalık/tanı adı geçen konular (depresyon, sosyal fobi, otizm vb.) yalnızca
  bilgilendirme yazısı olarak yazılır; yazı "X terapisi / X tedavisi sunuyorum" demez, tanı ve
  ilacın hekimin alanı olduğunu belirtir. Ayrıntı: `docs/blog_documentation.md` → "Mevzuata
  Uygun Dil".

Sıralama mantığı: önce yerel ve randevuya en yakın aramalar ("izmit pedagog", "çocuk psikoloğuna
ne zaman gidilir", "psikolog mu psikiyatrist mi"), sonra geniş bilgi aramaları. Genel bir konuda büyük
hastane siteleriyle yarışmak yerine, yakındaki kişinin karar anındaki sorusu cevaplanır.
Listedeki her konunun kapak sahnesi `scripts/blog-cover/scenes.mjs` içinde hazırdır.

## Sıradaki Konular

- [ ] `pedagog-mu-cocuk-psikologu-mu` — Pedagog mu, çocuk psikoloğu mu? Farkları ve hangisine ne zaman gidilir. Hedef sorgu: "izmit pedagog", "pedagog mu psikolog mu". Hizmet: cocuk-ergen-psikolojisi. Not: "pedagog hizmeti" sunulduğu söylenmez.
- [ ] `cocugumu-psikologa-ne-zaman-goturmeliyim` — Yaşa göre dikkat edilecek işaretler. Hedef sorgu: "çocuk psikoloğuna ne zaman gidilir". Hizmet: cocuk-ergen-psikolojisi.
- [ ] `psikolog-mu-psikiyatrist-mi` — Psikolog mu psikiyatrist mi: kime gitmeliyim? Hedef sorgu: "psikolog mu psikiyatriste mi gitmeliyim". Hizmet: bireysel-terapi.
- [ ] `okula-gitmek-istemeyen-cocuk` — Okul reddi: nedenleri ve ebeveynler için adımlar. Hedef sorgu: "çocuk okula gitmek istemiyorsa ne yapılmalı". Hizmet: cocuk-ergen-psikolojisi. Not: yarıyıl tatili dönüşünden önce yayınlanırsa daha değerli.
- [ ] `cocuk-psikologu-seansi-nasil-gecer` — Çocuk psikoloğunda seans nasıl geçer? Oyun temelli çalışma ve ebeveyn görüşmeleri. Hedef sorgu: "çocuk psikoloğu seansı nasıl olur". Hizmet: cocuk-ergen-psikolojisi. Not: "oyun terapisti" sertifikası iddia edilmez.
- [ ] `panik-atak-geciren-birine-nasil-yardim-edilir` — Panik atak geçiren birine nasıl yardım edilir, ne söylenir? Hedef sorgu: "panik atak geçiren birine ne yapılmalı". Hizmet: bireysel-terapi. Not: mevcut panik yazısı atağı yaşayana sesleniyor, bu yazı yanındakine; 112 uyarısı en üstte olsun.
- [ ] `cocuga-kac-yasinda-telefon-alinmali` — Çocuğa kaç yaşında telefon alınmalı? Hedef sorgu: "çocuğa kaç yaşında telefon alınmalı". Hizmet: cocuk-ergen-psikolojisi. Not: AAP'nin 2026 önerileri kesin bir yaş vermiyor; yaş yerine hazır oluş ölçütleri anlatılır.
- [ ] `bosanma-cocuga-nasil-anlatilir` — Boşanma çocuğa nasıl anlatılır? Yaşa göre örnek cümleler. Hedef sorgu: "boşanma çocuğa nasıl anlatılır" (3, 4, 5, 9 ve 12 yaş ayrı ayrı aranıyor). Hizmet: cocuk-ergen-psikolojisi.
- [ ] `gece-gelen-panik-atak` — Gece gelen panik atak: uykudan panikle uyanmak. Hedef sorgu: "gece panik atak neden olur". Hizmet: bireysel-terapi.
- [ ] `saglik-kaygisi` — Sağlık kaygısı (hastalık hastalığı): döngü nasıl kırılır? Hedef sorgu: "sağlık kaygısı nasıl geçer". Hizmet: bireysel-terapi.
- [ ] `cocuklarda-ofke-nobetleri` — Çocuklarda öfke nöbetleri: yaşa göre normal sınırlar, ne yapmalı? Hedef sorgu: "çocuklarda öfke nöbeti nasıl geçer". Hizmet: cocuk-ergen-psikolojisi.
- [ ] `sosyal-fobi-nedir` — Sosyal fobi (sosyal kaygı): utangaçlıktan farkı ve ne zaman destek alınmalı. Hedef sorgu: "sosyal fobi belirtileri". Hizmet: bireysel-terapi.
- [ ] `cocuklarda-vurma-davranisi` — Vuran çocuk: 2, 3 ve 4 yaşta ne yapmalı? Hedef sorgu: "3 yaş çocuk vurma davranışı". Hizmet: cocuk-ergen-psikolojisi.
- [ ] `sinav-kaygisi-ile-bas-etme` — Sınav kaygısı: öğrenci ve ebeveyn rehberi (LGS/YKS). Hedef sorgu: "sınav kaygısı nasıl geçer". Hizmet: cocuk-ergen-psikolojisi. Not: Mart–Mayıs arasında yayınlanırsa daha değerli.
- [ ] `tukenmislik-sendromu` — Tükenmişlik sendromu: belirtiler ve iş stresiyle baş etme. Hedef sorgu: "tükenmişlik sendromu belirtileri". Hizmet: bireysel-terapi.
- [ ] `cocuga-olum-nasil-anlatilir` — Çocuğa ölüm nasıl anlatılır? Yaşa göre örnek cümleler. Hedef sorgu: "çocuğa ölüm nasıl anlatılır" (3-7 yaş ayrı ayrı aranıyor). Hizmet: cocuk-ergen-psikolojisi.
- [ ] `mmpi-testi-nedir-nasil-uygulanir` — MMPI testi nedir, kaç dakika sürer, sonuç nasıl yorumlanır? Hedef sorgu: "mmpi testi nedir". Hizmet: mmpi-testi. Not: aramaların çoğu cevap anahtarı istiyor; yazı soru ya da cevap paylaşmaz, nedenini açıklar.
- [ ] `yaygin-anksiyete-bozuklugu` — Sürekli endişe hâli: yaygın anksiyete bozukluğu nedir? Hedef sorgu: "yaygın anksiyete bozukluğu belirtileri". Hizmet: bireysel-terapi.
- [ ] `kardes-kiskancligi` — Kardeş kıskançlığı: nedenleri ve ebeveynler için öneriler. Hedef sorgu: "kardeş kıskançlığı ne kadar sürer". Hizmet: cocuk-ergen-psikolojisi.
- [ ] `cocuklarda-gece-korkulari` — Çocuklarda gece korkusu: nedenleri ve uyku düzeni. Hedef sorgu: "çocuklarda gece korkusu nasıl geçer". Hizmet: cocuk-ergen-psikolojisi.
- [ ] `ogrenme-guclugu-belirtileri` — Öğrenme güçlüğü (disleksi vb.) belirtileri ve değerlendirme süreci. Hedef sorgu: "öğrenme güçlüğü belirtileri". Hizmet: gelisimsel-degerlendirme.
- [ ] `otizmin-erken-belirtileri` — Otizmin erken belirtileri ve ilk adımlar (tanı hekimin alanı; yönlendirme vurgusu). Hedef sorgu: "otizm belirtileri kaç yaşında anlaşılır". Hizmet: gelisimsel-degerlendirme.
- [ ] `yas-sureci` — Yas süreci: kayıptan sonra ne normal, ne zaman destek gerekir? Hedef sorgu: "yas süreci ne kadar sürer". Hizmet: bireysel-terapi.
- [ ] `ergenlerde-sosyal-medya-ve-akran-zorbaligi` — Ergenlerde sosyal medya, siber zorbalık ve ebeveyn tutumu. Hedef sorgu: "akran zorbalığı ne yapılmalı". Hizmet: cocuk-ergen-psikolojisi.
- [ ] `ozguven-eksikligi` — Özgüven eksikliği: nedenleri ve güçlendirme yolları. Hedef sorgu: "özgüven eksikliği nasıl giderilir". Hizmet: bireysel-terapi.

## Bekleyen Taslaklar

- `ilk-psikolog-seansi-nasil-gecer` — İlk Psikolog Seansı Nasıl Geçer? Hedef sorgular: "psikolog ilk seansta neler sorar", "psikolog ilk seans soruları". Hizmet: bireysel-terapi, online-terapi.
  - llms.txt satırı: `- [İlk Psikolog Seansı Nasıl Geçer?](https://www.psikologasyaozcan.com.tr/blog/ilk-psikolog-seansi-nasil-gecer): İlk görüşmede konuşulanlar, sorulan sorular, gizlilik ve seansa hazırlık`

## Yayınlananlar

- 2026-12-23 — `ekrani-kapatinca-ofkelenen-cocuk`
