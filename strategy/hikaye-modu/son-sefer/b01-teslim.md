# Son Sefer — Bölüm 1 teslim belgesi

Kural kitabı: `strategy/hikaye-modu/KURAL-KITABI.md` (onaylı, 08.12.2026), bölüm 13 şablonu.

## 1. Seri, bölüm, dal, oy sonucu
Son Sefer, Bölüm 1. Ortak gövde (ilk bölüm, önceki oy yok).

## 2. Özet ve ikilem
Gece dolmuşunun son yolcusu, Nevzat'ın adını bilerek iner ve titreşen bir çanta bırakır; çantaya gelen mesaj
"açma, polise gidersen 1999'u herkes öğrenir" der.
İkilem: **AÇ** mı, **KARAKOL** mu? Yedek dal (kararsızlıkta): **AÇ** (Bölüm 2A).

## 3. İlk kare
k01: arka koltuktan dolmuşun içi, ön planda unutulmuş kahverengi çanta, dikiz aynasında Nevzat'ın gözleri.
Ekranda: "SON YOLCU İNDİ. ÇANTASI İNMEDİ." (6 kelimeden az).

## 4. Kare listesi (saniye)
| Kare | Saniye | Referanslar | Ses |
|---|---|---|---|
| k01 | 0.0–2.9 | ['dikiz-aynasi', 'dolmus-ic', 'canta'] | Nevzat: "Son yolcu indi. Çantası inmedi." |
| k02 | 2.9–7.5 | ['dolmus-dis'] | Nevzat: "Yirmi altı yıldır bu hattayım. Gece ikiden sonra kimse binmez." |
| k03 | 7.5–10.7 | ['dolmus-ic', 'gri-paltolu'] | Nevzat: "O gece biri bindi." / Gri Paltolu: "Son durak." |
| k04 | 10.7–17.2 | ['dolmus-ic', 'gri-paltolu', 'nevzat'] | Nevzat: "Parayı uzatırken adımı söyledi." / Gri Paltolu: "Sağ ol, Nevzat." / Nevzat: "Ben ona adımı hiç söylememiştim." |
| k05 | 17.2–19.8 | ['dikiz-aynasi', 'dolmus-ic', 'gri-paltolu'] | Nevzat: "Yüzünü göremedim. Ama sesi tanıdıktı." |
| k06 | 19.8–26.8 | ['nevzat', 'dolmus-ic'] | Remzi (telefon): "Nevzat, son sefer mi? Kapat gel, çay demledim." / Nevzat: "Geliyorum abi." |
| k07 | 26.8–30.3 | ['son-durak', 'gri-paltolu', 'dolmus-dis'] | Nevzat: "Son durakta indi. Arkasına bile bakmadı." |
| k08 | 30.3–33.1 | ['dikiz-aynasi', 'dolmus-ic', 'canta'] | Nevzat: "Aynaya baktım. Çantası oradaydı." |
| k09 | 33.1–37.8 | ['nevzat', 'son-durak', 'dolmus-dis'] | Nevzat: "Dışarı fırladım. Kimse yoktu. Ne ayak sesi, ne şemsiye." |
| k10 | 37.8–40.0 | ['canta', 'dolmus-ic'] | Nevzat: "Sonra çanta titredi." |
| k11 | 40.0–43.5 | ['nevzat', 'dolmus-ic', 'canta'] | Nevzat: "Çantayı açma. Sabaha kadar sende kalsın." |
| k12 | 43.5–52.2 | ['nevzat'] | Nevzat: "Polise gidersen, doksan dokuzu herkes öğrenir." / Nevzat: "Doksan dokuz. Bunu bilen tek kişi, yıllar önce kaybolmuştu." |
| k13 | 52.2–55.4 | ['dikiz-aynasi', 'dolmus-ic', 'canta'] | Nevzat: "Açayım mı, karakola mı götüreyim? Siz söyleyin." |
| kart | 55.4–60.0 | – | (ses yok) |

Efektler: yağmur (tüm bölüm), silecek, araç geçişi, kapı, bozuk para, telefon zili, su birikintisinde adım, durak
lambası, titreşim, iki bildirim sesi, vurgu, kartta sayfa çevirme ve vuruşlar. Hepsi CC0 ya da üretilmiş: kredi gerekmez.

## 5. Gemini promptları
`strategy/hikaye-modu/son-sefer/b01-gemini.txt` (Drive: "SON SEFER - Gemini promptlari"). Kareleri kanal sahibi
Gemini uygulamasında çizdi; 13 karenin hepsi mantık kontrolünden geçti (k06'da aynadaki yüz küçük bir açı hatası,
hızlı geçtiği için bırakıldı).

## 6. Seçim kartı ve yedek dal
Kart: "O gece Nevzat ne yapmalı?" / AÇ MI? / SEN KARAR VER! / KARAKOL MU? / "Yorumlara yaz. Çok yazılan olur."
Yedek dal: AÇ (Bölüm 2A).

## 7. Başlık, açıklama, sabit yorum, etiketler

Başlık seçenekleri (en fazla 60 karakter, cevabı vermiyor):
1. Son Sefer 1: Son yolcu indi, çantası inmedi  ← önerilen
2. Son Sefer 1: Gece ikide binen yolcu adımı biliyordu
3. Son Sefer 1: Çantayı açayım mı, karakola mı?

Açıklama:
```
Nevzat çantayı açsın mı, karakola mı götürsün? Yorumlara AÇ ya da KARAKOL yaz.
İlk yorumunuz sayılır, oylama Perşembe 10 Aralık 16:00'da kapanır. Çok yazılan seçenekle Son Sefer 2, Perşembe 20:30'da.
Karakterler ve olaylar kurgusaldır.

#SonSefer #SenKararVer #shorts
```

Sabit yorum:
```
Nevzat ne yapsın: AÇ mı, KARAKOL mu? Yorumlara yaz.
```

YouTube etiketleri (18 tane, 252 karakter):
```
son sefer, hikaye modu, sen karar ver, interaktif hikaye, dolmuş şoförü, gece dolmuşu, gizemli yolcu, unutulan çanta, gerilim hikayesi, kısa hikaye, çizgi roman, türkçe hikaye, istanbul gece, yağmurlu gece, karar senin, seçimli hikaye, kısacası, shorts
```

Yükleme ayarları: Shorts, "Çocuklar için yapılmadı". Görseller ve ses yapay zekâyla üretildi ama çizgi roman
tarzında, gerçek kişi ya da olay göstermiyor; YouTube'un "değiştirilmiş veya yapay içerik" bildirimi gerekmez.
Videoyu "Son Sefer" oynatma listesine ekle.

## 8. Kapak promptu (Gemini'de çiz)
```
Vertical 9:16 comic-book illustration, present-day (2026) rainy Istanbul night, same style and characters as the
attached reference sheets. CAMERA AND LOGIC: the camera sits on the back seat of a parked yellow 2020s Istanbul
dolmus minibus; in the foreground on the worn red seat beside the camera stands a closed old brown leather
briefcase with a red luggage tag; its outer pocket glows blue from a phone screen. Far ahead, the driver Nevzat
faces forward; only his eyes are visible in the rear-view mirror, looking back at the bag. Rain streaks on the
windows, orange street lights. Strong contrast, the bag lit brightest. Leave the top third calm and dark for a
title. No text, no letters anywhere in the image.
```
Ekle: nevzat, canta, dolmus-ic, dikiz-aynasi referans sayfaları.
Kontrol: kamera arka koltukta, çanta ön planda (aynada değil), Nevzat önüne bakıyor, gözleri aynada; resimde yazı yok.
Kapak yazısı (en fazla 5 kelime, ben üstüne eklerim): **ÇANTA KİMİN?**

## 9. Toplam süre
60,0 saniye (kart 55,4–60,0). Ses -14,2 LUFS.

## Yayın
Salı 08.12.2026, 20:30 (aynı gün 12:30 sohbet videosu olabilir; ikinci hikâye bölümü yok).
Oylama Perşembe 10.12.2026 16:00'da kapanır; sayım için yorumların ekran görüntülerini gönder.

## Kontrol listesi
- [x] Süre 50–65 saniye (60 s).
- [x] İlk kare 6 kelimeden az.
- [x] Kareler referanslarla çizildi; karelerde yazı yok.
- [x] Her kare mantık kontrolünden geçti (3.8).
- [x] Dönem ve meslek gerçekliği (2.6): telefon, güncel TL, telsiz yok.
- [x] İmza karesi var (k01, k08, k13).
- [x] İki seçenek makul, tek kelimelik ve farklı.
- [x] İki dal ve yedek dal yazıldı (BOLUM-PLANI.md).
- [x] Video seçim kartında bitiyor.
