# Kısacası – Hikâye Modu ("Sen karar ver") Kural Kitabı

> ONAYLANDI (08.12.2026, kanal sahibi: "hepsi uygundur"). Bu formattaki her bölüm bu kurallara göre yazılır ve
> üretilir.
> Bu belge yalnızca hikâye modu içindir. Sohbet ve sesli mesaj videolarının kuralları
> `strategy/yaziyor/KURAL-KITABI.md` dosyasındadır ve bu formata uygulanmaz; ikisi birbirine karıştırılmaz.
> Kanal sahibinin o günkü isteği bir kuralla çelişirse çelişkiyi belirt ve kanal sahibine sor.

## 1. Amaç

Kanalın 41 videosunda yaklaşık 12 yorum var ve geri dönen izleyici %0. Bu formatın tek görevi izleyiciye iki sebep
vermek: **yorum yazmak** (hikâyenin yönünü o seçer) ve **geri gelmek** (seçiminin sonucunu görmek).

Hedefler (ilk 6 bölüm için):
- Bölüm başına en az 20 geçerli oy.
- Bölüm 2'den itibaren izleyicilerin en az %5'i geri dönen izleyici olsun.
- İzlemeye devam eden oranı en az %65.
- Ortalama izlenme yüzdesi en az %75. Video daha uzun olduğu için sohbet formatındaki %90 hedefi burada geçerli değil.

## 2. Format

1. Süre 50–65 saniye; en fazla 75 saniye. Sohbet videolarında 40 saniyeyi geçenler zayıf kaldı, ama bir hikâyenin
   bir ikilemi kurabilmesi için bu kadar süre gerekiyor. İlk 3 bölümün verisine göre süre yeniden ayarlanır.
2. Her bölüm tek bir gece, tek bir olay anlatır ve **tek bir ikilemle** biter.
3. Anlatım ana karakterin birinci tekil şahıstaki dış sesiyle, net ve normal ses yüksekliğinde (fısıltı ya da
   kısık ses değil) yapılır ("O gece son yolcuyu indirdim…"). Kısa
   diyaloglar kendi sesleriyle araya girer. Bir bölümde en fazla 3 kişi konuşur.
4. Bölümler sohbet ekranı (SohbetSahnesi), sohbet karakterleri (Annem, Babam, Enişte, Kemal Bey, Aile Grubu) ya
   da sohbet formatının görsel dili kullanılmadan yapılır.
5. Hikâyeler her zaman günümüzde (bugünün Türkiye'sinde) geçer; mekân, araç, telefon, para ve kıyafet bugünün
   gerçeğine göre hayal edilir (kanal sahibinin kararı, 07.12.2026). Mekânlar ve kişiler kurgusaldır. Gerçek bir hat, firma, plaka ya da kişi adı kullanılmaz.
6. **Dünya gerçekçiliği** (kanal sahibinin uyarısı, 07.12.2026: eski para ile dokunmatik telefon bir arada, dolmuşta
   taksici telsizi). Hikâyenin geçtiği yıl serinin rehberinde yazılıdır; para, telefon, araç ve kıyafet o yıla
   uyar. Geçmişten kalan bir nesne yalnızca hikâyenin açıkça gösterdiği bir ipucuysa kullanılır. Karakterin mesleği
   gerçekte nasıl yapılıyorsa öyle gösterilir (ör. dolmuşçu telsiz kullanmaz, telefonla haberleşir; durağın başında
   kâhya olur). Her bölüm yazılırken "Türkiye'de bu iş gerçekten böyle mi yapılır, bu yılda bu nesne olur mu?" diye
   satır satır kontrol edilir; emin olunamayan ayrıntı kanal sahibine sorulur.
7. Her seri kendi `strategy/hikaye-modu/<seri>/` klasöründe tutulur: karakter ve mekân rehberi, bölüm planı ve oy
   kayıtları bu klasördedir.

## 3. Görsel dil

1. Her bölüm, çizgi roman tarzında 9:16 karelerden oluşur. Bölüm başına 14–20 kare çizilir; bir kare 2–5 saniye
   ekranda kalır. Kareler Remotion'da yavaş kaydırma ve yakınlaşma, panel geçişi ve kısa sarsıntılarla hareket eder.
2. Stil serinin referans sayfalarında sabittir: kalın siyah mürekkep kontur, düz renk ve yumuşak gölge, gölgelerde
   yarım ton nokta dokusu, sınırlı bir palet. Her karenin promptu serinin stil cümlesini aynen içerir.
3. Her kare çizilirken o karedeki karakterlerin ve mekânın referans sayfaları eklenir. Referans eklenmemiş kare
   kullanılmaz.
   **Görselleri kanal sahibi üretir** (kararı, 07.12.2026): referans sayfalarını ve kareleri kanal sahibi Gemini
   uygulamasında (Nano Banana) kendisi çizer ve kontrol eder. Claude görsel üretmez; her bölüm için
   `strategy/hikaye-modu/<seri>/bNN-gemini.txt` dosyasını yazar: her görselin eklenecek referansları, İngilizce
   promptu ve kanal sahibinin bakacağı Türkçe "Kontrol" satırı. Promptlarda mantık hatası olmaz (kural 3.8, 2.6).
4. Karakterin görünüşü bölümden bölüme değişmez: yüz, kıyafet ve imza eşyası aynı kalır. Kıyafet ancak hikâye
   gerektirirse ve rehbere yazılarak değişir.
5. Karelerde yazı, harf, logo ya da konuşma balonu olmaz. Ekrandaki tüm yazılar Remotion'da eklenir; Gemini Türkçe
   harfleri bozar.
6. Serinin bir imza karesi olur ve her bölümde en az bir kez görünür (Son Sefer'de dikiz aynasındaki gözler).
7. Kırmızı renk yalnızca hikâyenin ipuçları için kullanılır. İzleyici zamanla kırmızıya bakmayı öğrenir.
8. **Kare mantık kontrolü** (kanal sahibinin uyarısı, 07.12.2026: "şoför arkasına dönmüş ama dikiz aynasında
   gözleri ile bakıyor"). Her kare promptu kameranın nerede durduğunu, her karakterin nereye baktığını ve elinde ne
   tuttuğunu açıkça yazar. Çizilen her kare yayından önce şu sorularla tek tek incelenir; bir hata varsa kare
   yeniden çizilir:
   - Kamera nerede? Bu açıdan görünen her şey fiziksel olarak orada görünebilir mi?
   - Aynalı karelerde sürücü öne bakıyor mu? Kamera arka koltukta mı? Dikiz aynasında şoförün gözlerini yalnızca
     arkada oturan biri görür; bu açıda aynada yalnızca gözler vardır, arka koltuktaki kişi ya da eşya aynada değil
     kameranın yanında, ön planda görünür.
   - Karakter bir önceki karede nerede duruyordu, ne tutuyordu? Eşyalar (çanta, telefon, şemsiye, para) bir
     önceki ve bir sonraki kareyle aynı yerde ve aynı durumda mı? Kapalı çantanın içindeki bir şey dışarıda
     görünüyor mu?
   - Karede hikâyede olmayan ve izleyiciyi yanıltacak bir nesne (yerde paket, fazladan yolcu) var mı?
   - Karakterin yüzü, kıyafeti ve imza işaretleri (Nevzat'ın kaş yarası, bordo yelek) referansla aynı mı?

## 4. Altyazı ve ekran yazısı

1. Dış ses ve diyalog tek kelimelik altyazıyla verilir: ekranın ortasının biraz altında, her an tek kelime görünür.
2. Altyazı beyaz, kalın ve siyah konturludur. Cümlenin anahtar kelimesi (nesne, sayı, isim) sarı renkte ve bir
   kademe büyük çıkar.
3. Altyazı, Shorts düğmelerinin kapladığı alt %20'ye ve sağ kenardaki %15'lik şeride girmez.

## 5. Açılış

1. İlk kare bölümün en güçlü görüntüsüdür ve üstünde en fazla 6 kelimelik bir yazı durur
   (ör. "Son yolcu indi. Çantası inmedi.").
2. İlk ses 0,5 saniye içinde başlar: yağmur ya da motor sesiyle birlikte dış sesin ilk kelimesi.
3. **Bölüm 2 ve sonrası:** ilk kare izleyicinin seçimini gösterir: "SİZ SEÇTİNİZ: AÇ" (oy yüzdesiyle birlikte),
   altında seçimin hemen sonucu görünür. Böylece oy veren izleyici sözünün tutulduğunu ilk saniyede görür. "Önceki
   bölümde" özeti en fazla 4 saniye sürer ve ilk karenin içindedir; ayrı bir giriş olarak eklenmez.
4. İlk 2 saniyede logo, kanal adı ya da selam olmaz.

## 6. Akış

| Saniye | Ne olur |
|---|---|
| 0 – 3 | İlk kare: olay ya da seçimin sonucu |
| 3 – 15 | Durum kurulur; ilk ipucu gelir |
| 15 – 45 | Gerilim her 5–7 saniyede bir adım büyür; en az bir ters köşe |
| 45 – 58 | İkilemi doğuran an: iki yol da makul ve ikisinin de bir bedeli var |
| son 4–5 sn | Seçim kartı |

1. İki seçenek de hikâyeyi ilerletir. "Doğru cevabı" belli olan ikilem yazılmaz; izleyici kendi seçimini savunacak
   bir sebep bulmalıdır.
2. Seçenekler tek kelimedir, büyük harfle yazılır ve birbirine benzemez (AÇ / KARAKOL). Yorumda yazım hatasıyla
   karışmamaları gerekir.
3. Her iki dal önceden yazılır (bkz. bölüm 9). Dallar en geç 2 bölüm sonra aynı ana hikâyede birleşir; hikâye
   sonsuz ağaca dönüşmez.

## 7. Seçim kartı

Bu formatta videonun sonuna ekranda soru konur. Sohbet kural kitabındaki 6.1 ve 6.5 kuralları burada geçerli değil;
ikilem kartı formatın kendisidir.

1. Kart son 4–5 saniyededir; video kartla biter, sonrasında hiçbir şey olmaz.
2. Kart bir çizgi roman sayfasıdır (kanal sahibi onayı 08.12.2026; `src/hikaye/SonSeferFinal.tsx`): kâğıt zemin, üstte
   daktilo yazılı sarı anlatım kutusunda soru ("O gece Nevzat ne yapmalı?"), çapraz kesilmiş iki panel sayfa gibi
   dönerek üst üste gelir: üstte A seçeneğinin karesi ve sarı yazı ("AÇ MI?"), altta B seçeneğinin karesi kırmızıya
   boyanmış, beyaz yazı ("KARAKOL MU?"). Ortada sarı patlama balonu "SEN KARAR VER!", altta ikinci kutu "Yorumlara
   yaz. Çok yazılan olur." Fontlar: Bebas Neue (seçenekler), Special Elite (kutular), Bangers (balon).
   Kart yalnızca soru sahnesidir; hikâyenin karelerini özetleyen bir giriş eklenmez.
3. Dış ses soruyu bir kez söyler ("Açayım mı, karakola mı götüreyim? Siz söyleyin.").
4. Kartta "beğen", "abone ol" ya da "devamı yarın" yazmaz. Bölüm numarası ve seri adı sol üstte küçük durur.

## 8. Oy sayımı

1. Yalnızca videonun altındaki **ana yorumlar** sayılır; yanıtlar sayılmaz.
2. Her kişinin tek oyu sayılır: bir kişinin seçeneklerden birini içeren **ilk** yorumu geçerlidir, sonraki
   yorumları ve düzenlemeleri sayılmaz.
3. Seçeneğin kendisi ya da açık bir çekimi geçerlidir ("aç", "AÇ!!", "açsın", "karakola"). İki seçeneği birden
   içeren ya da şakayla belirsiz kalan yorum sayılmaz.
4. Sayım, sonraki bölümün yayın günü saat 16:00'da (Türkiye saati) kapanır. Sonra gelen oylar sayılmaz.
5. **Kararsızlık kuralı:** geçerli oy 10'dan azsa ya da fark 2 oydan azsa sonraki bölüm "Kararsız kaldınız, bu sefer
   biz seçtik" ile açılır. Seçilen dal, bölüm planında önceden "yedek" olarak işaretlenen daldır.
6. Sayımı kanal sahibinin gönderdiği yorum ekran görüntüleriyle ya da bağlanırsa YouTube Data API anahtarıyla
   yapılır. Sonuç `strategy/hikaye-modu/<seri>/oylar.md` dosyasına yazılır: tarih, iki seçeneğin oy sayısı, geçersiz
   sayılan yorum sayısı ve kazanan dal.
7. Oy sayıları ilk karede dürüstçe verilir. Sayı uydurulmaz ve yuvarlanarak büyütülmez.

## 9. Bölüm planı ve dallar

1. Her bölüm, iki dalı birlikte planlanarak yazılır: ortak gövde, A dalı devamı ve B dalı devamı.
2. Ortak kareler (mekânlar, imza karesi, kart arka planı) oylama sürerken çizilir. Dala özel kareler sayım
   kapandıktan sonra çizilir; böylece bölüm yayına yetişir.
3. Serinin gizli ana hikâyesi (izleyiciye zamanla açılan sır) serinin rehberinde yazılıdır ve dallar onunla çelişmez.

## 10. Yayın takvimi

1. Hikâye modu, kanalın günde 2 videoluk sınırının içindedir: o gün 20:30'daki video hikâye bölümüdür, 12:30'daki
   sohbet videosu olur. Aynı gün iki hikâye bölümü yayınlanmaz.
2. Bölümler 2 günde bir yayınlanır (ör. Salı, Perşembe, Cumartesi 20:30). Oylama yaklaşık 44 saat açık kalır.
3. Başlıkta seri adı ve bölüm numarası olur: "Son Sefer 2: …". Başlık en fazla 60 karakterdir ve ikilemin cevabını
   vermez.
4. Açıklamanın ilk satırı ikilemi tekrar sorar; ikinci satır oy kuralını yazar ("İlk yorumunuz sayılır, oylama
   Perşembe 16:00'da kapanır."); üçüncü satır "Karakterler ve olaylar kurgusaldır." der. Sabit yorum da aynı
   soruyu tek cümleyle sorar.
5. Bölümler YouTube'da serinin oynatma listesine eklenir.

## 11. Ses

Kanal sahibinin ses kuralları burada da geçerlidir:
1. Bir sahnenin dış sesi ve diyalogları tek seferde seslendirilir, sonra satırlara bölünür; satır satır seslendirme
   yapılmaz. Anlatıcı Google Cloud TTS Chirp 3 HD "Charon" (kanal sahibi onayı 08.12.2026); tüm anlatım tek
   istekte, satırlar arasında `[pause long]` ile seslendirilir (`scripts/hikaye_ses.py`).
2. Her sahnede ortam sesi vardır (yağmur, silecek, rölantideki motor, durak lambası vızıltısı), ama konuşmayı asla
   bastırmaz.
3. Her küçük hareketin sesi olur (kapı, bozuk para, çanta kilidi), ve hiçbir ses bitmeden sahneden çıkılmaz.
4. Her karakterin sesi `voice/sesler.json` dosyasında sabittir ve bölümden bölüme değişmez.

## 12. Yasaklar

| Yapma | Neden |
|---|---|
| Sohbet ekranını ya da sohbet karakterlerini kullanmak | Kanal sahibinin kesin isteği: ayrı bir dünya |
| Cevabı belli ikilem | Kimse yorum yazmaz; yazan da tartışmaz |
| İzleyicinin seçimini sessizce yok saymak | Format güvenini kaybeder; seçilen dal mutlaka gerçekleşir |
| Oy sayısı uydurmak | Bölüm 8.7 |
| Referans eklemeden kare çizdirmek | Karakter bölümden bölüme değişir, seri tanınmaz |
| Karelerin içinde yazı | Gemini Türkçe harfleri bozar |
| Kan, silah ya da şiddeti yakından göstermek | Gerilim iması yeterli; para kazanma ve yaş sınırı riski |
| Gerçek hat, firma, plaka, kişi adı | Hukuki risk |
| Aynı gün iki hikâye bölümü | Günde 2 video sınırı; seçim beklentisi bozulur |

## 13. Teslim şablonu

1. Seri, bölüm numarası, hangi dal (A, B ya da ortak) ve oy sonucu.
2. Tek cümlelik özet ve ikilem (iki tek kelimelik seçenekle).
3. İlk kare: görüntü ve yazı.
4. Kare listesi: her kare için saniye aralığı, görüntü, dış ses ya da diyalog metni, ses efektleri ve kullanılan
   referans sayfaları.
5. Her karenin Gemini promptu (bölümün `bNN-gemini.txt` dosyası).
6. Seçim kartı metni ve yedek dal.
7. Başlık (3 seçenek), açıklama, sabit yorum, YouTube etiketleri (15–20 tane, 500 karakterin altında).
8. Kapak promptu: ilk karenin görüntüsü, kapakta en fazla 5 kelime.
9. Toplam süre.

Teslim, Google Drive'a serinin klasörüne yüklenir: video, teslim belgesi ve kareler.

Kontrol listesi:
- [ ] Süre 50–65 saniye (en fazla 75).
- [ ] İlk kare en fazla 6 kelime; bölüm 2'den itibaren seçimin sonucunu gösteriyor.
- [ ] Her kare serinin referanslarıyla çizildi; karelerde yazı yok.
- [ ] Her kare mantık kontrolünden geçti (kural 3.8).
- [ ] Dönem ve meslek gerçekliği kontrol edildi (kural 2.6).
- [ ] İmza karesi bölümde var.
- [ ] İkilemin iki seçeneği de makul, tek kelimelik ve birbirine benzemiyor.
- [ ] İki dal ve yedek dal yazıldı.
- [ ] Video seçim kartında bitiyor.
- [ ] Sahneler tek seferde seslendirildi; ortam sesi konuşmayı bastırmıyor.
- [ ] Yayın saati 20:30; o gün başka hikâye bölümü yok.
- [ ] Oy sonucu `oylar.md` dosyasına yazıldı.
