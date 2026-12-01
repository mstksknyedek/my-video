# Son Bir El · Bölüm 1: Gözcü Fikret

Dikey 9:16, ~42 sn. Şenler Kıraathanesi, akşamüstü. Masa düzeni ve taş kuralları: `son-bir-el` skill'i.

**Konu:** Seyirci Fikret, oyuncuların arkasında dolaşıp Cengiz'e gizli işaretler veriyor (burnunu kaşır,
kulağını çeker, iki kez öksürür). Cengiz her işarette başını sallıyor. Nihat fark edip patlıyor. Cengiz
itiraf ediyor: "Veriyor. Ama hep yanlış veriyor, üç eldir kaybediyorum." Fikret alınıyor: "Ben Nihat'a
veriyordum!" Herkes kavga ederken sessiz Volkan ıstakasını açıyor: "Okey." Sonra kameraya döner ve
seyirciye sorar.

**Seyirciye soru (son 3 sn, Volkan kameraya bakar):** "Sizin masanızda da bir Fikret var mı? Yorumlara yazın."
Ekranda: "SİZİN MASADA FİKRET KİM? 👇" Yorum ve arkadaş etiketleme getirmesi için.

## Replikler (Gemini-TTS, tek parça çok konuşmacılı)

Üslup tarifi (prompt): *İstanbul'da bir kıraathane, akşamüstü. Dört arkadaş okey oynuyor, samimi, gündelik,
birbirinin sözünü kesen doğal Türkçe. Nihat iri, kalın sesli, şüpheci ve patlamaya hazır. Fikret yaşlı,
kurnaz, masum rolü yapan. Cengiz az konuşur, kuru ve sakin. Volkan genç, kendinden emin, sonda kameraya
göz kırparak konuşur.*

| # | Kim | Replik | Ton |
|---|---|---|---|
| 1 | Nihat | Fikret... Kulağın mı kaşınıyor senin? | yavaş, gözleri kısık |
| 2 | Fikret | Hava soğuk, Nihatçım. Üşüttüm herhalde. | masum, öksürüklü |
| 3 | Nihat | Hava soğuk... Soba yanıyor be adam! | sabırsız, sesi yükselir |
| 4 | Nihat | Cengiz'e işaret veriyorsun sen! | patlar, masaya vurur |
| 5 | Fikret | Ne işareti? Ben seyirciyim, karışmam. | alınmış, eller havada |
| 6 | Cengiz | Veriyor. | sakin, başını kaldırmadan |
| 7 | Cengiz | Ama hep yanlış veriyor. Üç eldir kaybediyorum. | kuru, bıkkın |
| 8 | Fikret | Ben Nihat'a veriyordum! | gücenmiş, şaşkın |
| 9 | Nihat | ...Bana mı? | şaşkın, alçak sesle |
| 10 | Volkan | Okey. | sakin, gülümseyerek |
| 11 | Volkan | Sizin masanızda da bir Fikret var mı? Yorumlara yazın. | kameraya, göz kırpar |

## Çekim planı ve gereken pozlar

Her plan 2-3 poz görseliyle anlatılır; pozlar arasında 6-8 karelik yumuşak geçiş (ya da hızlı kesme) ve
kamera kayması olur. Toplam 20 görsel. İstemler İngilizce (görsel modelleri daha iyi anlıyor). Her istemin
başına `istemler/ortak-stil.txt` eklenir. Referans görselleri: tepeden plan, `uretim/01-genis-secilen.png`
ve plandaki karakterlerin "Ön ve yan" çizimleri.

| Sn | Plan | Pozlar (dosya adı) |
|---|---|---|
| 0-4 | **1. Geniş, oyun sürüyor.** Başlık. Fikret Serkan'ın arkasında taburede. | `b1-01` geniş, herkes taşlarına bakıyor, Fikret Serkan'ın omzunun üstünden ıstakaya bakıyor · `b1-02` aynı açı, Fikret ayağa kalkmış, tabureden doğruluyor |
| 4-9 | **2. Fikret Volkan'ın arkasında.** Volkan'ın taşlarına göz atar, sonra Cengiz'e bakıp burnunu iki kez kaşır. | `b1-03` orta plan: Fikret Volkan'ın arkasında eğilmiş, ıstakaya bakıyor · `b1-04` aynı, Fikret Cengiz'e bakıp işaret parmağıyla burnunu kaşıyor, kaşları anlamlı |
| 9-11 | **3. Cengiz yakın.** Hafifçe başını sallar, bir taş atar. | `b1-05` Cengiz yakın, gözleri Fikret'e kayık, belli belirsiz baş sallama · `b1-06` Cengiz taş atarken, yüzü ifadesiz |
| 11-15 | **4. Montaj: işaretler.** Fikret Nihat'ın arkasında kulağını çeker; Serkan'ın arkasında iki kez öksürür. Her işarette Cengiz başını sallar (5. pozu tekrar kullan). | `b1-07` Fikret Nihat'ın arkasında, kulak memesini çekiyor · `b1-08` Fikret Serkan'ın arkasında, yumruğunu ağzına götürüp öksürüyor |
| 15-21 | **5. Nihat fark eder.** Istakayı yavaşça indirir, gözlerini kısar. Replik 1-3. Fikret masum. | `b1-09` Nihat yakın, gözler kısık, Fikret'e yan bakış · `b1-10` Fikret yakın, masum gülümseme, elini kulağından çekiyor · `b1-11` Nihat sobayı işaret ediyor, sinirli |
| 21-26 | **6. Nihat patlar.** Masaya vurur. Replik 4-5. | `b1-12` Nihat ayağa yarı kalkmış, eli masada, taşlar sıçramış · `b1-13` Fikret elleri havada, "ben mi?" yüzü |
| 26-32 | **7. Cengiz itiraf eder.** Başını kaldırmadan. Replik 6-7. Masa donar. | `b1-14` Cengiz yakın, gözleri ıstakada, kuru ifade · `b1-15` geniş, herkes Cengiz'e dönmüş, donmuş |
| 32-37 | **8. Ters köşe.** Replik 8-9. | `b1-16` Fikret gücenmiş, Nihat'ı işaret ediyor · `b1-17` Nihat yakın, şaşkın, ağzı açık, gözlüğü alnından düşmüş |
| 37-42 | **9. Volkan kazanır ve seyirciye sorar.** Replik 10-11. | `b1-18` Volkan ıstakasını açıyor, sakin gülümseme, diğerleri arka planda kavgada · `b1-19` Volkan kameraya dönmüş, göz kırpıyor, parmağıyla aşağıyı (yorumları) gösteriyor · `b1-20` son kare için Volkan'ın yakın kahkahası (döngü için) |

## Poz istemleri (İngilizce, görsel aracına yapıştır)

Ortak: *Vertical 9:16. Same stylised 3D animated-film look, faces, hair and clothes as the attached
character sheets; the kıraathane and table exactly as in the attached wide shot (teal lower wall, stove on
the left, window with Istanbul street, green felt square table, chairs in the middle of each side, small
side tables at the corners). Warm late-afternoon light. No text.*

- **b1-01** Wide shot from behind the bottom-left corner: four men play okey; thin grey-haired Fikret on a low
  stool right behind the curly-haired man in the mustard jacket, peering over his shoulder at his tiles.
- **b1-02** Same framing, Fikret rising from the stool, hands on his knees, eyes already on the young man in
  the denim jacket.
- **b1-03** Medium shot: Fikret bent behind the young curly man in the denim jacket, peeking at his rack.
- **b1-04** Same, Fikret straightens, looks across the table and scratches the side of his nose with one
  finger, eyebrows raised meaningfully.
- **b1-05** Close-up: the lanky man in the olive shirt, eyes sliding sideways, the faintest nod.
- **b1-06** Close-up: the lanky man drops a tile on the felt with a blank poker face.
- **b1-07** Medium: Fikret behind the heavy mustached man in the navy vest, tugging his own earlobe, looking
  across.
- **b1-08** Medium: Fikret behind the man in the mustard jacket, fist at his mouth, coughing theatrically.
- **b1-09** Close-up: the heavy mustached man lowers his rack slowly, eyes narrowed, side-eye towards Fikret.
- **b1-10** Close-up: Fikret, innocent little smile, pulling his hand away from his ear.
- **b1-11** Medium: the heavy man points angrily at the burning wood stove.
- **b1-12** Medium: the heavy man half-rises, palm slammed on the table, tiles jumping.
- **b1-13** Medium: Fikret with both hands up, wide eyes, "who, me?" face.
- **b1-14** Close-up: the lanky man, eyes on his rack, dry deadpan expression, speaking.
- **b1-15** Wide: everyone frozen, all heads turned to the lanky man.
- **b1-16** Medium: Fikret offended, pointing at the heavy mustached man.
- **b1-17** Close-up: the heavy man stunned, mouth open, his glasses slipping off his forehead.
- **b1-18** Medium: the young man in the denim jacket calmly lays his rack flat to show a winning hand,
  little smile; the others still arguing, blurred behind him.
- **b1-19** Close-up: the young man turns to camera, winks, points down with his index finger.
- **b1-20** Close-up: the young man laughing.

Ücretsiz üretim: Seedream'i ücretsiz kredilerle Dreamina'da (ya da CapCut'ta) kullanabilirsin; Kling'in
kendi görsel modeli de birden çok referans görsel kabul ediyor. Her istemde ilgili karakter çizimini ve
geniş planı referans olarak yükle. İnen görselleri `b1-01.png` ... adlarıyla sohbete yükle.
