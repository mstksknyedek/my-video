---
name: son-bir-el
description: "Son Bir El" dizisinin (Şenler Kıraathanesi'nde geçen, okey masası etrafında dikey 9:16 animasyon skeçleri) yapım rehberi - karakterler, mekân ve masa düzeni, okey taş sayıları, kamera kuralları, sesler, görsel üretimi (scripts/gorsel.py) ve Remotion kurgusu. Yeni bölüm yazarken, plan/görsel üretirken, devamlılık denetlerken ya da pilotu (SonBirElPilot) değiştirirken kullan; kullanıcı "Son Bir El", "kıraathane", "okey masası", "Serkan/Derya/Fikret..." dediğinde de.
---

# Son Bir El

Dört arkadaş, bir okey masası, araya giren telefonlar ve her şeyi gören seyirciler. Her bölüm 20-30 sn,
dikey 1080x1920, 30 fps. Kaynaklar:

- Kullanıcının referans paketi (DEĞİŞTİRME, sabit kaynak): `seriler/son-bir-el/referans/`
  (karakter ön/yan çizimleri, mekânın 4 fotoğrafı, pilot çekim notu, telefon VS örneği).
- Üretilen planların ana PNG'leri: `seriler/son-bir-el/uretim/`; her planın istemi: `seriler/son-bir-el/istemler/`
  (`ortak-stil.txt` her istemin başına eklenir).
- Videoda kullanılan JPG'ler: `public/son-bir-el/<bölüm>/`. Sesler: `public/voice/son-bir-el-<bölüm>/`.
- Pilot kurgusu: `src/sonbirel/SonBirElPilot.tsx` (yeni bölümler onun `Plan`, `Altyazi`, telefon VS kalıbını kopyalar).

## Karakterler ve sesler

| Karakter | Görünüş (çizimdeki gibi, değiştirme) | Rol | Ses (`voice/sesler.json`) |
|---|---|---|---|
| Serkan | kıvırcık, açılmış alın, sakal; hardal-kahve mont, kahve kazak | ana oyuncu, hep dalgın; Derya'nın eşi | `serkan`: Chirp3-HD-Sadachbia |
| Derya | dalgalı kızıl-kahve saç, altın halka küpe, mürdüm hırka, krem bluz | telefonda, evde; her şeyi bilir | `derya`: Chirp3-HD-Despina (telefonda bant filtresi, aşağıda) |
| Cengiz | uzun ince, haki gömlek, kolları kıvrık | sessiz, fırsatçı; Serkan'ın sağında | henüz ses yok |
| Nihat | iri, kalın bıyık, gözlük alnında, lacivert örgü yelek, ekose gömlek | masanın karşısı; tepkisi yüzünde | henüz ses yok |
| Volkan | genç, kıvırcık, kot ceket, beyaz tişört | Serkan'ın solunda | henüz ses yok |
| Fikret | zayıf, kır dalgalı saç, ekose gömlek, kalın kaşlar | seyirci, alçak taburede; laf taşır | `fikret`: Chirp3-HD-Algenib, perde 0.9, tempo 0.95 |
| İlyas | kır saç, sakal, bej gömlek, bordo önlük, gümüş tepsi | ocakçı; çayı tepsiden yanlığa indirir | henüz ses yok |
| Bülent | dalgalı siyah saç, keçi sakal, hardal şişme mont, araba anahtarı | henüz kullanılmadı (anahtar bir şakaya bağlanabilir) | henüz ses yok |
| Tayfun | ince uzun, yeşil kasket, kiremit kazak | henüz kullanılmadı | henüz ses yok |

Yeni karaktere ses verirken kanalda kullanılan sesleri (Iapetus, Puck, Charon, Orus, Leda, Vindemiatrix) ve
bu dizinin seslerini tekrar kullanma; `voice/sesler.json`'a `_not` ile ekle.

## Mekân ve masa (ana düzen = tepeden plan)

`referans/Şenler Kıraathanesi/04 - Tepeden masa.png` ANA DÜZENDİR. Pencere/soba/ocak açıları odanın
görünüşü için referanstır ama masa düzenleri tepeden planla uyuşmaz (sandalyeler köşede, ıstakalar V
şeklinde, önde tabure); masa düzenini onlardan alma.

- Kare masa, yeşil çuha. Dört sandalye kenarların ORTASINDA. Dört yanlık KÖŞELERDE, üst yüzeyleri masa
  hizasında, her birinde çay. Tepeden bakışta: Serkan altta, Cengiz sağda, Nihat üstte, Volkan solda.
- Yanlıklar: Serkan'ın telefonu sol-alt köşede, cüzdan sağ-alt köşede, tespih sağ-üst köşede.
- Fikret alçak taburede, Volkan ile Nihat arasında (sol-üst köşenin arkası); oradan Nihat'a sokulur.
- Oda: alt duvar petrol yeşili, üst duvar krem; solda döküm soba ve çaydanlık; arkada büyük pencere
  (sarı-mor İETT otobüsü, minare, sonbahar ağaçları, kırmızı tenteli büfe); sağda kırmızı tenteli çay ocağı
  ve semaver. Işık sıcak, akşamüstü.

## Okey devamlılığı (kaynak: pagat.com/rummy/okey.html)

- 106 taş. El başında: dağıtan 15, diğerleri 14 taş (57) + ortada 48 kapalı + 1 gösterge.
- Pilot eli: gösterge kırmızı 6, OKEY = kırmızı 7. Ortada bir 3'lü ve dokuz 5'li istif; kırmızı 6 son beşlinin
  üstünde açık. Oyun saat yönünün tersine: Serkan → Cengiz → Nihat → Volkan. Herkes SAĞINA atar.
- Serkan kırmızı 7'yi atınca 14; Cengiz alınca 15, atınca 14. Ortadan biri çekerse kapalı sayısı 1 azalır.
  Aynı anın açıları arasında taş ekleme/çıkarma yok.
- Gerçek okeyde ıstakadaki taşların yüzü oyuncuya dönüktür; kamera bir oyuncunun arkasında değilse yüzleri
  gösterme. Yüzü okunan her taşta tek, net bir sayı (1-13; kırmızı, siyah, mavi, sarı) olmalı. Yapay zekâ
  çoğu zaman bozuk rakam çizer: yakın planda okunması gereken taşı üretimden sonra kontrol et, bozuksa
  yeniden üret ya da Remotion'da çiz.

## Kamera ve kurgu kuralları

- Kamera sahne içinde yer değiştirir. Masanın karşı tarafına geçilecekse hareketi görüntüde tamamla ya da
  önce tepeden planla izleyiciye yön ver (180 derece kuralı).
- Her telefon konuşması: ekran yatay çizgiyle ikiye bölünür, üstte masadaki kişi, altta arayan; ortada küçük
  bordo "VS" rozeti. Konuşan yarı hafifçe nefes alır, dinleyen yarı %20 kararır. Telefonun öbür ucundaki
  ses bant filtresinden geçer:
  `ffmpeg -i X.mp3 -af "highpass=f=320,lowpass=f=3400,acompressor=threshold=-20dB:ratio=3,volume=1.4" X-tel.mp3`
- Telefon konuşması anlaşılır olmalı: en az 5-6 karşılıklı replik, bir bilgi (saat, iş, istek) ve bir kapanış.
  Kapanış sahnesi zorunlu: kapatan tarafın yarısı griye döner ve kararır, "Arama sonlandı" yazar, meşgul tonu
  çalar, öbür taraf telefonu indirir. Her replikte konuşanın yarısı yeni bir kadraja kesilir (orta, yakın, daha yakın).
- Telefon kapanınca VS ile ayırıcı AYNI ANDA kaybolur ve kahvehanenin geniş açısına dönülür.
- Telefon hep aynı yanlığa geri konur. Masadaki kişinin arka planı kahvehanenin kendi penceresidir
  (otobüs, minare); Galata, deniz ya da başka bir mekân değil.
- Kadraj dışından gelen replik altyazıda "(kadraj dışı)" etiketi ve italikle yazılır.
- Altyazı: konuşanın adı renkli bir hap içinde (Serkan sarı, Derya pembe, Fikret yeşil; yeni karakterlere
  yeni renk), altında kelime kelime vurgulanan metin; y 1440 civarı (Shorts arayüzünün üstünde).
  Telefon bölmesinde altyazı konuşanın yarısında durur.
- Her bölüm bir karakterin kameraya dönüp seyirciye soru sormasıyla biter (yorum/etiket getirsin diye),
  ör. "Sizin masanızda da bir Fikret var mı? Yorumlara yazın." Ekranda kısa bir soru yazısı ve 👇.
- Hareket hissi için her plan 2-3 poz görseliyle anlatılır (her 1-2 sn'de yeni duruş), aralarında kısa
  çapraz geçiş ya da kesme ve kamera kayması. Bir bölüm ~20 poz görseli ister.
- İlk 3 sn'de dizi başlığı ("SON BİR EL" / "Şenler Kıraathanesi") görünür, sonra kaybolur.

## Yapım akışı (bir bölüm)

1. **Senaryo ve plan listesi**: her plan için süre, kamera, kim ne diyor, taş durumu. Taş sayılarını
   yukarıdaki kurala göre yaz.
2. **Görseller**: her plan için istem yaz (`istemler/<no>-<ad>.txt`, başına `ortak-stil.txt`), sonra:
   ```bash
   python3 scripts/gorsel.py -o seriler/son-bir-el/uretim/<no>.png --oran 9:16 \
     -r "<tepeden plan>" -r "<karakter Ön ve yan>" ... --prompt-dosya seriler/son-bir-el/istemler/<no>.txt
   ```
   - Referanslar istemde sırayla adlandırılır ("image 1 is ..."). Masa sahnelerinde 1. referans tepeden
     plan, ardından seçilmiş geniş plan (`uretim/01-genis-secilen.png`) olsun; ışık ve masa ona uysun.
   - İstemde "HEADCOUNT CHECK" ile kadrajdaki kişileri tek tek say; model bazen bir oyuncuyu siler.
   - Aynı plandan iki varyantı paralel üret (`&` ... `wait`), iyisini seç. Kontrol et: herkes var mı,
     kıyafetler çizimdeki gibi mi, telefon/cüzdan/tespih doğru yanlıkta mı, taş rakamları okunuyor mu,
     tarz fotogerçekçiye kaymış mı (pilotta bir Cengiz yakın planı bu yüzden atıldı).
   - Telefon bölmesi için 1:1 üret (`--oran 1:1`).
   - Seçilenleri JPG'ye çevir: dikey 1440 genişlik, kare 1200, kalite 88 → `public/son-bir-el/<bölüm>/`.
3. **Sesler**: satırları `seriler/son-bir-el/<bölüm>-satirlar.json`'a yaz, sonra
   `python3 scripts/tts.py seriler/son-bir-el/<bölüm>-satirlar.json son-bir-el-<bölüm>`.
   Kelime zamanları `zamanlama.json`'da; altyazıya kopyala.
4. **Ses efektleri**: kahvehane HİÇBİR ZAMAN sessiz olmaz (kullanıcı sessiz ortamı beğenmedi).
   `public/sfx/kahvehane-canli.wav` tam ses çalar, biri konuşurken %62'ye iner. Yeni bölüm için yenisini kur:
   `python3 scripts/kahvehane_ambiyans.py public/sfx/kahvehane-<bölüm>.wav --sure <sn> --tohum <n>`
   (Türkçe arka plan konuşmaları + taş şakırtısı, kaşık, çay bardağı, gülüşme). Diğerleri: `okey-tas.wav`,
   `telefon-titresim.wav`, `telefon-kapandi.wav` (meşgul tonu), `soft-whoosh.wav`, `pop.mp3`.
5. **Kurgu**: `src/sonbirel/` altında yeni bileşen; `Root.tsx`'te `SonBirEl` klasörüne ekle.
   Kamera her planda `Plan` bileşeniyle: (fx, fy) noktası ekran ortasına, s ölçeğinde; ilerleyişi
   `anahtar()` ile ver. Yapay zekâ çıktısı soğuk kalırsa `ISIT` filtresiyle ısıt.
6. **Kontrol ve çıktı**: `npx eslint src/sonbirel && npx tsc --noEmit`; birkaç kareyi
   `npx remotion still ... --browser-executable=/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome`
   ile dene (bulut oturumunda Remotion kendi tarayıcısını indiremez); sonra
   `npx remotion render <Id> out/<ad>-ham.mp4 ...` ve `scripts/master_audio.sh out/<ad>-ham.mp4 out/<ad>.mp4`.
   Sonra `kanal-kalite-kontrol` ajanına ver.

## Karakterleri hareketlendirme (görselden video)

Kullanıcı film gibi hareket eden karakterler istiyor. Bu ortamda video modeli yok: Gemini'de Veo yok,
ayrıca 01.12.2026'da Gemini kredisi bitti (402). Ortamın ağına fal.ai eklendi (`queue.fal.run`,
`fal.run`, `fal.media`); fal anahtarı girilirse Kling / Seedance (video) ve Seedream (görsel) API ile
kullanılabilir. Kullanıcı şu an ücretli hesap açamıyor. Ücretsiz yol: her planın istemleri
`seriler/son-bir-el/video-istemleri.md` içinde; kullanıcı ücretsiz kredili bir araçta (Kling web vb.)
klipleri üretip sohbete yükler, klipler `public/son-bir-el/pilot/klipler/` içine konur ve `Plan` yerine
`<OffthreadVideo>` ile kurguya girer.

## Görselleri kullanıcı üretirse (ChatGPT, Seedream/Dreamina, Kling)

Görsel üretim kredisi yokken kullanıcı pozları kendi ücretsiz hesabında üretir: bölüm dosyasındaki
(ör. `bolum-01-gozcu-fikret.md`) poz istemlerini yapıştırır, referans olarak karakter çizimlerini ve
`uretim/01-genis-secilen.png`'yi yükler, çıkan görselleri `b1-01.png` gibi adlarla sohbete yükler.
Gelen her görseli kontrol et (karakter, kıyafet, masa düzeni, taş rakamları), sonra `public/son-bir-el/<bölüm>/`.

## Seslendirme: Gemini-TTS

Chirp 3 HD tek tek replikte yapay duyuluyor (kullanıcı beğenmedi). Tercih: Cloud Text-to-Speech üzerinden
Gemini-TTS (`modelName: gemini-2.5-pro-tts`), bütün sahne tek istekte `multiSpeakerMarkup` ile ve Türkçe
üslup tarifiyle (`input.prompt`). Google Cloud projesinde Vertex AI API açık olmalı; kapalıyken
`aiplatform.endpoints.predict denied` (403) döner.

## Denenip beğenilmeyenler

- **Three.js 3D set** (`src/sonbirel/set3d/Kiraathane3D.tsx`, 02.12.2026): gerçek sanal kamera ve okunaklı
  taşlar verdi ama kullanıcı "yeterli değil" dedi; oyun sahnesi gibi duruyor. Bu yolu tekrar önerme.
- **Hareketsiz görsel + kamera kaydırma** (pilot): kullanıcı film gibi hareket eden karakter istiyor.
- **Chirp 3 HD tek tek replik seslendirme**: yapay duyuldu.

## Pilotta bilinen eksikler

- Görseller hareketsiz; kamera hareketi, replik başına kadraj kesmesi ve ufak "konuşma nefesi" ile
  canlandırıldı, ağız hareketi yok. Klipler gelince değiştirilecek (yukarıdaki bölüm).
- 04 görselinde masadaki yüz Cengiz'e benzemiyor; plan yalnızca elleri ve taşları gösterecek kadar sıkı
  kadrajlandı. Yeni görsel üretilince düzelt.
- Openverse'in anonim günlük limiti (1000 istek) dolabiliyor; gerçek kayıt aramak gerekirse ertesi gün dene.

## Üretim paneli (Kısacası Stüdyo)

https://claude.ai/artifact/3o4XEXw4iUSJRi6K34Lvwx (kaynak: `panel/index.html`). Kullanıcı referans videoları
buraya yükler; Claude ilerlemeyi buraya yazar.
- `referanslar` koleksiyonu: `{assetId, ad, boyut, not, durum: "yeni"|"izlendi", eklendi, analiz?}`. Videoyu
  Artifact `read` + `path: <assetId>` ile indir, ffmpeg ile kareler çıkarıp izle, sonra `durum: "izlendi"` ve
  kısa `analiz` yaz.
- `isler` koleksiyonu (yalnızca editörler yazar): `{baslik, aciklama, asama: inceleme|senaryo|gorsel|ses|kurgu|render|hazir,
  ilerleme 0-100, durum: calisiyor|bekliyor|hazir|hata, bekleyen?, notlar: [{t, metin}] (son 5 görünür),
  cikti?: {assetId, dosyaAdi, sureSn, boyut, not}, olusturuldu, guncellendi}`. Her aşama değişiminde `update`
  ile `asama`, `ilerleme`, `guncellendi` ve bir not yaz (if_version ile).
- Biten video: 15 MB altına sıkıştır (`-b:v 1700k`), Artifact `asset: true` ile yükle, `cikti.assetId`'ye yaz.
- Yüklemede sınır 20 MB ve yalnızca MP4/WebM (MOV kabul edilmez).
