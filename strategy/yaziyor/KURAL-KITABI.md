# Kısacası – Sohbet Ekranı Shorts Kural Kitabı (v2)

> KESİN KURAL. Bu belge, Kısacası kanalındaki sohbet ekranı / sesli mesaj formatındaki her yeni senaryo ve video
> için bağlayıcıdır. Bu kuralların dışında senaryo yazılmaz, video üretilmez.
> Bir kural ile kanal sahibinin o günkü isteği çelişirse çelişkiyi yaz ve kanal sahibine sor.
>
> Sürüm 2 – 12.12.2026. 05.12, 07.12 ve 12.12 tarihli eski kural kitabının yerini alır. Eski kitapta verinin
> desteklediği her şey korundu; verinin çürüttüğü yerler düzeltildi; rakip ve referans analizinden yeni kurallar
> eklendi. Eski ile yeni çelişirse yenisi geçerlidir.
>
> İşaretler: **[KORUNDU]** eski kural aynen duruyor. **[DEĞİŞTİ]** eski kural değişti, gerekçesi yanında.
> **[YENİ]** bu sürümde eklendi.
>
> Kanal sahibinin önceki kararları geçerliliğini korur: seslendirme her karakterin sabit sesiyle yapılır (kanal
> sahibinin kendi sesi kullanılmaz); videoda altta duran küçük hareketli beğen/yorum/abone butonları kalır;
> kapakları kanal sahibi Gemini ile çizer, ajan görsel üretmez; yükleme Metricool "Kısacası Tv" markası
> (blogId 8483139) üzerinden yapılır; cmcreklam markasına hiçbir zaman dokunulmaz.

---

## 0. Bu belge nasıl kullanılır (Codex / Claude Code için çalışma akışı) [YENİ]

Kanal sahibinin tek işi senaryoyu onaylamaktır. Onaydan önceki ve sonraki her adımı ajan yapar.

1. **Plana bak.** Metricool'da bugünün ve yarının gönderilerini listele (bölüm 13.1). Boş saat varsa üretim başlar.
2. **Konu bul.** Bölüm 4'teki konu havuzundan ve güncel takvimden (4.6) 5 aday çıkar. Her adayı konu puanıyla (4.3)
   puanla. 7'nin altındakiler elenir. `YAYINLANAN-HIKAYELER.md` ve kanalın güncel Shorts listesiyle tekrar kontrolü
   yapılır (4.4).
3. **Onay paketi hazırla.** En yüksek puanlı 3 konu için senaryo yaz (bölüm 5–9) ve kanal sahibine **onay paketi**
   olarak gönder (bölüm 11.1). Onay paketi tek ekranda okunur: çatışma, ilk kare, balonlar, son cümle, başlık.
4. **Onayı bekle.** Kanal sahibi "1", "2", "ikisi de" ya da düzeltme yazar. Onaysız senaryo üretilmez.
   Kanal sahibinin düzeltmesi aynı gün uygulanır ve yeniden onaya sunulmaz; yalnızca büyük değişiklikte (çatışma ya
   da son cümle değişirse) tekrar sorulur.
5. **Üret.** Seslendir, videoyu oluştur, süreyi script ile ölç. Kontrol listesinden (11.3) geç.
6. **Teslim et.** Video, teslim belgesi ve kapak referanslarını Drive'daki "Kural Kitabına Göre Videolar"
   klasörüne yükle.
7. **Kur ve doğrula.** YouTube, Instagram ve TikTok gönderilerini aynı saate kur (bölüm 13), hemen ardından
   `getScheduledPosts` ile doğrula.
8. **Ölç.** Yayından 6 saat ve 48 saat sonra kontrol et (bölüm 14). Sonucu haftalık rapora yaz.

Ajanın kendi başına yapmadığı tek şeyler: senaryo onayı, sabit yorumun sabitlenmesi (API yok; kanal sahibine
"şu yorumu sabitle" diye yazılır), kapak çizimi ve kanal sahibinin hesap ayarlarındaki değişiklikler.

---

## 1. Teşhis: kanal neden büyümüyor [YENİ]

Veri kaynakları: Metricool YouTube, Instagram ve TikTok analitiği (1 Kasım – 12 Aralık 2026), kanal sahibinin
Studio ekran görüntülerinden alınan sayılar (eski kitabın 1. bölümü), rakip kanalların herkese açık sayfaları
(12.12.2026) ve referans video ("Claude'la Açtığım Animasyon Hesabı Ayda 38.000 TL Getiriyor", Atakan Tech).

### 1.1 Rakamlarla kanal

| Platform | Video | Toplam izlenme | En iyi | Paylaşım | Not |
|---|---|---|---|---|---|
| YouTube | 44 | ~51.000 | 5.020 (Azaltarak, 2031) | 3 | 11 video 20'nin altında izlendi |
| Instagram | 24 Reels | ~41.000 | 4.270 (Babamın gölgesi kapıda) | 10 | izleyicinin %32–59'u ilk 3 saniyede geçiyor |
| TikTok | 40 | ~11.000 | 806 (kırık telefon, araba farı) | 0 | en zayıf platform |

Abone: ~35. 57.600 görüntülemeye 35 abone (%0,06). İzleyicilerin %87–97'si kanalı ilk kez görüyor.

### 1.2 Sorularına tek tek cevap

**Neden abone sayısı düşük?**
1. Kanalın bir kimliği yok. Aynı kanalda üç ayrı format var: komik mesajlaşma, duygusal "Gecikmiş Mektuplar" ve
   gerilim "Son Sefer". İzleyici bir videoyu beğenip kanala baktığında bir sonraki videonun ne olacağını bilemiyor.
   Kanal açıklaması da "güncel konuları kısaca" diyor; içerik bu değil.
2. Tanınan bir yüz ya da tekrar eden bir durum yok. Altı karakter eşit dağıtıldı, hiçbiri akılda kalmadı.
   Rakip Aile Komedisi'nde izleyici "veli grubu", "apartman grubu", "öğretmenler odası" durumunu tanıyıp geri
   geliyor (24,3 bin abone, 103 video).
3. Abone olmak için sebep verilmiyor. Abone, "bunun bir sonrakini de görmek istiyorum" hissinden gelir.
   Bunun yolu tekrar eden karakter ve tekrar eden durumdur, ekrandaki "abone ol" yazısı değildir.

**Neden beğeniler düşük?**
Beğeni oranı %0,7–1,7. Bu formatta beğeni zaten düşük: rakip Mesaj Kazası'nın 75 bin izlenen videosunda 143 beğeni
var (%0,19). Beğeni bu formatın büyüme kolu değil. Asıl kollar **yorum** ve **paylaşım**. Rakip Aile Komedisi'nin
2 milyon izlenen videosunda 178 yorum var, çünkü konu taraf tutturuyor ("öğretmene 500 TL bilezik fazla mı?").

**Neden videolar paylaşılmıyor?**
44 YouTube videosunda toplam 3 paylaşım, Instagram'da 10 (1.000 izlenmede ~0,1–0,25). Referans hesapta viral
videolar 1.000 izlenmede 17 ve üstü gönderim aldı. Sebepler:
1. Espriler gülümsetiyor ama "bu tam annem" dedirtmiyor. Paylaşım, izleyicinin videoda kendi evinden birini
   görmesiyle olur.
2. Konular genel. "Kime gönderirim?" sorusunun cevabı somut bir kişi değil.
3. Video tartışma açmıyor. İnsanlar haklı çıkmak ya da birini dürtmek için gönderir.

**Neden izlenmeler 1.000–3.000'de kalıyor?**
1. Shorts her yeni videoyu önce küçük bir kitleye (yaklaşık 1–3 bin kişi) gösterir. Video bu ilk turda güçlü sinyal
   vermezse orada durur. Kısacası'nda açılış iyi (%68–74 kaydırmadan izliyor), ama izlenen kısım %48–65'te kalıyor
   ve paylaşım ~0. İlk tur geçilemiyor.
2. **11 video hiç dağıtılmadı.** YouTube'da 20'nin altında kalan videoların çoğu Instagram'da 1.000–4.270 izlendi:
   "Babamın gölgesi kapıda" YouTube'da 20'nin altında, Instagram'da 4.270; "Kütüphanede maç" Instagram'da 3.605;
   "Kargo salladı" 1.849; "Babam banka şifresi" 1.020. Yani içerik kötü değildi; YouTube o videoları akışa almadı.
   Bunlar 2–5 Aralık'ta günde 4–6 video yüklenen, sabah 07:00 ve aynı saatlere yığılan günlere denk geliyor. Kesin
   sebep Studio'da görülmeden bilinemez (bkz. 14.2).
3. Günde 4–6 video yüklenen günlerde videolar birbirinin kitlesini yedi.
4. Aynı hikâye üç kez yüklendi ("37 yıl sonra gelen mektup"). Özgün olmayan içerik sinyali riski var.

**Neden izlenme süresi kısa? Ne kadar olmalı?**
- Şu an: 27–34 saniyelik videolarda ortalama 13–22 saniye izleniyor (izlenen kısım ~%48–65). Instagram'da 6,5–21 sn.
- Sebep: okuma yükü. Balonlar 12 kelimeye kadar çıkıyor ve ses de okuyor; izleyici ortada espriye hazırlık
  satırlarında gidiyor. Rakiplerde balonlar 1–6 kelime ve yazı çok büyük.
- Hedef: 22–27 saniyelik videoda ortalama izlenen kısım **en az %75, hedef %90 ve üstü** (yani bir kısmı başa dönüp
  tekrar izliyor). Referans videodaki 2,6 milyonluk reel ortalama 11 saniye izlendi; o videoyu büyüten süre değil,
  50.800 gönderimdi. Süre önemli ama tek başına yetmez; paylaşım olmadan 3 bin tavanı kırılmaz.

### 1.3 Öncelik sırası (neyi önce düzeltirsek)

1. **Dağıtım sağlığı:** her videonun YouTube'da gerçekten akışa girdiğini doğrula (bölüm 14). Ölen video içerik
   değil dağıtım sorunudur.
2. **Paylaşım kapısı:** "kime gönderilir" ve "hangi taraf" sorusu olmadan konu yazılmaz (bölüm 4).
3. **Tek format, tanınan tipler:** kanal yalnızca sohbet ekranı komedisi; karakterler sabit tiplerden (bölüm 6).
4. **Okuma yükünü azalt:** kısa balon, büyük yazı, hazırlık satırı yok (bölüm 7–8).
5. **Sıklık:** günde en fazla 2 video, sabit saatlerde (bölüm 13).

---

## 2. Rakip ve referans analizi: onlar neyi daha iyi yapıyor [YENİ]

### 2.1 İncelenen hesaplar

| Hesap | Platform | Ölçek (12.12.2026) | Format |
|---|---|---|---|
| Aile Komedisi (@ailekomedisi) | YouTube | 24,3 bin abone, 103 video; videolar 38 bin – 2 milyon | WhatsApp grup sohbeti: veli grubu, aile grubu, apartman grubu, öğretmenler odası |
| Mesaj Kazası (@MesajKazasi) | YouTube | 6,66 bin abone, 468 video; videolar 1,3 bin – 75 bin | Birebir WhatsApp sohbeti: annem, babam, ablam, hocam, emlakçı |
| İçimdeki Kasvet (referans video) | Instagram | 47 günde 13 milyon izlenme | 30 sn çöp adam felsefe animasyonu |

Aynı aramada son 1–3 günde yüklenmiş "Annem: …" kalıbında 20–39 bin izlenen başka yeni kanallar da var. Bu alan
kalabalık; fark yaratacak şey konu seçimi, tipler ve paylaşım tasarımı.

### 2.2 Senden daha iyi yaptıkları

| Ne | Rakipte | Kısacası'nda | Bu kitaptaki kural |
|---|---|---|---|
| Tartışmalı konu | "Öğretmene her aileden 500 TL, bilezik alacağız" → 2 milyon izlenme, 178 yorum | Konular komik ama taraf tutturmuyor | 4.2 (tartışma sorusu) |
| Herkesin telefonundaki grup | Veli grubu, apartman grubu, aile grubu, iş grubu | Çoğunlukla birebir sohbet | 6.3 (grup tipleri) |
| İlk balon tam öncül + rakam | "Her aileden 500 TL topluyoruz" | Çoğu zaman iyi, bazen alışkanlık cümlesi | 7.2 |
| Okunabilirlik | Balon 1–8 kelime, yazı ekranın genişliğini dolduruyor | Balon 12 kelimeye kadar | 8.4, 10.2 |
| Güncel takvim | Öğretmenler Günü, kar tatili, karne, kalorifer, yılbaşı | Takvim yok | 4.6 |
| Kısa başlık | "Karneyi kim alacak? 📄", "Veli grubuna yanlışlıkla eklendim 📱😂" | Uzun, açıklayıcı başlık | 12.1 |
| Tek format, net kimlik | Açıklama: "Veli grubu, aile grubu ve WhatsApp sohbetlerinden komik skeçler… her gün 14:00 ve 18:00" | Üç format, açıklama formatı söylemiyor | 3.1, 15 |
| Sabit yayın saati | Günde 2, saatler açıklamada | 4–6 video/gün dönemleri oldu | 13.1 |
| Filigran | Ekranın ortasında silik @ailekomedisi | Yok | 10.5 |
| Hacim | 103 ve 468 video | 44 video | Kural 13.1: günde 3 video, her saat dolu |

### 2.3 Kısacası'nın rakipten iyi olduğu yerler (korunacak)

- **Köşede tepki veren yüz ve karakter sesi.** Rakiplerin hiçbirinde yok; kanalın ayırt edici özelliği bu.
- **Somut rakamlı yükselen zincir.** "Azaltarak bırakıyorum → 2031" tipi esprilerin kurgusu rakiplerden daha iyi.
- **Açılış.** İzleyicinin %68–74'ü kaydırmadan izliyor. Açılış kuralları (bölüm 7) doğru.

### 2.4 Referans videodan alınan dersler

1. Paylaşım büyümenin en güçlü sinyali: 1.000 izlenmede 17 ve üstü gönderim alan videolar 386 bin medyan izlendi,
   altındakiler 17 bin.
2. Video yalnızca "Bunu kime gönderirim?" sorusunun cevabı varsa yapılır.
3. Tutan bir videoyu aynı konuyla tekrarlamak tutmadı (730 bin → 14 bin, 18 bin).
4. Günde 2–3 video atmak düşüş getirdi; günde 1'e inince yükseldi.
5. İlk cümle izleyiciyi içine almalı ("sen", "senin annen").
6. 33–43 saniye arası ölü bölge; 33 saniyenin altı en iyi.
7. Kapak ve başlık kavramın adını değil anlamını söylüyor.

---

## 3. Kanal kimliği ve format sınırı

1. **[DEĞİŞTİ]** Bu YouTube kanalında yalnızca sohbet ekranı komedisi yayınlanır. "Gecikmiş Mektuplar" (duygusal),
   "Son Sefer" (gerilim/oylama) ve benzeri farklı formatlar bu kanala yüklenmez. (Eski kitap bunu yalnızca bu
   belgenin kapsamı olarak yazıyordu. Gerekçe: format karışıklığı abone olmayı engelliyor; Son Sefer YouTube'da 24
   izlenmede kaldı.) Kanal sahibi bu formatları sürdürmek isterse ayrı kanal/hesap açılması önerilir; karar onundur.
2. **[YENİ]** Her video kanalın tek cümlelik vaadine uyar: **"Herkesin telefonundaki o aile/grup sohbeti."**
   Uymayan konu yazılmaz.
3. **[KORUNDU]** Karakterler ve olaylar kurgusaldır. Gerçek kişilere ait viral ses kaydı birebir kullanılmaz; aynı
   durum kendi cümlelerimizle yeniden yazılır.

---
4. **[YENİ 16.12.2026]** İkinci kalıcı format: **Kısacası Sahne** (stand-up). Kanal sahibinin kararı ("Kurala ekle").
   3.1'deki "yalnızca sohbet ekranı" kuralının tek istisnasıdır; Gecikmiş Mektuplar ve Son Sefer bu istisnaya girmez.
   - Videoyu kanal sahibi hazırlar; ajan izler, paketler (başlık, açıklama, sabit yorum, etiket) ve yükler.
   - Sohbet ekranına özel kurallar (balon, açılış türü, 20–28 sn süre, kadro) bu formata uygulanmaz. Süre en fazla
     60 sn. Başlık (12.1), açıklama (12.2), sabit yorum (12.3), etiket (12.4), takvim (13.1), yükleme (13.2–13.3) ve
     yayın sonrası kontroller (14) aynen geçerlidir. Bir Sahne videosu günün 3 saatinden birini kullanır.
   - Gerçekçi görünen yapay zekâ insanı içerdiği için üç platformda yapay zekâ etiketi açılır (YouTube
     `isAiGeneratedContent: true`, Instagram `isAiGenerated: true`, TikTok `isAigc: true`).
   - Küfür seste de altyazıda da sansürlü olmalıdır; değilse yüklemeden önce kanal sahibine yazılır.
   - Açıklamanın ikinci satırı izleyicinin kendi hikâyesini soran sorudur ("Sizi en son hangi taksici…").
   - Her Sahne videosunun 48 saat sonucu aynı haftanın sohbet videolarıyla karşılaştırılır (14.5 raporunda).
5. **[YENİ 20.12.2026]** Üçüncü kalıcı format: **Kısacası Uzun** (yemek tarihi, harita üzerinde). Kanal sahibinin
   kararı ("Kurala ekle", 20.12.2026). 3.1'deki "yalnızca sohbet ekranı" kuralının ikinci istisnasıdır;
   Gecikmiş Mektuplar ve Son Sefer bu istisnaya girmez.
   - Konu yalnızca yiyeceklerin ve mutfakların tarihidir. Tarif, fast food marka haberi ve uyku videosu yapılmaz.
   - 16:9, 20–30 dk, 2–3 dakikada bir bölüm başlığı, ekranda az yazı. Her video bir harita yolculuğudur (Remotion).
   - Ana ses İngilizce; ek sesler YouTube çok dilli ses ile aynı videoya eklenir. Başlık ve açıklama da çevrilir.
   - Haftada en fazla 1 video. Her video özgün araştırmalıdır; her iddia kaynakla doğrulanır, efsaneler "efsane"
     diye söylenir. Kaynak listesi açıklamada yer alır.
   - Senaryo İngilizce metin + Türkçe çeviri + kaynak listesi olarak kanal sahibine gider; onaysız üretime geçilmez.
   - Sohbet ekranına özel kurallar (4–11, balon, kadro, süre) ve Shorts başlık kuralları (12.1) bu formata
     uygulanmaz. Başlık İngilizce ve kanıtlanmış kalıptadır ("The Entire History of ___ in __ Minutes",
     "Every ___ Explained"). Yükleme (13.2–13.3) ve yayın sonrası kontroller (14) geçerlidir; Shorts'un günlük
     3 saatinden birini kullanmaz.
   - Seslendirme yapay zekâ (Gemini TTS) olduğu için YouTube'da yapay zekâ etiketi açılır.
   - Kapak promptunu Claude yazar, görseli kanal sahibi Gemini uygulamasında üretir.
   - İlk 3 videonun sonucu (izlenme, izlenme süresi, abone etkisi, Shorts'a etkisi) 14.5 raporunda ayrıca
     değerlendirilir; Shorts kitlesini olumsuz etkilerse ayrı kanal yeniden konuşulur.

## 4. Konu seçimi ve paylaşım kapısı

### 4.1 Konu nereden gelir [DEĞİŞTİ]

Öncelik sırası (YouTube + Instagram verisi birlikte):
1. **Annenin hayatımıza karışması:** diyet, yemek, komşu haberi, cevapsız aramalar, dedektif anne (Diyetteyim 3.845,
   e-Devlet soy ağacı 2.364).
2. **Herkesin evindeki alışkanlık:** sigarayı "azaltarak" bırakmak (5.020), şifre unutmak (3.224), sadece ekmek
   alacaktı (3.039 YT / 3.340 IG), battaniye savaşı.
3. **Baba ve kapı/teknoloji/para:** babanın gölgesi kapıda (IG 4.270), kırık telefon ve far (TikTok'un en iyisi).
4. **Grup sohbetleri ve resmî işler:** aile grubu takı/para (2.051 YT / 1.510 IG), veli grubu, apartman grubu.
5. **Ev sahibi, enişte, komşu:** haftada en fazla birer kez (Ev sahibi bin lira 2.338 iyi; Kemal Bey numaralı
   devamı zayıf).

(Eski kitap "Kapı önündeki gölgeyi açıklamaya çalışan baba"yı zayıf örnek sayıyordu. Bu yanlıştı: video YouTube'da
dağıtılmadı ama Instagram'da kanalın en çok izlenen reel'i oldu. Örnek kaldırıldı.)

### 4.2 Paylaşım kapısı: üç soru [DEĞİŞTİ: eskiden tek soruydu]

Konu seçilmeden önce üç soru cevaplanır ve senaryo belgesine yazılır. Birinin cevabı yoksa konu yazılmaz.

1. **Kime gönderilir?** Somut bir kişi: annesine, kardeşine, eşine, aile grubuna, veli grubundaki arkadaşına.
   "Herkese" cevap değildir.
2. **Hangi tarafı tutarlar?** İzleyicinin yorumda savunacağı iki taraf: "500 TL fazla mı az mı?", "anne mi haklı
   çocuk mu?", "çeyrek mi para mı takılır?". Taraf yoksa en azından izleyicinin kendi cevabını yazacağı bir soru
   olmalı ("Sizin anneniz en çok kaç kere arka arkaya aradı?").
3. **Herkesin evinde var mı?** İzleyici bu durumu kendi evinden ya da telefonundan tanıyor mu? "Ejderha avcılığı
   dersi" gibi bir kesime özel konular haftada en fazla 1.

### 4.3 Konu puanı [YENİ]

Her aday konu 5 ölçütte 0–2 puan alır. Toplam 7 ve üstü yazılır, altı elenir. Puan teslim belgesine yazılır.

| Ölçüt | 0 | 1 | 2 |
|---|---|---|---|
| Tanınırlık | Bir kesim bilir | Çoğu kişi bilir | "Aynen bizim ev" |
| Kime gönderilir | Belirsiz | Bir grup | Tek bir kişi akla geliyor |
| Taraf / yorum | Yok | Kişisel cevap sorusu | İki net taraf |
| Somut rakam/nesne | Yok | Var ama sıradan | Ters köşe yapan rakam (2031, 500 TL) |
| Güncellik | Her zaman geçerli | Mevsimlik | Bu hafta konuşulan |

### 4.4 Tekrar kontrolü [KORUNDU]

- `strategy/yaziyor/YAYINLANAN-HIKAYELER.md` ve kanalın güncel Shorts listesi kontrol edilir. Aynı durum başka bir
  karakterle ya da başka sözlerle de olsa tekrar yazılmaz.
- **[YENİ]** Tutan bir konunun aynı esprisi tekrar yazılmaz; ama aynı **dünya** (ör. "anne diyet bozuyor") yeni bir
  çatışmayla en erken 14 gün sonra işlenebilir. (Referans: aynı konuyu tekrarlamak 730 binden 14 bine düşürdü.)
- Tutmayan video aynı hikâyeyle yeniden yüklenmez.

### 4.5 Konu havuzu (başlangıç listesi) [YENİ]

Her satır bir dünya; her dünyadan farklı çatışmalar çıkar.

- Anne: diyet, 14 cevapsız arama, komşudan haber, "eve gel konuşacağız", mont giy, misafirlikte "kalk" bakışı,
  aile fotoğrafında kimin güzel çıktığı, WhatsApp'ta "çevrimiçi" görünmesi.
- Baba: e-Devlet/banka şifresi, kumanda pili, navigasyona inanmamak, indirim avcılığı, kapıda gölge, "elektrik
  faturası kimde", telefonda büyük yazı.
- Kardeş/abla: dizinin son bölümünü bensiz izlemek, kıyafet ödünç alma, şarj aleti, "annem seni soruyor".
- Babaanne/dede: hasta olduğunu duyunca 10 tencere çorba, Instagram'a girmek, sesle yazma kazası, bayram harçlığı.
- Aile grubu: düğünde takı, bayramda kim kime gidiyor, yanlış gruba atılan mesaj, 147 okunmamış mesaj, iyi
  sabahlar çiçekleri.
- Veli grubu: öğretmen hediyesine para toplama, deneme sınavında birinci kim, kar tatili var mı, yerli malı haftası,
  karneyi kim alacak.
- Apartman grubu: aidat, asansöre kolonya, kedi besleyen komşu, gece matkap, kalorifer yanmıyor.
- İş grubu: "acil" yazan patron, cuma 17:59 mesajı, toplantı günü ayarlama, "rica etsem".
- Ev sahibi/kiracı/emlakçı: kira artışı, rutubet, "metroya yakın", kombi.
- Enişte/akraba: her iyiliğe şart, taşınma kamyoneti, borç, "Enişteciğim" diye başlayan mesaj.
- Kurye/kargo/usta: sallanan paket, "kapıdayım" deyip başka binada olmak, ustaya çay.

### 4.6 Güncel takvim [YENİ]

Her hafta başında önümüzdeki 14 günün takvimi çıkarılır, haftada en az 2 video takvimden gelir. Tarihler her yıl
yeniden doğrulanır (resmî tarihleri arama yapıp kontrol et; ezberden yazma).

| Dönem | Konu fikirleri |
|---|---|
| Aralık sonu | Asgari ücret açıklaması (aile grubunda "zam ne kadar"), yılbaşı hediyesi, yılbaşı ağacı, kar ve kalorifer |
| Ocak | Karne günü (veli grubu, babaya karneyi gösterme), sömestr tatili planı, kira artış oranı açıklanınca ev sahibi |
| Şubat | Sevgililer Günü (eş/sevgili sohbeti), Ramazan hazırlığı (iftar daveti yarışı) |
| Mart–Nisan | Bayram ziyaretleri, harçlık, sınav dönemleri |
| Haziran | Karne, LGS/YKS sonuçları, tatil planı (anne evi) |
| Kasım | Öğretmenler Günü (veli grubunda hediye parası) |

---

## 5. Senaryo kalıpları [YENİ]

Her senaryo aşağıdaki kalıplardan birine oturur; teslim belgesinde kalıbın adı yazılır. Aynı kalıp art arda iki
videoda kullanılmaz.

1. **Yükselen zincir.** Küçük bir istek her mesajda bir basamak büyür. Örnek: "Sadece ekmek al" → kasap → mangal →
   üç mangal. (Bir ekmek üç mangal, 3.039.)
2. **Rakam ters köşesi.** Bir sayı önce iyi haber gibi gelir, sonra anlamı döner. Örnek: "Bin lira" → zam değil,
   cebinde kalan para. (Ev sahibi bin lira, 2.338.) "Azaltarak bırakıyorum" → 2031. (5.020.)
3. **Dedektif anne/baba.** Ebeveyn tek ipucundan her şeyi çözer. Örnek: e-Devlet'ten soy ağacına bakmak (2.364),
   "kütüphanedeyim" diyene maç sesi (IG 3.605).
4. **Yanlış kişiye/gruba giden mesaj.** Gizli bir mesaj yanlış yere gider, herkes görür. (Rakipte 1,6 milyon.)
5. **Grup tartışması.** Grupta bir öneri ortaya atılır, herkes taraf tutar, sonunda en sessiz kişi bitirir.
   Örnek: veli grubunda öğretmene bilezik. (Rakipte 2 milyon.)
6. **Delil.** Biri yalan söyler, fotoğraf/konum/son görülme onu ele verir. Örnek: "kapıda durmuyorum" → gölge
   (IG 4.270), alyans ve halay.
7. **Teknoloji kazası.** Sesle yazma, otomatik düzeltme, büyük yazı, şifre, yanlış uygulama.
8. **Anlam kayması.** Bir kelime iki kişiye farklı anlam taşır. Örnek: "fildişi" ile "fil" (IG 2.419).
9. **Sesli mesaj dönüşü.** 4 dakikalık sesli mesajın asıl konusu son saniyede çıkar.
10. **Sessiz cevap.** Uzun yazışmaya tek kelimelik, her şeyi bitiren cevap (son cümle olarak).

---

## 6. Karakterler ve karakter tipleri

### 6.1 Sabit kadro [DEĞİŞTİ: tipler eklendi, ana karakter netleşti]

Ekranda görünen ad **rol adıdır** ("Annem ❤️", "Ev Sahibi"). Özel isim (Kemal Bey) yalnızca rol adının yanında
kullanılabilir. (Gerekçe: rol adıyla yüklenen "Ev sahibi bin lira" 2.338 aldı; özel isimli numaralı devamı zayıf
kaldı. İzleyici "ev sahibi"ni tanır, "Kemal Bey"i tanımaz.)

| Rehberdeki ad | Kişilik | Tekrar eden alışkanlık | Tipik durum | Kime gönderilir |
|---|---|---|---|---|
| Annem ❤️ (ANA KARAKTER) | Her şeyi bilen, soruyla köşeye sıkıştıran, sevgisini yemekle gösteren | "Bir şey soracağım ama kızma" | Diyet, cevapsız arama, komşu haberi, dedektiflik | Annesine, kardeşine |
| Babam | Az konuşan, pratik, her şeye tek çözümü olan | Her mesajı "Kızım/Oğlum" ile açar, noktalama yok | Şifre, fatura, kumanda, tamirat, kapıda gölge | Babasına, aile grubuna |
| Ablam / Kardeşim | Rakip ve ortak, her şeyi annemize söyleyen | "Annem seni soruyor 🙂" | Dizi, kıyafet, şarj aleti | Kardeşine |
| Babaanne | Sevgi dolu, abartılı, teknolojiyle kavgalı | Sesle yazar, her mesajda dua | Hastalık duyunca çorba, Instagram, harçlık | Aile grubuna |
| Enişte | Pazarlıkçı, her iyiliğe bir şart koyan | Her mesaja "Ne istiyorsun?" | Araba, kamyonet, borç | Kuzenine, eşine |
| Ev Sahibi | Kibar başlayıp zamla biten | "Müsait misin? Kısa bir konu var" + konu | Kira, kombi, rutubet | Ev arkadaşına, eşine |
| Aile Grubu | 3–4 kişi aynı anda yazar | Teyze her konuya "Allah razı olsun" | Düğün, bayram, takı, yanlış mesaj | Aile grubuna |

### 6.2 Kadro kuralları

1. **[KORUNDU]** Bir karakterin adı, avatar tarifi, sesi ve konuşma tarzı videodan videoya değişmez.
2. **[KORUNDU]** Her karakterin tekrar eden bir alışkanlığı var; izleyici bunu bekler hale gelir.
3. **[KORUNDU]** Ana karakter Annem ❤️. Haftadaki videoların en az yarısında Annem konuşan ya da konu olan kişidir.
4. **[KORUNDU]** Birebir sohbette en fazla 2 konuşan; grup sohbetinde en fazla 4.
5. **[KORUNDU]** Yeni sabit karakter yalnızca kanal sahibi onaylarsa eklenir. Grup tiplerindeki (6.3) yan
   karakterler onaysız kullanılabilir.
6. **[KORUNDU]** Seri adı ve bölüm numarası yalnızca iç takip içindir; başlıkta, ilk karede ve açıklamada yer almaz.
   (Not: rakip Aile Komedisi "Öğretmenler Odası 3" başlığıyla 336 bin aldı. Kısacası'nın numaralı 4 videosunun
   düşüşü Metricool'a geçişle aynı günlere denk geldi; numaranın etkisi kesin değil. Kural yine de sürer, çünkü
   numaranın getirdiği bir fayda görülmedi.)
7. **[YENİ]** Telefon sahibi ("ben") her videoda aynı kişidir: 20'li yaşlarında, annesiyle babasıyla yaşayan ya da
   onlara yakın oturan, esprili ama son sözü genelde annesine kaptıran biri. Köşedeki yüz onun yüzüdür. İzleyici
   kendini onun yerine koyar.

### 6.3 Grup ve yan karakter tipleri [YENİ]

Grup sohbetlerinde aşağıdaki tipler kullanılır. Her grupta en az bir "kışkırtan" ve bir "bitiren" olur.

**Veli grubu**
- Sınıf annesi (kışkırtan): her şeyi organize eder, para toplar, kalp emojisiyle baskı yapar.
- "Aynen" diyen: her mesaja "aynen 👍" yazar, hiçbir şeye katkı vermez.
- Sesli mesajcı: 3 dakikalık sesli mesaj atar, kimse dinlemez.
- Geç gören: konu kapandıktan 2 saat sonra "ne oldu?" yazar.
- Öğretmen (bitiren): tek cümleyle herkesi susturur.

**Apartman grubu**
- Yönetici: aidat hatırlatır, tutanak tehdidi yapar.
- Aidatı ödemeyen: her konuda konuşur, aidat konusunda sessizdir.
- Şikâyetçi: gece 23:00'te gürültü, sabah 07:00'de kolonya.
- Kedi besleyen: her mesaja kedi fotoğrafıyla cevap verir.

**İş grubu**
- Patron: cuma 17:59'da "küçük bir şey" ister.
- "Rica etsem"ci: kibarca herkese iş yıkar.
- Emoji ile cevaplayan: her şeye 👍.

**Aile grubu**
- Teyze: iyi sabahlar çiçekleri, her habere "Allah razı olsun".
- Kuzen: grupta sessiz, özelden dedikodu yapan.
- Dayı/amca: siyaset ya da maç paylaşıp ortalığı karıştıran (siyasi içerik yazılmaz; yalnızca "yine maç
  paylaştı" düzeyinde).

**Yan karakterler (birebir sohbet)**
- Kurye, usta, kombici, emlakçı, hoca/öğretmen, komşu teyze. Yalnızca o videoda görünür; sabit kadroya girmez.

---

## 7. İlk kare ve açılış

Açılış şu an iyi çalışıyor (%68–74 kaydırmadan izliyor). Bu bölüm büyük ölçüde korunur.

1. **[KORUNDU]** İlk kare boş sohbet ekranı olmaz. Kilit ekranında tek bir bildirim ya da ekranda duran tek bir
   güçlü mesajla açılır.
2. **[DEĞİŞTİ]** İlk karede çatışma ve **somut konu** okunur; mümkünse bir rakam ya da nesne içerir. (Rakipte
   "Her aileden 500 TL topluyoruz, hocamıza bilezik alacağız".) İyi örnekler: "Annem ❤️: 14 cevapsız arama",
   "Aile Grubu – Annem ❤️: Cumartesi düğüne ne takıyoruz?", "Babam: Kızım, e-Devlet şifrem neydi?".
3. **[KORUNDU]** İlk karedeki yazı en fazla 8 kelime, telefonda 1 saniyede okunur.
4. **[KORUNDU]** İlk 2 saniyede selamlaşma, logo, kanal adı, "merhaba", "nasılsın" olmaz.
5. **[KORUNDU]** İlk ses 0,5 saniye içinde gelir: bildirim sesi 0,0 sn, karakterin ilk kelimesi 0,35 sn.
6. **[KORUNDU]** Her senaryo için 2 farklı ilk kare önerilir; hangisinin güçlü olduğu bir cümleyle gerekçelendirilir.
7. **[KORUNDU]** Art arda iki videoda aynı açılış türü kullanılmaz (bildirim, cevapsız arama, sesli mesaj, grup
   mesajı, silinen mesaj, "X sizi ekledi").
8. **[KORUNDU]** Alışkanlık cümlesi ya da yalnızca "Sesli mesaj · süre" tek başına ilk kare olamaz; konuyla birlikte
   kullanılır ("Ev Sahibi: Müsait misin? Kira konusu var.").
9. **[YENİ]** Grup sohbetinde ilk kare "Sınıf annesi sizi ekledi" gibi bir sistem mesajı + ilk büyük öneriyle
   açılabilir. Bu tür açılış haftada en az 1 kez denenir (rakipte en çok izlenen açılış).

---

## 8. Senaryo akışı ve espri zamanlaması

| Saniye | Ne olur |
|---|---|
| 0 – 2 | İlk kare: çatışmayı gösteren bildirim ya da mesaj |
| 2 – 5 | İlk espri ya da ilk ters köşe |
| 5 – 20 | Her 3–4 saniyede yeni gülme anı; her biri bir öncekinden daha absürt |
| 20 – 27 | En güçlü cümle; video bu cümlede biter |

1. **[DEĞİŞTİ]** İlk espri en geç 5. saniyede (eski: 6. saniye). Gerekçe: izleyici açılışı geçiyor ama ilk espriyi
   beklerken gidiyor; 6 saniyede bile ortalama izlenen %48–65'te kaldı.
2. **[KORUNDU]** Satır testi: her satırın yanına "espri" ya da "yükseltme" yazılır. İkisi de değilse satır silinir.
   Hazırlık, açıklama, selam, "tamam", "anladım" satırı yazılmaz.
3. **[KORUNDU]** Yükselen zincir: çatışma her mesajda bir basamak büyür; aynı basamakta iki mesaj olmaz.
4. **[DEĞİŞTİ]** Balon sayısı: birebir sohbette en fazla 9, grup sohbetinde en fazla 11. Balon başına **en fazla 8
   kelime, ideal 2–6** (eski: 12 kelime). Gerekçe: rakiplerde balonlar 1–8 kelime; okuma yükü ortadaki kaybın
   ana sebebi. 8 kelimeyi geçen tek istisna, grup tartışmasını başlatan ilk öneri balonudur (en fazla 16 kelime).
5. **[KORUNDU]** Uygulamanın kendi anları espri olarak kullanılır: "yazıyor…" görünüp kaybolması, "Bu mesaj silindi",
   mavi tik olup cevap gelmemesi, yanlış gruba atılan mesaj, sesli mesajın 2x hızda dinlenmesi, "son görülme",
   "X gruptan çıktı", "X sizi ekledi".
6. **[KORUNDU]** Ekranda dinletilen sesli mesaj kısmı 8 saniyeyi geçmez.
7. **[KORUNDU]** Köşedeki yüz için her önemli mesajda tepki yazılır: şaşkın, bıkkın, panik, sinsi gülüş,
   "bitti ben" (en fazla 5 sabit ifade).
8. **[KORUNDU]** Anlatıcı sesi ve açıklama cümlesi kullanılmaz; hikâyeyi yalnızca mesajlar anlatır.
9. **[YENİ]** Senaryoda en az bir **"aynen bizim ev" satırı** olur: izleyicinin kendi annesinden/babasından
   birebir duyduğu bir söz ("Ben sana demiştim", "Montunu giydin mi?", "Eve gel konuşacağız"). Bu satır paylaşılacak
   anın adayıdır.

---

## 9. Bitiş, döngü ve paylaşım

1. **[KORUNDU]** Video en güçlü cümlenin bittiği karede biter. Sonrasına kapanış kartı, logo, "abone ol", teşekkür ya
   da boş bekleme konmaz. (Altta duran küçük hareketli butonlar kalır.)
2. **[KORUNDU]** Son cümle ilk kareye bağlanır; video başa döndüğünde akış doğal görünür. (e-Devlet soy ağacı %102
   ortalama izlenme aldı: izleyici başa dönüp tekrar izledi.)
3. **[KORUNDU]** Son cümle tek başına okunduğunda komik değilse son cümle değildir; senaryodaki en komik satır sona
   taşınır.
4. **[DEĞİŞTİ]** Paylaşılacak an işaretlenir ve teslim belgesine **kime gönderileceği ve neden** yazılır. Ek olarak
   **tartışma sorusu** yazılır (4.2, soru 2); bu soru sabit yorum ve açıklamada kullanılır.
5. **[KORUNDU]** Ekranda paylaşım ya da abone çağrısı yazılmaz. Paylaşım çağrısı yalnızca sabit yorumda ve
   açıklamada olur.
6. **[KORUNDU]** Devam bölümü yalnızca izlemeye devam oranı %70'i ve görüntülemesi 2.000'i geçen videolar için yazılır;
   devam videosu tek başına anlaşılır ve başlığında numara yoktur.

---

## 10. Görsel ve ses

1. **[KORUNDU]** Sohbet ekranı tasarımı videodan videoya aynı kalır (aynı tema, aynı avatarlar, aynı köşe yüzü).
2. **[YENİ]** Balon yazısı büyük olur: 1080 piksel genişlikte en az 60 px yazı boyutu; bir balon en fazla 3 satır.
   Ekranda aynı anda en fazla 5 balon görünür; yeni balon gelince eskiler yukarı kayar. (Rakiplerin ortak noktası:
   yazı ekranın genişliğini dolduruyor, telefon uzakta da okunuyor.)
3. **[YENİ]** Her balon, sesi başlamadan en az 0,2 sn önce ekranda belirir; izleyici okurken duyar. Ses hızı
   doğal konuşma hızındadır; hızlandırılmaz.
4. **[KORUNDU]** Alt kısımda Shorts butonları için sade alan bırakılır; önemli yazı alt %20'ye konmaz.
5. **[YENİ]** Ekranın ortasında silik (%15–20 opaklık) "@kisacasitv" filigranı durur. Gerekçe: rakipler kullanıyor;
   videonun başka hesaplarca kopyalanmasını zorlaştırır ve kanal adını hatırlatır. Kanal etiketinin doğru yazımı
   kanal sahibine teyit ettirilir (12.2 madde 5).
6. **[KORUNDU]** Bildirim sesi 0,0 sn'de, ilk ses 0,35 sn'de. Mesaj geliş sesi her balonda aynıdır; kahkaha efekti
   kullanılmaz.

---

## 11. Teslim: onay paketi, teslim belgesi ve kontrol listesi

### 11.1 Onay paketi (kanal sahibine gönderilen tek ekran) [YENİ]

Kanal sahibine yalnızca bu gider. Uzun açıklama yazılmaz.

```
SENARYO 1 – [Kalıp adı] – Konu puanı: x/10
Çatışma: [tek cümle]
Kime gönderilir: [kişi] · Tartışma sorusu: [soru]
İlk kare (önerilen): [yazı]
Balonlar:
  [Karakter]: [metin]   (espri/yükseltme)
  ...
Son cümle: [metin]
Başlık: [önerilen başlık]
Süre tahmini: [x] sn

SENARYO 2 – ...

Cevap: 1 / 2 / ikisi de / düzeltme
```

### 11.2 Teslim belgesi (Drive'a, onaydan sonra) [DEĞİŞTİ: 4 madde eklendi]

1. **Seri ve bölüm (iç takip):** karakter, iç seri adı, iç bölüm numarası.
2. **Tek cümlelik çatışma.**
3. **Konu puanı ve kalıp** [YENİ]: 4.3'teki 5 puan ve bölüm 5'teki kalıp adı.
4. **Paylaşım kapısı** [YENİ]: kime gönderilir, tartışma sorusu, "aynen bizim ev" satırı.
5. **İlk kare, A ve B seçeneği:** ekranda görünen yazı ve ilk ses; önerilen ve nedeni.
6. **Saniye saniye akış:** saniye aralığı, konuşan, mesaj metni, kelime sayısı [YENİ], mesaj türü, köşedeki yüz
   ifadesi, satır testi etiketi.
7. **Bitiş cümlesi** ve ilk kareye nasıl bağlandığı.
8. **Başlık:** 3 seçenek ve karakter sayıları (script ile ölçülmüş).
9. **Açıklama metni.**
10. **Sabit yorum.**
11. **Toplam süre** (seslendirme sonrası script ile ölçülmüş).
12. **YouTube etiketleri:** liste ve karakter sayısı (script ile ölçülmüş).
13. **Kapak promptu:** Gemini promptu ve referans görsel adları (yalnızca yeni video için).
14. **Yayın planı** [YENİ]: YouTube/Instagram/TikTok saati ve Metricool id'leri.

### 11.3 Kontrol listesi

Biri eksikse video gönderilmez.

- [ ] Kanal sahibinin onayı var (onay paketi numarasıyla).
- [ ] Konu puanı 7 ve üstü; üç paylaşım kapısı sorusu cevaplı.
- [ ] Konu YAYINLANAN-HIKAYELER.md ve güncel Shorts listesiyle karşılaştırıldı; tekrar değil; aynı dünya son 14
      günde işlenmedi.
- [ ] Format sohbet ekranı komedisi; kanal vaadine uyuyor (3.2).
- [ ] Süre 20–28 saniye (seslendirme sonrası ölçüldü; 30'u geçmiyor).
- [ ] İlk karede somut konu var, 8 kelimeyi geçmiyor, son iki videonun açılış türünden farklı.
- [ ] İlk 2 saniyede selamlaşma ya da logo yok; ilk ses 0,5 sn içinde.
- [ ] İlk espri 5. saniyeden önce; her 3–4 saniyede yeni gülme anı.
- [ ] Her satırda "espri" ya da "yükseltme" etiketi; hazırlık satırı yok.
- [ ] Balon sayısı sınırda (birebir 9 / grup 11); balon başına en fazla 8 kelime (ilk grup önerisi hariç).
- [ ] En az bir "aynen bizim ev" satırı var.
- [ ] Son cümle tek başına komik, ilk kareye bağlı; sonrasında hiçbir şey yok.
- [ ] Karakterler sabit kadrodan ya da 6.3 tiplerinden; rol adı ekranda.
- [ ] Yazı boyutu ve filigran 10.2 ve 10.5'e uygun.
- [ ] Başlık 12.1'e uygun: en fazla 45 karakter, seri adı ve numara yok, sonu vermiyor.
- [ ] Açıklamada tartışma sorusu var; görsel tarifi ya da üretim notu yok.
- [ ] Sabit yorum bu videonun hikâyesine ait ve tartışma sorusunu içeriyor.
- [ ] Gerçek kişiye ait ses kaydı ya da gerçek isim yok.
- [ ] YouTube etiketleri 15–20, 500 karakterin altında (script ile ölçüldü).
- [ ] Kapak promptu yalnızca yeni video için yazıldı.
- [ ] Video, teslim belgesi ve kapak referansları Drive'a yüklendi.
- [ ] Üç platform aynı saate kuruldu ve getScheduledPosts ile doğrulandı; o saatte başka video yok.

---

## 12. Başlık, açıklama, sabit yorum, etiketler ve kapak

### 12.1 Başlık

1. **[DEĞİŞTİ]** Başlık en fazla **45 karakter** (eski: 60). Gerekçe: rakiplerin en çok izlenen başlıkları 25–40
   karakter ("Veli grubuna yanlışlıkla eklendim 📱😂", "Karneyi kim alacak? 📄"); telefonda başlığın tamamı görünür.
2. **[KORUNDU]** Somut ayrıntı içerir: sayı, nesne ya da kişi.
3. **[KORUNDU]** Esprinin sonu başlıkta verilmez.
4. **[KORUNDU]** Seri adı ve bölüm numarası yazılmaz.
5. **[YENİ]** Başlık üç kalıptan biriyle yazılır ve kalıplar dönüşümlü kullanılır:
   - Durum: "Annem diyetimi duydu" / "Veli grubuna yanlışlıkla eklendim"
   - Soru: "Karneyi kim alacak?" / "Çeyrek mi takılır, para mı?"
   - Alıntı: "Annem: Bir şey soracağım ama kızma"
6. **[KORUNDU]** En fazla 1–2 emoji, sonda; tamamı büyük harf yok.
7. **[KORUNDU]** Başlık üç platformda aynıdır.

### 12.2 Açıklama

1. **[KORUNDU]** İlk satır: senaryoyu ele vermeyen tek cümlelik özet.
2. **[DEĞİŞTİ]** İkinci satır: tartışma sorusu (4.2). Taraf seçtiren soru tercih edilir ("Sizce 500 TL fazla mı?").
3. **[KORUNDU]** Üçüncü satır: "Karakterler ve olaylar kurgusaldır."
4. **[KORUNDU]** Son satır: 3 hashtag; biri her zaman #Kısacası, diğer ikisi konu.
5. **[DEĞİŞTİ 17.12.2026]** Kanal etiketinin doğru yazımı **@kisacasitv** (Türkçe karakter yok; kanal sahibi
   doğruladı). Filigranda, açıklamada ve her yerde bu yazım kullanılır.
6. **[KORUNDU]** Açıklama alanına görsel tarifi, kapak tarifi, prompt ya da üretim notu asla yazılmaz.
   (Gecikmiş Mektuplar videosunda bu hata yayında.)

### 12.3 Sabit yorum

1. **[DEĞİŞTİ]** Her video için tek cümlelik sabit yorum. Üç türden biri, dönüşümlü:
   - Taraf seçtiren: "A mı haklı B mi? Yoruma yaz." (en çok yorum getiren tür)
   - Etiketleme: "Bunu yapan kardeşini etiketle."
   - Kendi hikâyesi: "Annenizin attığı en uzun sesli mesaj kaç dakikaydı?"
2. **[KORUNDU]** Haftada bir: "Sizin başınıza gelen en efsane mesajı yazın, en iyisini videoya çeviriyoruz."
   Gelen yorumlar konu havuzuna (4.5) eklenir; yorumdaki gerçek isimler kullanılmaz.
3. **[KORUNDU]** Sabit yorum o videonun hikâyesine aittir. Yanlış görünen bir yorum değiştirilmeden önce teslim
   belgesi ve senaryo okunur.
4. **[YENİ]** İlk 24 saatte gelen yorumlara kanal hesabından kısa, karakterin ağzından cevap verilmesi önerilir
   (ör. Annem ❤️ adına "Montunu giydin mi bu arada?"). Bu cevapları kanal sahibi yazar ya da onaylar; ajan
   kanal adına yorum yazmaz.

### 12.4 YouTube etiketleri [KORUNDU]

15–20 etiket, 500 karakterin altında, virgülle ayrılmış, küçük harf ve Türkçe karakterle. Sıra: karakter, konu ve
nesneler, format ("komik mesajlaşma", "whatsapp mesajları", "aile grubu"), kanal ("kısacası", "kısacasıtv"),
Shorts ("komik shorts", "türkçe shorts"). Esprinin sonunu ele veren etiket yazılmaz. Sayı script ile ölçülür.

### 12.5 Kapak promptu [KORUNDU]

1. Yalnızca yeni video için, Gemini'ye (Nano Banana) Türkçe kapak promptu yazılır. Önce Drive'da kapak var mı bakılır.
   Ajan görsel üretmez, görsel API'si çağırmaz.
2. Dikey 9:16; kanalın avatar stilinde (sıcak tonlu el çizimi çizgi film, yumuşak gölge, temiz koyu kontur).
3. Referans görseller adıyla belirtilir: karakter avatarı (`public/brand/avatar/`) ve telefon sahibinin yüz ifadesi
   (`public/brand/ifade/`).
4. Kapaktaki tek yazı ilk karedeki bildirim ya da mesajdır (en fazla 8 kelime).
5. Esprinin sonu kapakta gösterilmez; çatışma gösterilir.
6. Yüzler ve telefon ekranı üst üçte ikide durur.
7. Prompt, Gemini'nin Türkçe harfleri bozabileceğini ve nasıl düzeltileceğini not eder.

---

## 13. Yayın ve yükleme (YouTube, Instagram, TikTok – Metricool)

### 13.1 Takvim

1. **[DEĞİŞTİ 25.12.2026, kanal sahibi onayıyla]** Yayın saati: hafta içi (Pazartesi–Cuma) 16:30, hafta sonu (Cumartesi–Pazar)
   12:30, Türkiye saati. Aynı gün ikinci video olursa 20:30. Gerekçe (kanal sahibi): hafta içi 12:30'da izleyicinin çoğu
   YouTube'da değil, yoğunluk 17:00–21:00 arası; hafta sonu yoğunluk 12:00 civarı başlıyor. Aşağıdaki 13–26 Aralık
   "günde 3 video" denemesi fiilen uygulanamadı (16 Aralık'tan beri günde 1 Ozan videosu) ve bu kararla kapatıldı;
   metni kayıt için duruyor. 23:00–08:00 arası video konmaz.
   - *Eski kural (13.12.2026):* Günde 3 video: 12:30, 17:30 ve 20:30 (Türkiye saati). Her saate tek video. 23:00–08:00
   arası video konmaz. Gerekçe (Studio, 15 Kasım – 13 Aralık): videoların ~%30'u YouTube'da hiç dağıtılmıyor ve bu oran
   günde 4–6 video (1–6 Aralık, 28 videodan 8'i) ile günde 2 video (7–12 Aralık, 14 videodan 4–5'i) arasında
   değişmedi. Günde 2'ye inince kanalın günlük toplam izlenmesi 5.600–7.800'den 425–3.400'e düştü. "Videolar birbirinin
   kitlesini yiyor" teşhisi veriyle desteklenmedi. Deneme 13–26 Aralık (14 gün); 27 Aralık'ta 14.5 raporuyla
   değerlendirilir, o güne kadar bu kural değiştirilmez. Kararı kanal sahibi ajana bıraktı ("hangisinde en iyi sonucu
   alacağız ona sen karar ver").
2. **[DEĞİŞTİ]** Üç saat de dolu olmalı; ama konu puanı 7'nin altında kalan senaryo yerine o saat boş bırakılır ve
   kanal sahibine yazılır. Zayıf video, boş saatten kötüdür. Günde en fazla 3 senaryo yazılır.
3. **[KORUNDU]** Bir video YouTube, Instagram ve TikTok'a aynı gün, aynı saatte çıkar. Üç gönderi birlikte kurulur,
   birlikte doğrulanır; biri eksikse video kurulmuş sayılmaz.
4. **[KORUNDU]** Her gün 12:00'den önce Metricool'da o günün ve ertesi günün gönderileri listelenir. Plan dosyası
   (`strategy/yaziyor/PLATFORM-PLANI-*.md`) ile Metricool aynı olmalı.
5. **[YENİ]** Saatler 4 hafta sonra veriyle gözden geçirilir: Metricool "en iyi paylaşım zamanı" verisi ve 48 saat
   kontrolleri karşılaştırılır; değişiklik kanal sahibine önerilir.

### 13.2 Platform ayarları [KORUNDU]

**YouTube (youtubeData)**

| Alan | Değer |
|---|---|
| type | `short` |
| privacy | `public` |
| madeForKids | `false` |
| category | `COMEDY` |
| title | 12.1'e uygun başlık |
| tags | Teslim belgesindeki liste, birebir |
| isAiGeneratedContent | Sohbet videolarında `false` (çizgi film ve sohbet ekranı gerçekçi kişi/olay gibi görünmüyor; açıklamada "Karakterler ve olaylar kurgusaldır." yazar). Kısacası Sahne videolarında `true` (3.4). Karar değişirse kanal sahibine sorulur. |
| notifySubscribers | Gönderilmez (varsayılan) |
| text | 12.2'deki açıklama |
| firstCommentText | Sabit yorum (sabitleme API ile yapılamaz; kanal sahibine "şu yorumu sabitle" yazılır) |

**Instagram (instagramData)**

| Alan | Değer |
|---|---|
| type | `REEL` |
| showReelOnFeed | `true` |
| isAiGenerated | `false` |
| text | 1. satır başlık, boş satır, özet, tartışma sorusu, "Karakterler ve olaylar kurgusaldır.", boş satır, 5–6 hashtag: #Kısacası, 2–3 konu, #komikmesajlar, #reels |
| firstCommentText | Sabit yorum |

**TikTok (tiktokData)**

| Alan | Değer |
|---|---|
| title | YouTube başlığıyla aynı |
| privacyOption | `PUBLIC_TO_EVERYONE` |
| yorum, düet, stitch | Açık |
| autoAddMusic | `false` |
| isAigc | `false` |
| text | Özet, tartışma sorusu, "Karakterler ve olaylar kurgusaldır.", 6–7 hashtag: #Kısacası, 2–3 konu, #komikmesajlar, #keşfet, #komedi |
| firstCommentText | Boş (TikTok API kabul etmiyor) |

**Üçünde ortak:** aynı video dosyası; kapak varsa üçüne de eklenir; başlık, soru ve sabit yorum aynı, yalnızca
hashtag'ler değişir.

### 13.3 Yükleme sırası ve doğrulama [KORUNDU]

1. Video Drive'a yüklenir, "bağlantıya sahip herkes" paylaşımı yapılır.
2. Üç gönderi kurulur.
3. Hemen ardından `getScheduledPosts` ile üçünün saati, başlığı, açıklaması, sabit yorumu, kapağı ve ayarları 13.2
   ile karşılaştırılır. Kontrol edilmeyen gönderi kurulmuş sayılmaz.
4. Gönderi güncellenince yeni Metricool id'si plan dosyasına yazılır.
5. Kurulu bir gönderide yanlış görünen alan, değiştirilmeden önce teslim belgesi ve senaryoyla karşılaştırılır.
6. Taslakta ya da tarihi geçmiş gönderiler listelenir ve plan dosyasına not edilir.

---

## 14. Yayın sonrası kontroller ve dağıtım sağlığı

### 14.1 Yayından sonra [KORUNDU]

1. `getScheduledPosts` ile üç gönderinin durumu okunur: `PUBLISHED` ve `publicUrl` olmalı. `ERROR` ya da saati geçmiş
   `PENDING` aynı gün yeniden kurulur ve kanal sahibine bildirilir.
2. YouTube'da videonun "Herkese açık" olduğu doğrulanır. "Gizli", "Liste dışı" ya da "Yüklendi" durumunda kalan video
   aynı gün kanal sahibine bildirilir.

### 14.2 6 saat kontrolü: dağıtım sağlığı [DEĞİŞTİ: platformlar arası karşılaştırma eklendi]

1. Yayından 6 saat sonra üç platformun görüntülemesi okunur (YouTube: Metricool ya da kanal sahibinin Studio ekran
   görüntüsü; Instagram ve TikTok: Metricool).
2. YouTube 100'ün altındaysa video akışa girmemiştir.
3. **[YENİ]** Aynı video Instagram'da 500'ün üstündeyse ve YouTube'da 100'ün altındaysa sorun içerik değil YouTube
   dağıtımıdır. (2–5 Aralık'ta tam olarak bu oldu: gölge videosu IG 4.270 / YT <20.) Bu durumda kanal sahibinden
   Studio'da şunlara bakması istenir ve sonuç hata kaydına yazılır:
   - Video "Shorts" olarak mı görünüyor (dikey, 60 sn altı)?
   - Trafik kaynağında "Shorts akışı" payı ne?
   - "Kısıtlamalar" sütununda telif hakkı ya da topluluk kuralı uyarısı var mı?
   - "Çocuklara özel" ayarı kapalı mı?
   - Aynı gün kaç video yüklendi, aynı saatte iki video var mı?
4. İki video üst üste YouTube'da 100'ün altında kalırsa yükleme yolu testi (14.4) hemen başlar.

**Studio verileri (12 Aralık, Studio'dan okundu) [YENİ]:**
- Dağıtılmayan videolar Shorts akışından ömür boyu yalnızca 1–5 izlenme aldı (normal aralık yüzlerce); izlenmelerin
  çoğu kanal sayfası ve aramadan, ~5 benzersiz izleyiciden geldi. O az izleyici videoyu iyi izledi (%64–117 izlenen
  kısım), yani sorun içerik değil, YouTube'un videoyu akışta hiç denememesi.
- Kısıtlama, telif, yaş sınırı yok; "çocuklara özel" kapalı; videolar Shorts olarak görünüyor.
- 2–5 Aralık'ta Metricool günde 4 video attı (10:00, 14:00, 16:00, 18:00 TR), elle eklenenlerle günde 5–6 oldu.
  Her gün 1–2 video akışa girmedi, aynı günün diğerleri 1.000–5.000 aldı. Saat, açıklama biçimi ve başlıktaki
  numara tek başına sebep değil (aynı saat ve biçimde başarılı videolar var). En güçlü işaret günlük video sayısı:
  günde 3 ve altına inilen 6–9 Aralık'ta yalnızca aynı saate (20:30) denk gelen Son Sefer 1 dağıtılmadı.
- 11 Aralık'taki iki video (Aile Grubu 2, Babam 2) günde 2 kuralına uyduğu halde 3 ve 15'te kaldı; sebebi Studio'da
  görünmüyor. Bir sonraki video da 6 saatte 100'ün altında kalırsa 14.4 başlar.
- "Sınav notu" videosu Metricool'da "yayınlandı" görünürken YouTube'da "Gizli / Yüklendi" kaldı (14.1.2 kontrolü).

### 14.3 48 saat kontrolü [DEĞİŞTİ: eşikler ve paylaşım eklendi]

| Metrik | Eşik | Hedef | Altındaysa |
|---|---|---|---|
| İzlemeye devam eden (YT) | %70 | %75 | Sorun açılışta; sonraki videoda ilk kare değişir |
| Ortalama izlenen kısım (YT) | %50 | %65+ | Sorun ortada; balonlar kısalır, süre 24 sn altına iner. Veri (13.12): %60–65 → 2–5 bin; %48 → 3–4 bin; %38–44 → 1–2 bin; %14–23 → 400–1.100 |
| Paylaşım / 1.000 izlenme | 2 | 10+ | Paylaşım kapısı zayıf; sonraki konuda "kime gönderilir" daha somut |
| Yorum / 1.000 izlenme | 1 | 5+ | Tartışma sorusu zayıf; taraf seçtiren soruya geç |
| Abone / 1.000 izlenme | 2 | 5+ | Karakter tanınmıyor; Annem ❤️ oranını artır |
| Görüntüleme | 2.000 | 10.000+ | O dünya bir süre bırakılır; 10.000'i geçen dünya 14 gün sonra yeni çatışmayla işlenir |

Beğeni oranı izlenir ama karar verdirmez (bu formatta rakiplerde bile %0,2–1).
Kontrol yalnızca 48 saati dolan videolar için yapılır; ilk saatlerin verisi tek başına kural değiştirmez.
Zayıf başlayan video silinmez, yeniden yüklenmez (bazı videolar 3 gün sonra izlenmesini ikiye katladı).

### 14.4 Yükleme yolu testi [KORUNDU, güncellendi]

1. Numarasız başlıkla Metricool'dan çıkan videolar 6 saatte yine 100'ün altında kalırsa kanal sahibine sorulur:
   YouTube videoları bir hafta Studio'dan elle (ya da Studio'nun kendi zamanlamasıyla) yüklenir, Instagram ve TikTok
   Metricool'da kalır.
2. İki yolun 6 saat ve 48 saat sonuçları karşılaştırılır; sonuç bu bölüme ve hata kaydına yazılır.

### 14.5 Haftalık rapor [YENİ]

Her pazar kanal sahibine 10 satırı geçmeyen rapor:
- Haftanın en iyi ve en kötü 2 videosu (üç platform), sebebiyle birer cümle.
- Paylaşım/1.000 ve yorum/1.000 ortalaması, geçen haftayla karşılaştırma.
- Abone değişimi.
- Dağıtım sorunu yaşanan video var mı.
- Gelecek hafta için değişiklik önerisi (en fazla 2).

---

## 15. Kanal sayfası (bir kerelik işler, kanal sahibinin onayıyla) [YENİ]

Bu işler kanal sahibinin hesabında yapılır; ajan önerir, kanal sahibi onaylar ya da kendisi yapar.

1. Kanal açıklaması formatı söylesin. Öneri: "Annem, babam, aile grubu, veli grubu… Herkesin telefonundaki o
   sohbetler. Her gün 12:30 ve 20:30'da yeni bir mesajlaşma. 📱😂"
2. Profil fotoğrafı ve banner: Annem ❤️ avatarı ve telefon. İzleyici kanalı açınca formatı bir bakışta anlamalı.
3. Format dışı videolar (Gecikmiş Mektuplar, Son Sefer) kanalın Shorts sekmesinin başında durmasın; kanal sahibi
   bunları gizlemeye ya da ayrı kanala taşımaya karar verebilir. (Silme önerilmez; karar kanal sahibinindir.)
4. "Annem dosyaları", "Aile grubu", "Babam" oynatma listeleri açılır; yeni videolar ilgili listeye eklenir.

---

## 16. Yasaklar

Her biri kanalda yaşanmış ya da veride görülmüş bir hatadır.

| Yapma | Neden |
|---|---|
| Boş ya da sıradan sohbet ekranıyla açmak | İzleyicilerin %44'ü izlemeden geçti |
| İlk espriyi 5. saniyeden sonraya bırakmak [DEĞİŞTİ] | Ortalama izlenen kısım %48–65 |
| Esprinin ardından kapanış kartı ya da bekleme | Son 2–3 saniyede izleyici yarıya iniyor |
| 30 saniyeyi geçen video | 30 sn'lik videolar ortalama 14–19 sn izlendi |
| 8 kelimeden uzun balon (ilk grup önerisi hariç) [YENİ] | Okuma yükü; rakiplerde balon 1–8 kelime |
| Her videoda yeni sabit karakter | Geri dönen izleyici yok |
| Karakteri yalnızca özel isimle göstermek [YENİ] | İzleyici "ev sahibi"ni tanır, "Kemal Bey"i tanımaz |
| Kanala sohbet ekranı ve Kısacası Sahne (3.4) dışında format yüklemek [YENİ] | Kimlik karışıklığı; Son Sefer YouTube'da 24 izlenme |
| "Kime gönderilir" ve "hangi taraf" sorusu olmadan konu [DEĞİŞTİ] | 44 videoda 3 paylaşım |
| Açıklama alanına görsel/kapak tarifi | Yayındaki bir videoda bu hata var |
| Aynı hikâyeyi yeniden yüklemek | "37 yıl" 3 kez yüklendi; özgün olmayan içerik riski |
| Aynı esprili konuyu 14 günden önce tekrar işlemek [YENİ] | Referans: tekrar 730 binden 14 bine düşürdü |
| Gerçek kişilere ait viral ses kaydı | Hak talebi ve "yeniden kullanılan içerik" riski |
| Günde 3'ten fazla video, aynı saate iki video, gece video | Aynı saatte iki video ve gece yüklenen videolar 1–20 izlenmede kaldı |
| Başlığa seri adı ve numara | Numaralı 4 video 2–1.052 izlenme |
| 45 karakterden uzun başlık [DEĞİŞTİ] | Telefonda kesiliyor |
| Hazırlık satırı (selam, açıklama, "tamam", "anladım") | İzleyicinin yarısı ortada gidiyor |
| Tek esprili, sonu tahmin edilen hikâye | Babam 2: %21 izlenme, 0 beğeni |
| Yayınlanmış hikâyeyi başka karakterle yeniden önermek | "Kira +1000" eski videonun tekrarıydı |
| Kurulu gönderiyi teslim belgesine bakmadan "düzeltmek" | "Rutubet" yorumu yanlış sanılıp değiştirildi |
| Videoyu "Gizli" ya da "Yüklendi" durumunda bırakmak | "Sınav notu" Gizli kaldı, 1 izlenme |
| Planı kontrol etmeden güne başlamak, saati sessizce boş bırakmak | 10 Aralık'ta iki YouTube saati boş geçti |
| 6 saat kontrolü yapmadan sonraki videoyu aynı yolla yüklemek | 11 Aralık videoları 2 ve 7 izlenmede kaldı |
| Tek veriyle teşhis koymak | "Sorun ilk saniyede" teşhisi Studio verisiyle çürüdü |
| Siyasi, dini ya da bir grubu aşağılayan espri [YENİ] | Aile kitlesini böler, yorumları zehirler |
| Kanal adına ajanın yorum yazması [YENİ] | Kanal sahibinin sesi; onaysız yazılmaz |

---

## 17. Hata kaydı ve alınan dersler

Yeni senaryo ve video üretilirken bu tablo baştan sona okunur. Yeni hata yapıldığında aynı gün buraya eklenir ve
bir kurala bağlanır.

| # | Hata | Sonucu | Kural |
|---|---|---|---|
| 1 | Başlığa seri adı ve numara | Son 4 video 2–1.052 izlenme | 6.2.6, 12.1.4 |
| 2 | Espriye hazırlık yapan satırlar | Ort. izlenen %48 | 8.2, 8.4 |
| 3 | Tek esprili, sonu tahmin edilen hikâye (pil bitmiş) | Babam 2: %21 izlenme, 0 beğeni | 8.3, 9.3 |
| 4 | 30–35 saniyelik videolar | Ortalama 14–19 sn izleniyor | 11.3 süre |
| 5 | Paylaşılacak an "kime" sorusu olmadan yazıldı | Paylaşım ~0 | 4.2 |
| 6 | Altı karakter eşit dağıtıldı | Abone oranı %0,06 | 6.2.3 |
| 7 | Yayınlanmış hikâye yeniden önerildi (kira +1000) | İş boşa gitti | 4.4 |
| 8 | Yayınlanmış videolar için kapak promptu yazıldı | Zaman boşa gitti | 12.5.1 |
| 9 | Doğru sabit yorum "yanlış" sanılıp değiştirildi (rutubet) | Geri alındı | 12.3.3 |
| 10 | Başlık 60 karakteri aştı, biri esprinin sonunu verdi | Teslimden önce düzeltildi | 12.1 |
| 11 | Etiket karakter sayısı yanlış hesaplandı | Düzeltildi | Sayılar script ile ölçülür |
| 12 | Senaryo seslendirmeden sonra 38 sn çıktı | Yeniden yazıldı | 11.3 süre |
| 13 | 10 Aralık'ın iki YouTube saati boş; 12 Aralık 20:30 kurulmadı | Kanal 1 gün videosuz | 13.1.4 |
| 14 | Oturum kopmasıyla düşen gönderiler fark edilmedi | Doğrulamayla yakalandı | 13.3.3 |
| 15 | Video "Gizli" kaldı | 1 izlenme | 14.1.2 |
| 16 | Gece, sabah erken ve aynı anda iki video | 11 video 1–16 izlenme | 13.1.1 |
| 17 | Aynı hikâye üç kez yüklendi ("37 yıl") | 284–1.501 izlenme | 4.4 |
| 18 | Teşhis tek veriyle konuldu ("sorun ilk saniyede") | Studio açılışın iyi olduğunu gösterdi | Karar Studio verisiyle verilir |
| 19 | [YENİ] YouTube'da <20 kalan videolar "zayıf içerik" sanıldı | Aynı videolar Instagram'da 1.000–4.270 aldı | 14.2.3 |
| 20 | [YENİ] Kanala üç ayrı format yüklendi (komedi, duygusal, gerilim) | Kimlik yok, abone yok | 3.1 |
| 21 | [YENİ] Kanal açıklaması içerikle uyuşmuyor ("güncel konular") | Kanalı açan izleyici formatı anlamıyor | 15.1 |
| 22 | [YENİ] Günde 4–6 video yüklendi (2–5 Aralık) | Videolar birbirinin kitlesini yedi | 13.1.1 |
| 23 | [YENİ] "Gölge" videosu eski kitapta zayıf örnek yazıldı | Instagram'da kanalın en iyisiydi | 4.1 |

| 24 | [YENİ 13.12] "Günde 4–6 video birbirini yiyor" teşhisiyle günde 2'ye inildi | Dağıtılmama oranı ~%30'da kaldı, günlük toplam izlenme düştü | 13.1.1 |
| 25 | [YENİ 13.12] Ortalama izlenen kısım hedefi %75–90 yazıldı, veriyle karşılaştırılmadı | Kanalın en iyi videoları %48–65'te; gerçekçi hedef %50+ | 14.3 |

**Sayılar elle değil script ile ölçülür.** Başlık uzunluğu, balon kelime sayısı, etiket karakter sayısı ve video
süresi teslimden önce komutla ölçülür; teslim belgesine ölçülen sayı yazılır.

---

## 18. Doğrulanması gerekenler (kanal sahibine açık sorular) [YENİ]

1. ~~YouTube'da 20'nin altında kalan 11 videonun Studio'daki trafik kaynağı ve kısıtlama durumu (14.2.3).~~
   12 Aralık'ta cevaplandı: kısıtlama yok, akış denemesi yapılmadı (bkz. 14.2 "Studio verileri").
2. ~~Kanal etiketinin tıklanabilir yazımı.~~ 17 Aralık'ta cevaplandı: @kisacasitv.
3. Gecikmiş Mektuplar ve Son Sefer'in geleceği: ayrı kanal mı, bırakılsın mı, gizlensin mi (3.1, 15.3).
4. Filigran ve büyük yazı değişikliği video şablonunda uygulanabiliyor mu (10.2, 10.5).
5. TikTok'ta For You trafiği Metricool'da boş geliyor; TikTok uygulamasındaki video analitiğinden "Senin İçin"
   payına bakılması (TikTok en zayıf platform: 3–806 izlenme).
