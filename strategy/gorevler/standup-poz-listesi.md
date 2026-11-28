# Stand-up: Derya ve Barış için çizim listesi (mimik, ağız, oturma)

Kanal sahibi (28.11.2026): karakterler anlattıkları konuya göre yüz mimiği yapsın, konuşurken ağzı oynasın, hikâyeye göre
tabureye gidip otursun. Onaylı tek poz var (`public/standup/derya.webp`, `baris.webp`). Aşağıdaki çizimler eklenirse kod
(`StandupResim.tsx` içindeki `POZLAR`) otomatik kullanır; eksik poz varsayılan resme düşer, hiçbir şey bozulmaz.

## Teknik şartlar (kod için kritik)
- Her poz AYNI üslupta, şeffaf arka planlı (webp/png), karakter aynı kıyafet ve aynı saç.
- **Aynı tuval ve aynı ayak konumu:** ayaklar resmin en altında, karakter yatayda ortada; tam boy, yaklaşık 2:3 oran
  (şimdiki dosyalar 664x1521 / 755x1519 kırpılmış). Yeni pozlar şimdiki resimle üst üste koyunca ayaklar çakışmalı.
- Dosya adları: `derya-<poz>.webp`, `baris-<poz>.webp` (`public/standup/`).

## Her karakter için pozlar
Ayakta (mikrofon elde, ifade değişir):
1. `agiz-kapali`: konuşmanın kapalı ağız hâli (hafif gülümseme). `agiz-acik`: konuşurken ağız açık. (Ağız senkronu bu iki
   resmin art arda gösterilmesiyle yapılır; yüz ve vücut ikisinde de AYNI olmalı, yalnızca ağız farklı.)
2. `kahkaha`: gözler kapalı, ağız kocaman açık, hafif geriye yaslanmış.
3. `saskin`: gözler iri, kaşlar yukarıda, ağız "O".
4. `sinirli`: kaşlar çatık, ağız aşağı.
5. `ciddi`: deadpan, yarı kapalı göz, düz ağız, seyirciye bakıyor (Barış için en önemlisi).
6. `omuz-silk`: omuzlar yukarıda, bir eli açık ("ne bileyim").
7. `dusunen`: elini çenesine/şakağına koymuş, yukarı bakıyor.

Tabureye oturma (stand-up taburesi; kodda taburenin yanına yürür, buna geçer):
8. `oturuyor`: taburede oturmuş, mikrofon elde, anlatıyor. `oturuyor-gulen`: oturmuş, kahkaha.
   (Tabure sahne görselinde var; çizimde tabure OLMASIN, yalnızca oturan karakter, bacakları taburenin yüksekliğinde.)

İstersen yürüyüş pozları da (sağ ve sol adım) eklenebilir: `yuru-1`, `yuru-2`. Yürürken bacakların gerçekten adım atması için.

## Çizim aracına verilecek örnek istek (Derya için; Barış'ta isim ve görünüş değişir)
"Aynı karakter (ekteki Derya çizimi), aynı kıyafet, aynı saç ve aynı çizim üslubu, şeffaf arka plan, tam boy, aynı tuval ve
aynı ayak konumu. Tek değişiklik: yüz ifadesi <ŞAŞKIN: gözler iri, kaşlar yukarıda, ağzı yuvarlak açık>. Mikrofon aynı elde."
(Her poz için ifade cümlesini değiştirin. Birden çok poz tek görselde değil, ayrı ayrı üretilmeli.)

## Ses tarafı (hazır)
Anlatı içinde rol/taklit yapmak için `voice/sesler.json` içinde rol sesleri var: `derya-anne`, `derya-erkek`, `derya-cocuk`,
`baris-kadin`, `baris-dolap` (nesne), `baris-cocuk`. Senaryo satırında `"kim": "derya-anne"` yazmak yeterli. Bunlar karakterin
kendi sesinin perde/tempo değiştirilmiş hâlidir; gerçek kişi sesi taklit edilmez/klonlanmaz.

## Hazır istekler (kopyala, ekteki onaylı çizimle birlikte ver; her biri AYRI görsel)
Ortak ön metin: "Ekteki karakterle birebir aynı kişi: aynı yüz, saç, kıyafet, çizim üslubu ve renkler. Şeffaf arka plan,
tam boy, 2:3 dikey tuval (1024x1536), karakter aynı büyüklükte ve ayaklar aynı yerde (resmin en altı). Mikrofon aynı elde.
Yalnızca şu değişsin:"
1. **agiz-kapali:** "ağzı kapalı, hafif gülümsüyor, dinliyormuş gibi; vücut ve el aynı."
2. **agiz-acik:** "ağzı konuşurken açık (orta açıklık, dişler hafif görünür); yüz ve vücut aynı."
3. **kahkaha:** "gözleri kapalı gülüyor, ağzı kocaman açık, hafif geriye yaslanmış, serbest eliyle karnına/dizine dokunuyor."
4. **saskin:** "gözler iri, kaşlar yukarıda, ağzı yuvarlak 'O'."
5. **sinirli:** "kaşlar çatık, ağzı aşağı kıvrık, gözleri kısık (komik sinir, tehditkâr değil)."
6. **ciddi:** "deadpan: gözler yarı kapalı, ağız düz, kaşlar düz, seyirciye bakıyor, serbest el yanda sarkık."
7. **omuz-silk:** "omuzlar yukarıda, serbest elin avucu açık, dudaklar bükük ('ne bileyim')."
8. **dusunen:** "serbest eli çenesinde, gözler yukarı bakıyor, ağız hafif yana."
9. **oturuyor:** "yüksek bir bar taburesinde oturuyor (TABURE ÇİZME, görünmez; bacaklar sarkıyor/ayaklar tabure çubuğunda gibi), mikrofon elde,
   konuşuyor, hafif öne eğik." 10. **oturuyor-gulen:** "aynısı, gözler kapalı kahkaha atıyor."
Barış için aynı istekler; ciddi (6) ve omuz-silk (7) en önemlileri.

## Ürettiğin görseli sisteme ekleme
`python3 scripts/poz_ekle.py <derya|baris> <poz> <dosya>`: kırpıp hizalar, kaydeder, kayda ekler. Ya da dosyaları bana gönder, ben eklerim.
