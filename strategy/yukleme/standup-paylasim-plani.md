# Stand-up paylaşım planı: "KISACASI SAHNE" (videolar 09-20)

Hazırlanma: 29 Kasım 2026 · Kapsam: 12 bitmiş stand-up Shorts (Derya ve Barış) · Durum: SADECE PLAN. Hiçbir şey yüklenmedi, commit/push yapılmadı.
Dayanaklar: `strategy/STRATEJI.md`, `strategy/research/01-kurallar.md`, `strategy/yukleme/` örnekleri (biçim), `strategy/standup/CALISMA-DUZENI.md`, `strategy/standup/toplanti-notlari.md` (son denetimler), `strategy/bilgi/karakterler.md`, `strategy/analytics/2026-11-28-video1.md`.
Kesin büyüme vaadi yoktur; sayılar ve saatler tahmindir. Doğrulanamayanlar **[DOĞRULANMADI]** diye işaretlendi.

> Bu planı yazarken videoların kendisini izleyemedim ve kare tarayamadım (yalnızca metin/spec/denetim dosyalarını okudum). Kapak saniyeleri, süreler ve "düzeltme videoya işlendi mi" sorusu yükleme öncesi elle doğrulanmalı.

## 0. Önce bilinmesi gerekenler (karar gerektiren 4 nokta)

1. **Süre uyumsuzluğu.** STRATEJI.md kanalı 20-35 sn'lik Shorts olarak konumluyor; CALISMA-DUZENI "toplam en çok ~30 sn" diyor. Bu 12 video 57-84 sn (ortalama ~68 sn), yani 2-3 kat uzun. Shorts'un 3 dakikaya kadar olabildiğini biliyorum ama bu depodaki araştırmada doğrulanmadı **[DOĞRULANMADI]**; Studio'da yüklerken video "Shorts" olarak işaretleniyor mu bakın. Asıl risk izlenme yüzdesi: uzun videoda ortalama izlenme yüzdesi doğal olarak düşer. Bu yüzden bölüm 4'te eşikler 20-30 sn'lik videolardan ayrı ve daha gevşek tutuldu.
2. **Veri bekleme kararı (28.11).** Karar "yeni video üretme" idi; bu 12 video zaten bitmiş, yani karar ihlal edilmez. Ama elde yalnızca #1 için tek ölçüm var (~1.000 görüntülenme, 7. saatte, Studio verisi yok). Bu yüzden stand-up, kanalın geri kalanıyla yan yana ve karşılaştırılabilir saatte başlatılıyor (bölüm 3), "12 video birden" yüklenmiyor.
3. **Format farkı.** Kanal böcek/aile/konuşan eşya animasyonu olarak kuruldu; stand-up yeni bir iç seri. Ayrı oynatma listesi: "Kısacası Sahne". Abone beklentisini bölmemek için kanal açıklamasında bir cümle gerekebilir (kanal sahibi karar verir).
4. **08 Poşet videosu** (`out/08-standup-poset.mp4`) bu listede yok; takvime konmadı. İstenirse W4 sonuna eklenir.

---

## 1. GENEL KURALLAR

### 1.1 Açıklama kalıbı
```
[SATIR 1: kanca. Videoya özgü, spoiler yok, aranabilir anahtar kelime içerir. En fazla ~100 karakter, ilk satır aramada görünür.]
[SATIR 2: 1 cümle ek merak/bağlam, punchline'ı açıklamaz.]

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: [Derya/Barış] anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #[konu]
```
Kurallar:
- "Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı." cümlesi **birebir ve zorunlu** (01-kurallar §4 ve §8, madde 4; CALISMA-DUZENI "YAŞANMIŞLIK").
- Açıklamada, başlıkta, etiketlerde ve sabit yorumda **"çocuk", "çizgi film", "yeğen" (20 için), "çocuklar için"** kelimeleri yok. ("animasyon" serbest.)
- Açıklamada argo yok ("ulan/lan" yazılmaz), punchline yazılmaz, "yaşlı/bunak" türü kelime yok.
- Sağlık/trafik/hukuk konusunda "tavsiye" cümlesi yok.
- CC BY lisanslı ses efekti kullanıldıysa son satırlardan önce kredi satırı eklenir (bkz. `sounds/sfx/CREDITS.md`). `sounds/generated/` ve CC0 için kredi gerekmez.
- Gerçek uygulama, marka, kurum adı yok (navigasyon, pastane, kupa vb. markasız).

### 1.2 Yapay içerik etiketi: KAPALI (karar)
Gerekçe (01-kurallar §3, denetim notları):
- Ölçüt araç değil **gerçekçilik**. Videolar stilize çizim; gerçek görüntü, gerçekçi sahne, gerçek olay yok.
- Yapay ses (TTS) kendi başına etiket gerektirmez (blog.youtube, Mart 2024). Karakter sesleri (`derya`, `derya-erkek`, `derya-anne`, `derya-navigasyon`, `baris-kadin`, `baris-dolap`, `baris-cocuk`) **sentetik karakter tonlarıdır, gerçek bir kişinin klonu değil**.
- Gerçek kişi yok; hiç kimse "söylemediği bir şeyi söylüyormuş" gibi gösterilmiyor.
- Kuşkuda açmanın cezası yok (01-kurallar §3); ama bu videolarda kuşku doğuracak gerçekçi unsur görünmüyor. **Etiket açılacak tek durum:** videoda fotoğraf gibi gerçekçi bir görsel ya da gerçek bir kişinin sesine benzetilmiş bir ses çıkarsa (20'deki çocuk sesi dahil: gerçek çocuk kaydı veya klon olmamalı; sentetik ton).

**YouTube'un "değiştirilmiş/sentetik içerik" sorusuna cevap:** yükleme ekranında "Hayır". Soru: "Gerçek bir kişiyi, gerçek bir olayı veya gerçekçi bir sahneyi değiştirilmiş ya da sentetik olarak gösteriyor mu?" Bizim cevabımız hayır: tamamen çizim, kurgusal karakterler, gerçek kişi/olay yok.

### 1.3 Kitle ve yaş
- **Kitle: "Hayır, çocuklara özel değil"** (her videoda, hiçbir istisna). Gerekçe: yetişkin gündelik hayatı (trafik, ofis, ev arkadaşı, anne baskısı), hafif argo, stand-up kulübü formatı; başlık/açıklama/etiketlerde çocuk kelimesi yok; kapanış çocuğa seslenmiyor (01-kurallar §4).
- **Yaş kısıtı: koyulmaz.** Dil seviyesi 0-2 ("ulan", "lan", "ne halt", "salak"); küfür, cinsellik, şiddet, kan yok. Not: argo, ileride para kazanmada sınırlı reklam (sarı simge) riski taşıyabilir; bu yüzden başlık/kapak/açıklama temiz, ilk 5 sn argosuz (18'de ilk "ulan" ~6-7. sn, bkz. risk notu). Kanal şu an para kazanmıyor, risk gelecekte.
- Yaş kısıtı seçenekleri: yalnızca YouTube kendisi kısıtlarsa itiraz edilir.

### 1.4 Hashtag kuralı
- En çok **3**, yalnızca açıklamanın en altında, başlıkta yok.
- Düzen: `#kısacası` + `#standup` + 1 konu etiketi. `#shorts` yok (zorunlu değil).
- Konu etiketi videoya özgü ve masum: #trafik, #kedi, #düğün, #anne, #aile, #evarkadaşı, #ofis, #spor, #seslimesaj.

### 1.5 Etiket (tags) yaklaşımı
- 10-15 etiket, **toplam 500 karakteri aşmaz** (planlardaki setler ~250-330 karakter).
- Her sette ortak 8: `kısacası, kisacasi, animasyon, mizah, komik animasyon, stand up, standup, kısacası sahne` + 4-6 videoya özgü.
- Türkçe karakterli ve karaktersiz yazım birlikte (kısacası/kisacasi, düğün/dugun gibi); en önemli iki konu kelimesinin karaktersiz hâli de eklenir.
- Etiketlerde argo, "çocuk", "çizgi film", gerçek kişi/marka/kurum, "yaşlı", sağlık vaadi, "whatsapp" (yalnızca tek bir etiket serbest, bu planda hiç kullanılmadı) yok.
- Etiketler zayıf bir sinyaldir; asıl iş başlık + açıklama ilk satırıdır.

### 1.6 Başlık kuralları
- Kısa: hedef ~30 karakter (STRATEJI §6), en çok ~35.
- Anahtar kelime (kedi, anne, düğün, navigasyon...) ve merak başta; **punchline/spoiler yok**.
- Argo yok, tıklama tuzağı yok (vaat videoda karşılanır), hashtag yok, bölüm numarası yok, büyük harf yığını yok.
- Emoji planlarda kullanılmadı; istenirse en fazla bir tane.
- Her videoda 3 seçenek verildi, en iyisi işaretli ([ÖNERİLEN]).

### 1.7 Kapak kareleri
- Özel kapak yüklemek yalnızca YPP üyelerine açık (STRATEJI §6). Bu yüzden kapak = **videonun içinden seçilen kare**, ve kapak yazısı **videoya işlenmiş** olmalı.
- **Kare:** her video için ön seçim **3,5. saniye** (aralık 2,5-4,5). Gerekçe: ilk 5 sn denetimde argosuz, altyazı ve karakter yakın kadrajda, hikâyenin merak noktası henüz çözülmedi. **Altyazısında argo kelime geçen kare kapak olmaz.**
- **Kapak yazısı:** 2-4 kelime, büyük, markasız; punchline'ı vermez; argo yok. Yazı, videonun ilk 1-4 sn'sindeki kanca yazısı olarak ekranda durmalı (STRATEJI §6: "ilk 1 saniyede 3-6 kelimelik kanca yazısı"). Videolarda bu yazı yoksa **montaja eklenmesi gerekir [üretim işi, DOĞRULANMADI: mevcut videolarda var mı]**.
- **Sadece bizim çizimimiz:** sahne, Derya, Barış, tabela, araba, kupa, kutu, düğmeler kendi çizimimiz; marka logosu, gerçek uygulama arayüzü, YouTube düğmesi kopyası yok. 20'de kapakta çocuk figürü yok.
- Mobil uygulamada yükleme sırasında kare, kaydırıcıyla seçilir; seçilen kare 4 sn civarında değilse yukarıdaki "kapak yazısı görünür" ölçütüne göre en yakın kare kullanılır.

### 1.8 Sabit (pinned) yorum
- Yükleme anında yazılır ve sabitlenir. Biçim: tek soru, hikâyeye bağlı, izleyicinin kendi anısını yazdıracak türden; "abone ol/beğen" istemez, ödül/çekiliş vaat etmez, yalvarmaz.
- Her videonun sorusu aşağıda. Gelen ilk 3 yoruma 1 saat içinde cevap verilir (izleyici bağını güçlendirir).

---

## 2. HER VİDEO İÇİN PAKET

Ortak etiket bloğu **E8** = `kısacası, kisacasi, animasyon, mizah, komik animasyon, stand up, standup, kısacası sahne`
Ortak ayarlar (hepsinde): Çocuklara özel değil · Yapay içerik: Hayır · Yaş kısıtı yok · Playlist: "Kısacası Sahne" · Yorumlar açık.

### 09 · Tabelanın Arkası (Derya, 69 sn) · `out/09-standup-tabela.mp4`
**Başlık seçenekleri**
1. `Dar sokakta kim geri gider?` (26) **[ÖNERİLEN]** — soru, "dar sokak" aranan bir kelime, yorum çeker, punchline'ı vermez.
2. `Dar sokakta 6 dakika` (20)
3. `Tabelanın arkası` (16) — dosya adı; merak az, sadece yedek.

**Açıklama**
```
Dar sokakta iki araba burun buruna geldi ve kimse geri gitmedi. Derya o gün çok emindi.
Altı dakika sürdü. Sonunda biri camı indirdi.

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Derya anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #trafik
```
**Hashtag:** #kısacası #standup #trafik
**Etiketler (14):** `E8, dar sokak, trafik komik, tabela, trafik mizahı, sürücü, derya`
**Kapak:** 3,5. sn · yazı: `6 DAKİKA` (alternatif: `KİM GERİ GİDECEK?`). Tabela görünüyorsa sadece kendi çizimimiz; Girilmez tabelasının ön yüzü kapakta gösterilmez (şaka bozulur).
**Sabit yorum:** `Siz hiç dar sokakta "ben haklıyım" diye bekleyip sonra yanlış olduğunuzu anladınız mı? Ne kadar sürdü?`
**Riskler / notlar**
- Denetim düzeltmeleri videoya işlenmiş olmalı: "Arabası siyah, kocaman" (ırk okuması düzeltmesi, ZORUNLU), "Kardeşim" (önerilen). Karşıdaki sürücü çizilmez/siluet.
- Benzer-espri taraması yapılmadı: "dar sokak karşılıklı geri gitmeme".
- Trafik: ters yöne girmek özendirilmiyor (ders "önce tabelaya bak"); direksiyonda yumruk jesti abartılmasın.
- Ses efekti "Tıııt" `sounds/generated/` ya da CC0 olsun.
- Yol/araba iskeleti (09, 11, 13, 18): aynı sahne çerçevesi üç kez üst üste çıkmasın.

### 10 · Kıdemli Uzman (Barış, 62 sn) · `out/10-standup-kidemli-uzman.mp4`
**Başlık seçenekleri**
1. `Kedi bardağı iter. Peki ya ben?` (31) **[ÖNERİLEN]** — "kedi" kanalın en güçlü teması (veri: medyan ~2M), merak var, videoda karşılanıyor, punchline yok.
2. `Ofis mutfağında kedi gibi` (24)
3. `Kıdemli uzman` (13) — kısa ama aranmaz.

**Açıklama**
```
Kedi bardağı itince "kedi bu" deyip geçiyoruz. Barış ofis mutfağında bir kedinin işini devraldı.
Kimsenin görmediğini düşünerek.

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Barış anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #kedi
```
**Hashtag:** #kısacası #standup #kedi
**Etiketler (14):** `E8, kedi, kedi bardak, kedi komik, ofis komik, ofis mutfağı, barış`
**Kapak:** 3,5. sn · yazı: `KEDİ Mİ, BEN Mİ?` (alternatif: `KİM İTTİ?`). Kedi çizimi kendi çizimimiz, kapakta kupa + kedi birlikte görünürse en iyisi.
**Sabit yorum:** `Ofis mutfağında "ben koymadım" dediğiniz bir kupa oldu mu? Kimin kupasıydı?`
**Riskler / notlar**
- "salak" kediye söyleniyor, seviye 1, serbest. "Selin" kurgusal.
- Benzerlik DİKKAT: "kedi bardağı iter" çok yaygın internet gözlemi; ayna ters köşesi özgün. Yayın öncesi YouTube'da "kedi bardak iter" taraması yapılmadı.
- Kapanış "bas" kelimesi görselle (butona bas) netleşsin.
- "Neden iter?" gibi başlık kullanılmadı: video nedenini bilimsel anlatmıyor, tıklama tuzağı olurdu.

### 11 · Üçüncü Yol (Derya, 62 sn) · `out/11-standup-ucuncu-yol.mp4`
**Başlık seçenekleri**
1. `Navigasyon sağa, anne sola` (26) **[ÖNERİLEN]** — iki kuvvet çarpışması, sezgisel, aile/düğün teması (veride güçlü), spoiler yok (üçüncü yol söylenmiyor).
2. `Düğüne giderken yol kavgası` (27)
3. `Anne mi navigasyon mu?` (22)

**Açıklama**
```
Navigasyon sağa dedi, anne sola dedi. Derya ikisine de kızdı. Düğüne yetişebildi mi?

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Derya anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #düğün
```
**Hashtag:** #kısacası #standup #düğün
**Etiketler (14):** `E8, navigasyon, düğün yolu, düğün, anne, yol tarifi, derya`
**Kapak:** 3,5. sn · yazı: `SAĞ MI, SOL MU?` (alternatif: `ANNE Mİ, NAVİGASYON MU?`). Navigasyon ekranı gerçek harita/uygulama arayüzü olmayacak.
**Sabit yorum:** `Yolda hem navigasyon hem anne/baba/yolcu farklı şey söylese kimi dinlerdiniz?`
**Riskler / notlar**
- ZORUNLU düzeltmeler videoya işlenmiş olmalı: "gelin bey" yerine **"damat bey"**; "(bip)" izleri temizlenmiş (seviye 2, "Ulan ne halt ediyorsunuz ikiniz de!" ~15. sn).
- Öfkeyle gaz/direksiyon jesti çizgi film düzeyinde kalsın.
- Anne/yol iskeleti: 11 ile 12 ve 17 (anne) ardışık gelmesin (takvimde ayrıldı).

### 12 · Bir Lokma (Barış, 72 sn) · `out/12-standup-bir-lokma.mp4`
**Başlık seçenekleri**
1. `Bir lokma kaç lokmadır?` (23) **[ÖNERİLEN]** — herkesin bildiği ısrar kalıbı, soru, spoiler yok.
2. `Annem "bir lokma" dedi` (21)
3. `Tok olduğumu kim söyledi?` (25)

**Açıklama**
```
"Bir lokma al, ne olur." Barış'ın annesi bu cümleyi söylediğinde bir lokmanın ne kadar uzayabileceğini öğrendi.

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Barış anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #anne
```
**Hashtag:** #kısacası #standup #anne
**Etiketler (13):** `E8, bir lokma, anne ısrarı, anne yemek, tok değilim, barış`
**Kapak:** 3,5. sn · yazı: `BİR LOKMA` (alternatif: `ANNEM ISRAR EDİNCE`). Yemek çizimi markasız.
**Sabit yorum:** `Sizde "bir lokma" aslında kaç tabaktır? Annenizin en ısrarcı cümlesi hangisi?`
**Riskler / notlar**
- Düzeltme işlenmiş olmalı: TTS stil satırı "kutsal bir yazı okur gibi" yerine "kalın kapaklı ders kitabı" (DİN RİSKİ düşük, düzeltmeyle sıfır).
- Anne sevecen, aşağılanmıyor. Yemek reddi/sağlık tavsiyesi yok.
- Şablon iskeleti 12, 14, 16 (imza-laf-üç-kez + "X'e inandım, Y'ye mi?"): üçü ardışık çıkmasın (takvimde ayrıldı).
- Süre 72 sn: izlenme yüzdesine özellikle bak.

### 13 · Olmayan Pedal (Derya, 68 sn) · `out/13-standup-olmayan-pedal.mp4`
**Başlık seçenekleri**
1. `Babam yan koltukta fren yapar` (28) **[ÖNERİLEN]** — çok tanıdık ortak deneyim, paylaşım getirir ("babana yolla" etkisi), spoiler yok (Derya'nın aynısını yaptığı söylenmiyor).
2. `Yan koltuktaki baba` (19)
3. `Olmayan pedala basmak` (21)

**Açıklama**
```
Babası yan koltukta olmayan frene basardı. Derya buna hep gülerdi. Sonra bir gün yolcu koltuğuna o oturdu.

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Derya anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #aile
```
**Hashtag:** #kısacası #standup #aile
**Etiketler (13):** `E8, baba, yan koltuk, direksiyon, araba komik, derya`
**Kapak:** 3,5. sn · yazı: `YAN KOLTUKTA FREN` (alternatif: `FREN BENDE DEĞİL`).
**Sabit yorum:** `Sizin yan koltuktaki frencimiz kimdi? Baba mı, anne mi, eş mi?`
**Riskler / notlar**
- Trafik güvenliği temiz (boş otopark, düşük hız). "Yürüyen teyze geçti beni" hız şakası: yaşlı kalıbı değil, anlatıcının kendine gülmesi.
- Benzerlik DİKKAT düşük ("yan koltukta baba freni"); yayın öncesi arama yapılmadı.
- "Mirasa" ait punchline başlıkta/açıklamada verilmedi (spoiler).

### 14 · Saksıya Günaydın (Derya, 63 sn) · `out/14-standup-saksiya-gunaydin.mp4`
**Başlık seçenekleri**
1. `Ev arkadaşım saksıyla konuşur` (29) **[ÖNERİLEN]** — kolay hayal edilen sahne, merak; punchline'ın (makineden özür) başlığa girmemesi için "saksı" önde.
2. `Saksıya günaydın demek` (22)
3. `Kahve makinesinden özür dilerim` (31) — punchline'a çok yakın, yedek.

**Açıklama**
```
Ev arkadaşı sabahları bitkilere günaydın der. Derya buna gülüyordu. Kendi sabahı da çok farklı değildi.

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Derya anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #evarkadaşı
```
**Hashtag:** #kısacası #standup #evarkadaşı
**Etiketler (14):** `E8, saksı, bitki, ev arkadaşı, ev arkadaşı komik, kahve makinesi, derya`
**Kapak:** 3,5. sn · yazı: `SAKSIYA GÜNAYDIN` (alternatif: `BİTKİYLE KONUŞAN`).
**Sabit yorum:** `Siz hiç eşyaya "pardon" ya da "teşekkürler" dediniz mi? İlk aklınıza gelen eşya hangisi?`
**Riskler / notlar**
- "Marul çığlık atıyormuş" bilimsel iddia değil, karakterin saçma inancı; açıklamada bitkilerle ilgili gerçek bilgi iddiası yok.
- Rol/TTS satırında "mesihvari" kelimesi çıkarılsın ("sakin, pes etmeyen").
- İskelet uyarısı: 12, 14, 16 (imza-laf) ve 14, 15, 19 (ev arkadaşı) ardışık olmasın.

### 15 · Eşya Değil, Kutu (Barış, 57 sn) · `out/15-standup-esya-degil-kutu.mp4`
**Başlık seçenekleri**
1. `Minimalist ev arkadaşım var` (27) **[ÖNERİLEN]** — tanınabilir tip, spoiler yok.
2. `14 kutuya sığan hayat` (21)
3. `Eşya değil, kutu` (16)

**Açıklama**
```
Ev arkadaşı minimalist oldu. Barış da eşyalarını azaltmaya karar verdi. Kutuları saymak gerekti.

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Barış anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #evarkadaşı
```
**Hashtag:** #kısacası #standup #evarkadaşı
**Etiketler (14):** `E8, minimalist, minimalizm, ev arkadaşı, kutu, taşınma, barış`
**Kapak:** 3,5. sn · yazı: `14 KUTU` (alternatif: `EŞYAYI AZALTTIM`). Kutular markasız.
**Sabit yorum:** `Evinizde "bir gün lazım olur" diye saklanan kutunun içinde ne var?`
**Riskler / notlar**
- ZORUNLU: denetimde `(kapanış)` satırı eksikti; kapanış satırı ("Bu video da on beşinci kutu olsun") videoya eklenmiş olmalı. Yoksa yüklenmez.
- "Ne Halt Bu" kutu etiketi seviye 1-2, ekranda yazılı; ilk 5 sn, başlık ve kapakta yok. İstenirse "Ne Bu Şimdi".
- Minimalizm bir yaşam tarzı; alay değil, anlatıcının kendi çelişkisi.
- En kısa video (57 sn): ilk yayınlanan 'kısa' örnek olarak süre karşılaştırmasında işe yarar.

### 16 · Su İç, Geçer (Derya, 84 sn) · `out/16-standup-su-ic-gecer.mp4`
**Başlık seçenekleri**
1. `Ofis ablası her derde su der` (28) **[ÖNERİLEN]** — tanıdık tip, spoiler yok, sağlık sözü vermiyor.
2. `Su iç, geçer` (12) — çok aranan kalıp ama sağlık vaadi gibi okunabilir, yedek.
3. `Her derdin ilacı su mu?` (22) — sağlık çağrışımı, önerilmez.

**Açıklama**
```
Ofiste her derde "su iç, geçer" diyen bir abla var. Derya ise suçlu olarak başka birini buldu.

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Derya anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #ofis
```
**Hashtag:** #kısacası #standup #ofis
**Etiketler (13):** `E8, su iç geçer, ofis hayatı, ofis komik, ofis ablası, derya`
**Kapak:** 3,5. sn · yazı: `SU İÇ, GEÇER` (alternatif: `HER DERDE SU`). Su bardağı markasız.
**Sabit yorum:** `Ofisinizde her derde aynı cümleyi söyleyen kim? Sizin ofisin "su iç, geçer"i ne?`
**Riskler / notlar**
- ZORUNLU düzeltme videoya işlenmiş olmalı: tag "Başım geçti" yerine **"Su güzelmiş"** (su ile baş ağrısı geçti = tıbbi iddia olmasın). Açıklama, etiket ve yorumda "ağrı, baş, tedavi, ilaç" kelimeleri yok (bu planda da kullanılmadı).
- "Merkür retrosu" memi yaygın; gezegen callback'i özgün ama web taraması yapılmadı.
- En uzun video (84 sn) ve şablon iskeleti (12, 14, 16). Zayıf çıkarsa ilk yedek plan adayı.

### 17 · Gelmiyor (Derya, 76 sn) · `out/17-standup-gelmiyor.mp4`
**Başlık seçenekleri**
1. `Geliyor mu, gelmiyor mu?` (24) **[ÖNERİLEN]** — tek harflik oyun, merak, spoiler yok (ne olduğu söylenmiyor).
2. `Telefonda yanlış duydum` (23)
3. `Gece on birde halı yıkamak` (26)

**Açıklama**
```
Telefon kötü çekti. "Gelmiyor" kelimesi başka bir şey olarak duyuldu. Derya gece on birde ne yaptığını anlatıyor.

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Derya anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #anne
```
**Hashtag:** #kısacası #standup #anne
**Etiketler (13):** `E8, yanlış duymak, misafir, halı yıkama, ev temizliği, derya`
**Kapak:** 3,5. sn · yazı: `TEK HARF` (alternatif: `GELİYOR MU?`). Telefon çizimi markasız, gerçek uygulama arayüzü yok.
**Sabit yorum:** `Siz hiç tek bir kelimeyi yanlış duyup koca bir hazırlığa girdiniz mi? Neydi?`
**Riskler / notlar**
- İsteğe bağlı küçük düzeltme: "o kadın" yerine "Ayşe teyze" (saygı, sıcaklık). Uygulanmışsa açıklamada "teyze" kelimesi kullanılabilir; uygulanmadıysa kullanılmaz.
- İlk "ulan" ~12. sn (seviye 1-2). Anne sevecen. Kapanış hikâyeye bağlı.
- "Anne/misafir" iskeleti 11, 12, 17: ardışık değil.

### 18 · Yol Üstü (Derya, 72 sn) · `out/18-standup-yol-ustu.mp4`
**Başlık seçenekleri**
1. `Spora gidiyorum diye çıktım` (27) **[ÖNERİLEN]** — herkesin kendine söylediği yalan, tanıdık, spoiler yok.
2. `Spor salonu yolunda ne oldu?` (28)
3. `Yol üstü` (8) — kısa, aranmaz.

**Açıklama**
```
"Spora gidiyorum" diye evden çıktı. Yolda kendine küçük küçük şeyler söyledi. Navigasyon hep "yeniden hesaplanıyor" dedi.

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Derya anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #spor
```
**Hashtag:** #kısacası #standup #spor
**Etiketler (13):** `E8, spora gitmek, spor salonu, pastane, erteleme, derya`
**Kapak:** 3,5. sn · yazı: `SPORA GİDİYORUM` (alternatif: `YOL ÜSTÜ`). Pastane ve poğaça kapakta görünmesin (şakayı verir).
**Sabit yorum:** `Siz kendinize spora/işe/derse gitmek için hangi küçük yalanı söylersiniz?`
**Riskler / notlar**
- İlk "ulan" 1. satırın sonunda (~6-7. sn): "ilk 5 sn temiz" kuralının hemen dışında; kapak karesi (3,5. sn) argosuz kalır. Reklam hassasiyeti için ilk cümle argosuz yeniden kaydedilebilir, zorunlu değil.
- İsteğe bağlı sigorta: "Aç karnına spor zararlıymış" yerine "olmazmış" (sağlık iddiasını kaldırır). Açıklamada vücut/kilo/diyet kelimesi yok.
- Görselde direksiyon başında yemek yeme / telefona bakma çizilmesin; poğaça park halinde yenir.
- Benzerlik orta-düşük ("spor yerine yemek" yaygın).

### 19 · İsim Yazan (Barış, 69 sn) · `out/19-standup-isim-yazan.mp4`
**Başlık seçenekleri**
1. `İsmi yazan şeye dokunulmaz` (26) **[ÖNERİLEN]** — herkesin bildiği kural, ters köşe başlıkta yok.
2. `Buzdolabında isim yazmak` (24)
3. `Kural benim` (11) — punchline'a çok yakın, önerilmez.

**Açıklama**
```
Ev arkadaşlarının buzdolabı kuralı: ismi yazan şeye dokunulmaz. Barış bu kuralı koyduğuna hiç pişman olmadı. Bir akşama kadar.

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Barış anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #evarkadaşı
```
**Hashtag:** #kısacası #standup #evarkadaşı
**Etiketler (13):** `E8, buzdolabı, buzdolabı kuralı, ev arkadaşı, süt, barış`
**Kapak:** 3,5. sn · yazı: `İSİM YAZAN` (alternatif: `BU SÜT KİMİN?`). Süt/yoğurt kutusu markasız, logo çizilmez.
**Sabit yorum:** `Buzdolabında isim yazılı bir şey yediniz mi hiç? İtiraf zamanı.`
**Riskler / notlar**
- Benzerlik orta ("ev arkadaşı + buzdolabı etiketi" sitcomlarda çok işlenmiş). Yayın öncesi "buzdolabında isim yazmak" taraması yapılmadı.
- Dil seviyesi 0 (temiz). Görselde mühür/belediye/resmî tabela benzeri çizim olmasın ("yönetmelik" tonu sadece ses yönergesi).
- 15 ile ardışık değil (ev arkadaşı iskeleti).

### 20 · Sesli Mesaj (Barış, 62 sn) · `out/20-standup-sesli-mesaj.mp4`
**Başlık seçenekleri**
1. `Nefessiz sesli mesaj` (20) **[ÖNERİLEN]** — kanalın ilk videosunun (sesli mesaj) izleyicisini tanır; merak, spoiler yok.
2. `Sesli mesajın ilk 5 saniyesi` (29)
3. `Nefes almadan konuşan mesaj` (27)

**Açıklama**
```
Ablasının nefes almadan gönderdiği sesli mesajı Barış dinledi. Başı çok ciddiydi.

Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı.
KISACASI SAHNE serisi: Barış anlatıyor.
Yeni videolar için abone ol: @kisacasitv

#kısacası #standup #seslimesaj
```
**Hashtag:** #kısacası #standup #seslimesaj
**Etiketler (13):** `E8, sesli mesaj, sesli mesaj komik, aile mesajı, panik, barış`
**Kapak:** 3,5. sn · yazı: `NEFESSİZ MESAJ` (alternatif: `ÇOK ACİL!`). **Kapakta çocuk figürü yok**; çocuk sadece ses.
**Sabit yorum:** `Sizin ailenizde nefes almadan sesli mesaj atan kim? Başı panik olup sonu ne çıktı?`
**Riskler / notlar**
- Açıklama ve etiketlerde "yeğen/çocuk" geçmez (çocuk karakter yalnızca sentetik ses; gerçek çocuk sesi/klon olmamalı).
- İsteğe bağlı: "Koşarak yirmi dakikada vardım" (ulaşım biçimi netleşir; sürüş hızı övülmesin). Kırmızı ışıkta tehlikeli karşıdan karşıya geçiş çizilmesin. "Bip" tek mekanizma: söylenen "bip, bip, bip" + altyazı, üstüne efekt bindirilmez.
- Kan, yara, bandaj çizilmez (soğan, kırmızı biber, kesme tahtası olabilir).
- Tema ilk videoyla (#1 sesli mesaj) yakın: farklı olduğu ilk 3 saniyede belli olsun.

---

## 3. YAYIN SIRASI VE TAKVİM

### 3.1 Sıra mantığı
Anlatıcı dengesi: Derya 7 (09, 11, 13, 14, 16, 17, 18), Barış 5 (10, 12, 15, 19, 20). Barış araya girdiği için 12 videoda yalnızca **bir** Derya-Derya ardışıklığı kaldı (son iki video, farklı iskeletler).
Yasaklı komşuluk (hiçbiri yan yana değil): imza-laf 12-14-16; ev arkadaşı 14-15-19; anne 11-12-17; yol/araba 09-11-13-18.

| Sıra | Video | Anlatıcı | İskelet |
|---|---|---|---|
| 1 | 11 Üçüncü Yol | Derya | anne + yol |
| 2 | 10 Kıdemli Uzman | Barış | ofis/kedi |
| 3 | 13 Olmayan Pedal | Derya | yol (baba) |
| 4 | 20 Sesli Mesaj | Barış | aile mesajı |
| 5 | 17 Gelmiyor | Derya | anne |
| 6 | 15 Eşya Değil, Kutu | Barış | ev arkadaşı |
| 7 | 16 Su İç, Geçer | Derya | imza-laf |
| 8 | 19 İsim Yazan | Barış | ev arkadaşı |
| 9 | 09 Tabelanın Arkası | Derya | yol |
| 10 | 12 Bir Lokma | Barış | imza-laf + anne |
| 11 | 18 Yol Üstü | Derya | yol |
| 12 | 14 Saksıya Günaydın | Derya | imza-laf + ev arkadaşı |

### 3.2 İlk 3 (en güçlü) ve neden
Ölçüt: kanalın kendi verisi (02-veri: kedi, düğün, Türk annesi, aile temaları en güçlü), kısalık, paylaşılabilirlik, denetim temizliği, başlıkta aranabilir kelime. Ölçüm yapılmadığı için bu bir **tahmindir**.
1. **11 Üçüncü Yol:** anne + düğün + navigasyon (veride en güçlü üç tema), net kurulum-punchline, 62 sn. Riski: iki düzeltme işlenmeli.
2. **10 Kıdemli Uzman:** "kedi" kanalın en güçlü teması, en kısa ikinci videolardan (62 sn), Barış'ı tanıtır. Riski: benzerlik (viral kedi-bardak gözlemi).
3. **13 Olmayan Pedal:** baba, yan koltuk; "babana yolla" paylaşımı üretir, trafik güvenliği temiz, 68 sn.
Hemen arkada: 20 (ilk videoyla bağ), 17 (anne), 09 (denetimde detaylı, düzeltme listesi açık).
Başlangıç videosu: **11 Üçüncü Yol.**

### 3.3 Ritim ve saat
- **Haftada 3 stand-up** (Sal, Per, Cmt). Gerekçe: üretim bitti ama tek bir sahne/format; çok sık yüklemek "özgün olmayan içerik/şablon" riskini (01-kurallar §2) ve izleyicide format yorgunluğunu artırır. Veri iyi çıkarsa 4'e çıkılır (aşağıda).
- Stand-up günleri Salı/Perşembe/Cumartesi seçildi çünkü STRATEJI takviminin Pzt/Çar/Cum/Paz günlerine **dokunmuyor**; mevcut #4 karınca (Pzt 30 Kas), #5 düğün (Çar 2 Ara), #3 kaplar (Cum 4 Ara) yerinde kalır. İki videonun arası en az 36 saat.
- Saatler STRATEJI §4 ile aynı: hafta içi ana 19:30, test 12:30; hafta sonu ana 12:00, test 20:30. **Hepsi [DOĞRULANMADI]**: Türkiye'ye özgü saatlik veri yok, kanalda tek ölçüm var (#1, ~1.000 görüntülenme, 28 Kas 12:00'de yüklendi, 7 saat sonra; hangi saatin iyi olduğunu söylemiyor). Studio'daki "İzleyicilerinizin YouTube'da olduğu zamanlar" raporu dolunca düzeltilir.

### 3.4 İlk iki hafta + 4 hafta takvimi (başlangıç: Salı 1 Aralık 2026)
**Başlama kapısı (önkoşul):** bölüm 5 kontrol listesi 11 için Pzt 30 Kas akşamına kadar tamam ve kanal sahibi onayı + ses kalite kapısı (duyguyu aktarıyor) geçilmiş. Olmazsa **tüm takvim bir hafta kayar** (8 Ara Salı), aradaki boşluğa mevcut videolar kalır.

| Hafta | Gün / tarih | Saat | Video | Not |
|---|---|---|---|---|
| **W1 (kontrol)** | Sal 1 Ara | 19:30 | 11 Üçüncü Yol | #4 (Pzt) ve #5 (Çar) ile aynı saat: format karşılaştırması temiz |
| | Per 3 Ara | 19:30 | 10 Kıdemli Uzman | W1'de iki video da 19:30 (referans) |
| | Cmt 5 Ara | 12:00 | 13 Olmayan Pedal | hafta sonu ana saat |
| **W2 (A/B: saat)** | Sal 8 Ara | 19:30 | 20 Sesli Mesaj (Barış) | A: akşam |
| | Per 10 Ara | 12:30 | 17 Gelmiyor (Derya) | B: öğle |
| | Cmt 12 Ara | 20:30 | 15 Eşya Değil, Kutu | hafta sonu test saati |
| **W3 (A/B ters)** | Sal 15 Ara | 19:30 | 16 Su İç, Geçer (Derya) | Derya artık akşam |
| | Per 17 Ara | 12:30 | 19 İsim Yazan (Barış) | Barış artık öğle |
| | Cmt 19 Ara | 12:00 | 09 Tabelanın Arkası | not: STRATEJI'deki #9 Minibüs Cmt 19 Ara'da; o video üretilmediği için çakışma yok, üretilirse biri kayar |
| **W4 (kazanan saat)** | Sal 22 Ara | kazanan saat | 12 Bir Lokma | W2-W3 sonucuna göre |
| | Per 24 Ara | kazanan saat | 18 Yol Üstü | |
| | Cmt 26 Ara | 12:00 | 14 Saksıya Günaydın | 28-30 Ara "yılın özeti" için yer açık |

**A/B nasıl okunur:** W2 ve W3'te her anlatıcı hem akşam hem öğle saatinde bir video alır (Barış: 20 akşam, 19 öğle; Derya: 17 öğle, 16 akşam), böylece anlatıcı etkisi bir miktar dengelenir. Yine de video başına 1 örnek vardır; farkın büyük (yaklaşık iki kat) olması gerekir, aksi hâlde "belirsiz" sayılır ve STRATEJI'deki 19:30 ana saat korunur.
**Hafta sonu testi:** W2 Cmt 20:30, W1/W3/W4 Cmt 12:00; tek örnek, ipucu sayılır.

**4/hafta seçeneği:** Eğer W1 bitiminde (Pzt 7 Ara) ölçütler "iyi" bandındaysa (bölüm 4), W3'e Cuma 20:30 eklenir: W3 = 16, 19, 09, **12** (Cum 18 Ara 20:30), W4 = 18, 14. Yüklemeler arası 36 saatin altına inmez.

### 3.5 Yedek plan (zayıf ya da beğenilmeyen videolar)
**"Zayıf" tanımı [varsayım, DOĞRULANMADI]:** 48. saatte izlendi/kaydırıldı oranı < %45 **ve** kanalın önceki videolarının medyanının belirgin altında (yaklaşık yarısı).
1. **Video silinmez, yeniden yüklenmez** (tekrar yükleme "özgün olmayan içerik" riski). Başlığı gerekirse düzenlenir (başlık değişebilir).
2. **Sıra değiştirilir:** sıradaki aynı iskeletli video (özellikle 12, 14, 16 imza-laf grubu) bir sonraki haftaya itilir, yerine farklı iskeletli video öne alınır (örn. 16 zayıf çıkarsa 12 ve 14 geri çekilir, 20 / 09 / 19 öne gelir).
3. **Ders çıkarılır, kopyalanmaz:** zayıf çıkan videoda ilk 5 saniye, süre, saat ve anlatıcı ayrı ayrı irdelenir; sonraki videolara yalnızca yazı/kanca düzeltmesi uygulanır (yayınlanmamış videolarda ilk cümle kısaltılabilir; üretim işi, kanal sahibi onayı gerekir).
4. **Üst üste 3 zayıf video:** stand-up duraklatılır, geri kalan 6+ video birkaç hafta beklemeye alınır, kanal normal böcek/aile akışına döner; stand-up en fazla 2 videoyla yeniden denenir.
5. **Çok iyi çıkan video:** aynı anlatıcı + aynı iskelet 48 saat içinde tekrar edilmez; bir sonraki farklı iskeletli video öne alınır; iyi çıkan videonun teması (kedi/baba/anne) başka bir video başlığıyla yedeklenir.
6. En zayıf adaylar (tahmin): **16 Su İç, Geçer** (84 sn en uzun, şablon iskeleti, sağlık çağrışımı), **12/14** (aynı iskelet), **19** (benzerlik orta), **18** (ilk "ulan" erken). Bunlar takvimin ikinci yarısında zaten.

---

## 4. ÖLÇÜM: İLK 48 SAATTE 5 METRİK

Studio > Analytics > Shorts (içerik bazında). Ölçüm: 24. ve 48. saat; karşılaştırma önceki videolara ve stand-up videoları arasında. Alt eşikler **[DOĞRULANMADI]**, 57-84 sn video için ve 20 video öncesi veri bulunmadığı için varsayımdır; 20 videodan sonra kanalın kendi medyanına göre yeniden yazılır (STRATEJI §7).

| # | Metrik | İyi | Orta | Zayıf | İyi ise | Zayıf ise |
|---|---|---|---|---|---|---|
| 1 | **İzlendi / kaydırıldı** (viewed vs swiped away) | %60+ | %45-60 | <%45 | Aynı anlatıcı ve iskeletle devam etme, sıra aynı kalır | İlk 5 saniye ve kanca sorunu: sonraki videolarda ilk cümleyi/kapak yazısını revize et; saati kontrol et |
| 2 | **Ortalama izlenme yüzdesi** | %50+ (60 sn+ için) | %35-50 | <%35 | Süre sorunu değil; 4/hafta düşünülür | Süre/tempo sorunu: ortada düşüş noktası varsa (Studio izlenme eğrisi) sonraki videoda o bölüm kısaltılır |
| 3 | **Yorum oranı** (1.000 görüntülenme başına yorum) | 3+ | 1-3 | <1 | Sabit yorum sorusu işe yarıyor, benzer soru kalıbı kullan | Soru hikâyeye daha bağlı yazılır; ilk 3 yoruma cevap hızlandırılır |
| 4 | **Abone dönüşümü** (1.000 görüntülenme başına abone) | 2+ | 0,5-2 | <0,5 | "Kısacası Sahne" listesi öne çıkarılır; kanal bannerına tek cümle eklenir (kanal sahibi) | İzleyici kanalı tanımıyor: kapanış callback'i ve oynatma listesi kontrol edilir; format kanalla uyumsuz olabilir |
| 5 | **Paylaşım** (1.000 görüntülenme başına) | 3+ | 1-3 | <1 | O tema (baba, anne, ofis) öne alınır | Konu çok kişisel olabilir; "birine yolla" doğası yüksek temalar (kedi, anne, baba) öne çekilir |

**Karar noktaları**
- **Per 3 Ara 17:00 (W1):** 11'in 46. saati. Metrik 1 zayıf **ve** metrik 2 zayıfsa, 10 yine yayınlanır (tek video örneklem değil) ama 13 öncesi ilk 5 sn gözden geçirilir.
- **Pzt 7 Ara:** W1 özeti; 3 video + kanalın mevcut videoları karşılaştırılır; "4/hafta" kararı.
- **Pzt 14 Ara:** W2 özeti; saat A/B ilk okuması.
- **Pzt 21 Ara:** W3 özeti; kazanan saat ve 20. video değerlendirmesi (STRATEJI'deki "20. videodan sonra kazanan saat").
- Tek bir videonun düşük/yüksek çıkması karar için yeterli değildir; en az 3 video aynı yönü gösterince değişiklik yapılır.

---

## 5. YÜKLEME ÖNCESİ KONTROL LİSTESİ

Her video için işaretlenecek. Yüklemeyi **kanal sahibi** yapar; hiçbir ajan yüklemez.

**Ortak maddeler (her satırda aynı anlama gelir)**
- **Ses dinlendi:** baştan sona dinlendi, duygu aktarılıyor (SES KALİTE KAPISI), duraksama/robotik bölüm yok, tepe/seviye sorunu yok (master_audio.sh sonrası).
- **Altyazı:** büyük, okunur, Türkçe karakterler doğru (ş, ğ, ı, İ), ses ile uyumlu, argo yıldızlanmamış/gerekmedi, kapak karesinde argo yok.
- **Benzer espri taraması:** YouTube/TikTok'ta "[konu anahtar sözcüğü]" araması yapıldı; imza replik/aynı punchline yok; sonuç "yapılmadı / temiz / benzer var" diye işaretlendi.
- **Açıklamada uyarı:** "Karakterler ve olaylar kurgusaldır. Yetişkinler için kısa animasyon mizahı." birebir var; "çocuk/çizgi film/yeğen" yok; 3 hashtag; etiketler 500 karakter altı.
- **Denetim düzeltmeleri videoya işlendi:** bölüm 2'deki ZORUNLU maddeler.
- **Kapanış:** punchline ve tag'den sonra 2-4 sn hikâyeye bağlı beğen/yorum/abone ol; yalvarma/ödül/tehdit yok; düğmeler YouTube arayüzünün kopyası değil.
- **Telif:** efektler `sounds/generated/` veya CC0; CC BY varsa açıklamada kredi; font ticari kullanıma uygun; marka/logo/uygulama arayüzü yok.
- **Ayarlar:** çocuklara özel Hayır · yapay içerik Hayır · yaş kısıtı yok · playlist "Kısacası Sahne".

| Video | Ses dinlendi | Altyazı | Benzer espri taraması | Açıklamada uyarı | Özel madde (yüklemeden önce) |
|---|---|---|---|---|---|
| 11 Üçüncü Yol | [ ] | [ ] | [ ] navigasyon+anne+düğün | [ ] | "damat bey", "(bip)" izi yok |
| 10 Kıdemli Uzman | [ ] | [ ] | [ ] kedi bardak iter | [ ] | "bas" görseli net |
| 13 Olmayan Pedal | [ ] | [ ] | [ ] yan koltuk freni | [ ] | boş otopark/hız güvenliği |
| 20 Sesli Mesaj | [ ] | [ ] | [ ] nefessiz sesli mesaj | [ ] | "bip" tek mekanizma, kapakta çocuk yok, "yeğen" yazılmadı |
| 17 Gelmiyor | [ ] | [ ] | [ ] "geliyor/gelmiyor" yanlış duyma | [ ] | "o kadın" düzeltmesi (isteğe bağlı) |
| 15 Eşya Değil, Kutu | [ ] | [ ] | [ ] minimalist ev arkadaşı | [ ] | **kapanış satırı eklendi** |
| 16 Su İç, Geçer | [ ] | [ ] | [ ] su iç geçer / Merkür | [ ] | tag "Su güzelmiş", "kutsal mantra" yok |
| 19 İsim Yazan | [ ] | [ ] | [ ] buzdolabında isim | [ ] | resmî mühür/tabela çizimi yok |
| 09 Tabelanın Arkası | [ ] | [ ] | [ ] dar sokak geri gitmeme | [ ] | "Arabası siyah, kocaman", karşıdaki sürücü siluet |
| 12 Bir Lokma | [ ] | [ ] | [ ] anne "bir lokma" | [ ] | TTS "kutsal yazı" ifadesi kalktı |
| 18 Yol Üstü | [ ] | [ ] | [ ] spora gidip pastane | [ ] | direksiyonda yeme/telefon çizilmedi, ilk "ulan" ~6-7. sn |
| 14 Saksıya Günaydın | [ ] | [ ] | [ ] bitkiye günaydın | [ ] | "mesihvari" TTS ifadesi kalktı |

**Plan düzeyinde ek kontroller (bir kez)**
- [ ] Süre: Studio'da 57-84 sn videolar "Shorts" olarak sınıflandırılıyor (doğrulanmadı).
- [ ] Kapak yazısı/kanca videonun ilk 1-4 sn'sinde ekranda (yoksa montaja eklenir).
- [ ] Aynı sahne/poz/arka plan + yalnızca metin değişen "şablon" izlenimi: her videoda kadraj, prop, ekran öğesi ve efekt farklı; kontrol edilmeden 12'si arka arkaya yüklenmez.
- [ ] Kanal sahibi onayı ve "Kısacası Sahne" listesinin oluşturulması.
