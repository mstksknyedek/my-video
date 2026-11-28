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
