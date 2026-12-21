# Yeni sohbet için devir notu: Uzun video (yemek tarihi, global)

Hazırlanma: 20.12.2026. Bu dosyayı yeni sohbetin başında Claude'a okut.

## 0. Yeni sohbete ilk mesaj (kopyala-yapıştır)

> `strategy/uzun-video/YENI-SOHBET-DEVIR.md` dosyasını ve aynı klasördeki `RAKIP-ANALIZI-2026-12-20.md` raporunu oku. Uzun video projesine buradan devam ediyoruz. Önce açık kararları (bölüm 4) benimle netleştir, sonra pilot senaryoya geç.

**Önemli:** Bu dosyalar `yaziyor-sablon` dalında. Yeni sohbet depoyu varsayılan daldan açarsa önce şu komutla bu dala geçmeli: `git fetch origin yaziyor-sablon && git checkout yaziyor-sablon`.

## 1. Hedef

- Kanal sahibinin hedefi: insanların **yemek yerken sıkılmadan izleyeceği**, **bilgi veren** (komedi değil) **uzun videolar**.
- **Global** izleyici: tek başına Türkiye değil.
- Videolar **kodla** üretilecek: Remotion ile grafik, harita, zaman çizelgesi, ızgara. 3D yok, görsel üretim API'si yok.
- Seçilen niş: **yiyeceklerin hikâyesi / yemek tarihi**, harita üzerinde anlatım.

## 2. Bu noktaya nasıl gelindi

1. İlk öneri (komedi ağırlıklı uzun sohbet videoları) reddedildi: "içerik güldürmesi için değil bilgi vermeye dayalı olması lazım".
2. Bilgi nişleri önerildi; sahibi hedefi "yemek yerken izlenecek içerik" olarak netleştirdi.
3. "Sofranın Hikâyesi" fikri global hâle getirildi: İngilizce ana anlatım + aynı videoya başka dillerde ses.
4. Sahibi kapsamlı rakip analizi istedi. Analiz yapıldı: `RAKIP-ANALIZI-2026-12-20.md`, ham veri `rakip-verisi-2026-12-20.csv`.

## 3. Rakip analizinin özü (ayrıntı raporda)

- Tepe sunuculu kanallarda (Tasting History 4,55 milyon, Townsends 3 milyon, Food Theorists 5,5 milyon): onlarla aynı oyuna girilmeyecek.
- Yüzü olmayan küçük kanallar doğru başlıkla patlıyor: Fork Lore (4,5 bin abone) "The ENTIRE History of Korean Food in 24 Minutes" 136 bin; FooDiscover "Every Apple Explained" 953 bin.
- Seri üretim çalışmıyor: History of Food 806 video, son 30 videonun medyanı 329 izlenme.
- Animasyonlu haritayla yemek hikâyesi anlatan rakip yok; talep var (Atlas Pro "The Geography of Spices and Herbs" 3,15 milyon).
- İspanyolca ve Portekizce'de hikâye anlatan rakip çok az.
- "Videos to watch while eating" aramasını MrBeast ve dizi klipleri dolduruyor: "yemek yerken" vaadi başlıkta değil, tarzda (sakin, uzun, bölümlü, kulakla takip edilebilir) olmalı.

**Önerilen konumlandırma:** "Yiyeceklerin bütün hikâyesi, harita üzerinde."
- Ana format: "The Entire History of ___" (20–30 dk).
- Yan format: "Every ___ Explained" (12–15 dk), çeşitler ızgarada ve haritada.

**Yapılması gerekenler:** her video bir harita yolculuğu; kanıtlanmış başlık kalıpları; haftada en fazla 1–2 video; kaynaklar açıklamada ve ekranda; ilk günden çok dilli (önce İspanyolca ve Portekizce); 20–30 dk, bölüm başlıklı, ekranda az yazı; sabit yükleme günü.

**Girilmeyecek alanlar:** tarif ve pişirme, fast food marka haberleri, uyku videoları.

## 4. Açık kararlar (yeni sohbette ilk iş)

> **20.12.2026 güncellemesi:** Kararlar verildi, bkz. `KARARLAR-2026-12-20.md` (Kısacası, İngilizce + ek sesler, Turkish Food pilotu, haftada 1). Açık kalan: kural kitabı maddesinin onayı ve yükleme günü/saati.

1. **Kanal:** Ayrı kanal mı, Kısacası mı? Öneri: ayrı kanal. Kısacası'nın kural kitabı (`strategy/yaziyor/KURAL-KITABI.md`) yalnızca sohbet videolarına ve Kısacası Sahne'ye izin veriyor; Kısacası'nda yayınlanacaksa kural kitabına yeni madde eklenmesi ve sahibin onayı gerekir.
2. **Ana dil:** İngilizce mi? Öneri: İngilizce ana ses; ek sesler İspanyolca, Portekizce, sonra Arapça ve Türkçe.
3. **Pilot konu:** Öneri: **"The Entire History of Turkish Food in 25 Minutes"** (Fork Lore'un aynı kalıptaki Kore, Çin, Japon videoları kanalının en iyileri; bu taramada Türk mutfağı versiyonu görünmedi). Diğer adaylar raporun 9. bölümünde.
4. **Yükleme düzeni:** Hangi gün ve saat? Kaç haftada bir?

## 5. Pilot onaylanınca iş sırası

1. **Araştırma:** Konunun zaman çizelgesi ve her iddia için güvenilir kaynak (akademik kaynak, müze, ansiklopedi). Efsaneler ayrıca işaretlenir.
2. **Onay paketi:** İngilizce senaryo + Türkçe çevirisi + kaynak listesi + bölüm başlıkları + başlık seçenekleri. **Sahip onaylamadan üretime geçilmez.**
3. **Ses testi:** Gemini TTS ile 1 dakikalık İngilizce örnek (2–3 ses seçeneği). Sahip sesi seçer. Uzun anlatımda doğallık bu aşamada test edilir.
4. **Görsel altyapı:** Remotion'da 16:9 (1920x1080) yeni kompozisyon: animasyonlu harita (projede `remotion-maps` becerisi kurulu; açık lisanslı harita verisi, ör. Natural Earth), zaman çizelgesi, bölüm kartları.
5. **Üretim:** Seslendirme, render, kalite kontrolü (süre, senkron, yazım).
6. **Kapak:** Claude kapak için Gemini uygulamasına prompt yazar; görseli sahip üretir ve gönderir.
7. **Yayın:** Başlık, açıklama (kaynaklarla), bölüm zaman damgaları, etiketler, yapay zekâ etiketi. Yeni kanal açılacaksa Metricool'a bağlanması sahibin işi.

## 6. Kesin kurallar (bu projede de geçerli)

- **Görsel üretme yok.** Claude hiçbir görsel API'si çağırmaz; kapak ve görseller için sadece yazılı prompt verir, sahip Gemini uygulamasında üretir.
- **Gemini API yalnızca seslendirme (TTS) için.**
- **Ajan ekibi ya da zamanlanmış görev başlatılmaz** (kredi tasarrufu).
- **Sahip onaylamadan senaryo üretime girmez.**
- **Her bilgi kaynakla doğrulanır.** Yanlış bilgi bu nişte kanalı bitirir.
- **Seri üretim yok:** her video özgün araştırma ve özgün görselle. YouTube seri üretilen, birbirine benzeyen içeriği para kazanmaya kapatabiliyor.
- **Telif:** haritalar açık lisanslı veriden, müzik lisanslı, tarihî görseller kamu malı.
- **Git:** dal `yaziyor-sablon`; push'tan önce her zaman fetch + merge (başka bir oturum da bu dala push ediyor); `scripts/__pycache__` asla commit edilmez.
- **Metricool:** Kısacası için yalnızca "Kısacası Tv" markası (blogId 8483139); cmcreklam'a asla dokunulmaz. Yeni kanal için ayrı marka gerekir.
- **Sahibin e-postası özeldir;** dış servislere yazılmaz.
- Sahip Türkçe yazar; cevaplar Türkçe.

## 7. Teknik notlar (veri toplama)

- `yt-dlp` kurulu ve YouTube aramaları çalışıyor: `yt-dlp --flat-playlist -J "ytsearch40:<sorgu>"`, kanal listesi: `.../channel/<id>/videos`.
- Tekil video sayfaları bot kontrolüne takılıyor (yükleme tarihi ve abone gelmiyor).
- Abone sayısı: kanal sayfası `curl` ile alınıp `accessibilityLabel":"... subscribers, N videos` metni okunuyor.
- Yükleme tarihleri: `https://www.youtube.com/feeds/videos.xml?channel_id=<id>` (en fazla son 15 video, Shorts dahil).

## 8. Kısacası kanalının durumu (bu projeden ayrı, bilgi için)

- Kısacası Sahne (Ozan stand-up) videoları Metricool ile her gün 12:30'a planlanıyor; son planlanan: 21.12.2026 Baba Çocuk. Sonrası boş.
- Ayrıntı: `strategy/yaziyor/PLATFORM-PLANI-2026-12-08.md`.
