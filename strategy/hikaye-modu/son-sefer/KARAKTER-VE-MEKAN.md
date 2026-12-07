# Son Sefer – Karakter ve Mekân Rehberi

> Taslak, 07.12.2026. Referans sayfaları: `public/hikaye/son-sefer/referans/`. Kanal sahibi bunları Gemini
> uygulamasında kendisi çizer; promptları `b01-gemini.txt` dosyasındadır (kaynakları `scripts/hikaye_gorsel.py`).
> Hikâye bugün (2026) geçer. Her bölümün karelerinde, o karede görünen
> karakterlerin ve mekânın sayfaları eklenir (kural kitabı 3.3).

## Stil cümlesi (her kare promptunun sonuna aynen eklenir)

Modern çizgi roman stili: kalın siyah mürekkep kontur, düz renk ve yumuşak gölge, gölgelerde yarım ton nokta, kara
film ışığı. Gece paleti: gece mavisi #0E1A2B, sodyum lamba turuncusu #F28C28, dolmuş sarısı #F2C200 ve yalnızca
ipuçlarında kullanılan kırmızı #D7263D. Yağmurlu bir İstanbul gecesi. Yazı, logo ve konuşma balonu yok. Promptun
İngilizcesi `scripts/hikaye_gorsel.py` içindeki `STIL` değişkenindedir.

## Ses tonu

Dış ses Nevzat'tır: birinci tekil şahıs, alçak, yorgun ve az kelimeli konuşur. Esprisi kuru, cümleleri kısadır.
("Yirmi altı yıldır bu hattayım. Gece ikiden sonra kimse binmez.")

## Karakterler

| Ad | Sayfa | Görünüş (değişmez) | Kişilik ve ses | İlk göründüğü yer |
|---|---|---|---|---|
| **Nevzat** (ana karakter) | `nevzat.png` ✅ | 52 yaşında. Gri kasket, kalın siyah bıyık, sol kaşında küçük yara izi, bordo örgü yelek, kolları kıvrık açık mavi gömlek, eski çelik saat | İyi kalpli, az konuşur, bir şeyden suçluluk duyuyor. Ses: 50'lerinde, kısık ve sakin bir erkek | Bölüm 1 |
| **Gri Paltolu** | `gri-paltolu.png` ✅ | Uzun boylu, zayıf, 60 yaşında. Kömür grisi palto, yakası kalkık; gri fötr şapka, gözleri hep gölgede; siyah eldiven; kırmızı etiketli eski kahverengi evrak çantası | Neredeyse hiç konuşmaz ("Son durak."). Ses: derin, yavaş | Bölüm 1 |
| **Durak Kâhyası Remzi** | `remzi.png` ⚠️ yeniden çizilecek (elinde telsiz var, telefon olmalı) | 63 yaşında. Göbekli; kalın siyah çerçeveli gözlük; tepesi kel, yanları beyaz; beyaz bıyık; kahverengi deri mont, ekose gömlek, elinde akıllı telefon, kemerinde büyük anahtarlık | Babacan, şakacı ve herkesin sevdiği biri. Ses: neşeli ve gür. Bölüm 1'de yalnızca telefondan duyulur | Bölüm 1 (ses), Bölüm 2 |
| **Komiser Yardımcısı Defne** | `defne.png` (çizilmedi, yalnızca B dalı) | 32 yaşında. Sıkı topuz saç, tek gümüş halka küpe, lacivert polis kazağı (yazısız), kulağının arkasında kalem, karton bardakta çay | Sakin, şüpheci ve hızlı düşünür. Ses: net bir genç kadın | Bölüm 2 (B dalı) |

## Mekânlar

| Mekân | Sayfa | Not |
|---|---|---|
| Dolmuşun içi, arka koltuktan bakış | `dolmus-ic.png` ⚠️ yeniden çizilecek (araç eski model) | 2020'lerin sarı İstanbul dolmuşu: tavanda LED şerit, torpidoda telefon tutucu ve USB şarj, para tablası, koyu kırmızı koltuklar, nazar boncuğu |
| **İmza karesi:** dikiz aynası | `dikiz-aynasi.png` ⚠️ yeniden çizilecek | Kamera arka koltukta. Nevzat öne bakar; aynada yalnızca gözleri ve yaralı kaşı görünür. Arka koltuktaki eşya aynada değil, ön planda kameranın yanında olur. Her bölümde en az bir kez |
| Dolmuşun dışı, sahil yolu | `dolmus-dis.png` ⚠️ yeniden çizilecek | 2020'lerin sarı dolmuşu, çatıda tabela ya da taksi lambası yok, ıslak asfalt, deniz, sodyum lambalar. Çatı tabelası boştur (hat adı Remotion'da eklenir) |
| Son durak | `son-durak.png` ⚠️ yeniden çizilecek | Bugünün metal-cam durağı, sönük reklam panosu, yanıp sönen tek lamba, kepenkli simit büfesi, uzakta vapur ışığı |
| Kooperatif garajı | `garaj.png` ⚠️ yeniden çizilecek | Oluklu sac çatı, iki yeni model dolmuş, güvenlik kamerası, sıra sıra dolaplar (17 numara), sallanan tek ampul |
| Karakol | `karakol.png` (çizilmedi, yalnızca B dalı) | Ahşap tezgâh, floresan lamba, duvar saati, yazı ya da amblem yok |
| Çanta (eşya) | `canta.png` ⚠️ yeniden çizilecek | Bilerek eski (ipucu). Kırmızı etiket; telefon dış cepte, kilit kapalı |

Bilinen kusurlar: Gemini dolmuşa taksi tepe lambası koyuyor, Remzi'nin sayfasında da arkada damalı bir taksi var.
Sorun olursa kare promptuna "no taxi roof light, no checker pattern" eklenir.

## Gizli ana hikâye (izleyiciye bölüm bölüm açılır; dallar bununla çelişmez)

- 1999 kışında Nevzat ve arkadaşı **Kenan** aynı hatta dolmuş çalıştırıyordu. Bir gece hattın kasası kayboldu:
  kooperatifin kasası, bütün şoförlerin bir yıllık ortak birikimi. Aynı gece Kenan da ortadan kayboldu ve herkes onu suçladı.
- Nevzat o gece garajda bir şey gördü ama sustu: kasayı Kenan'ın değil, **Remzi'nin** elinde görmüştü. Remzi o
  zaman da durak kâhyasıydı ve Nevzat'ın borcunu kapatıp onu susturdu. Nevzat'ın suçluluğu buradan geliyor.
- **Gri Paltolu, Kenan'dır.** 26 yıl sonra adını temizlemek için döndü. Çantada kanıt var: 1999 tarihli fotoğraf,
  eski garajdaki **17 numaralı dolabın** anahtarı ve kasa defterinin yırtık son sayfası.
- Telefondaki dost ses Remzi asıl suçludur. İzleyici bunu en erken 4. bölümde anlar; 2. ve 3. bölümde yalnızca küçük
  ipuçları verilir (soğuk bakış, garajı kilitlemek istemesi).
- Hikâye bugün (2026) geçer: para, telefon ve araçlar bugünün. 1999'dan kalan tek şeyler çantadaki kanıtlardır
  (fotoğraf, anahtar, defter sayfası, kaset). Hikâyede doğaüstü bir şey yoktur.
- Gri Paltolu, Nevzat'ın adını bilir ve sesi ona tanıdık gelir (Kenan olduğu için).
- Gerçekçilik: dolmuşçular telsiz kullanmaz, telefonla haberleşir; durağın başında "durak kâhyası" olur; ortak para
  kooperatifin kasasındadır.
