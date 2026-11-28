# Görev: Stand-up karakteri "Cırcır Cemil" ve sahne seti

Ajan: `kanal-karakter-animasyon`. Proje: /home/user/my-video (Remotion). Kanal sahibi (28.11.2026) stand-up formatı için sahneye uygun YENİ, ayrı bir karakter istedi. Format B: bizim karakterimiz sahnede mikrofonla kısa, ÖZGÜN monologlar yapacak (başkasının esprisi/ses/tarzı yok).

## Karakter
- **Cırcır Cemil**: bir cırcır böceği (çekirge/cırcır böceği; uzun ince antenler, güçlü arka bacaklar). Güvenle sahneye çıkan, hafif kendini beğenmiş ama sevimli bir stand-up komedyeni.
- ÖZGÜN olmalı: "Jiminy Cricket" ya da başka tanınan bir çizgi film karakterine benzememeli (silindir şapka, şemsiye, takım elbise ve beyaz eldiven YOK). Önerilen: omuzları dik, hafif dağınık antenler, kısa bir ceket ya da kapüşonlu üst; kanal paletinden (kırmızı #E51C0F, sarı #F7C600, mavi #1E3FAE, krem #F3EBDD) ama diğer karakterlerden (Kazım kırmızı karınca, Uğur Hoca kırmızı uğur böceği, Nermin mavi hırka, Hamdi Bey kahverengi hamamböceği) siluet ve renkle AYIRT EDİLEBİLİR olmalı (ör. canlı bir yeşil gövde + sarı ceket).
- Stil: aynı kurallar (#111111 8 px kontur, düz renkler, useCurrentFrame ile göz kırpma/nefes, CSS animasyonu yok); ortak `src/kisacasi/karakterler/animasyon.ts` ve `Agiz.tsx` kullan.
- Props (isteğe bağlı olanlar dahil): `size`, `ifade` ("kendinden-emin" | "saskin" | "sinirli" | "ciddi" (deadpan, kahkaha bekliyor) | "kahkaha" (kendi esprisine gülüyor)), `konusuyor`, `mikrofon` ("elde" | "agizda" | "standda"), `omuzSilk`, `yuru` (sahnede volta), `yon`, `kirpmaGecikmesi`.

## Sahne seti
- `src/kisacasi/StandupSahnesi.tsx`: 1080x1920 dikey stand-up kulübü sahnesi: tuğla duvar, spot ışığı (yumuşak koni), mikrofon sehpası, tabure ve su bardağı, duvarda uydurma neon yazı (gerçek bir kulüp/marka adı YOK; "KISACASI SAHNE" gibi), altta seyirci silüetleri (kadın/erkek, yaş karışık; `kahkaha` 0-1 prop'u ile zıplama). Karakter ekranın orta-üst bölümüne tam boy sığsın; altyazı alanı (y≈1250-1430) ve LogoBadge (sol üst) boş kalsın; önemli içerik x 80-940, y 100-1450 içinde.
- Önizleme: `src/kisacasi/CirirOnizleme.tsx`, 6 sn (180 kare): karakter sahneye girer, mikrofonu alır, "konuşur", ciddi bekler, kahkaha atar; ifade değişimleri. `src/Root.tsx`'e `<Folder name="Kisacasi">` içine `<Composition id="CirirOnizleme" ...>` ekle (literal durationInFrames, sadece kendi satırın).

## Doğrulama
`npx tsc --noEmit`, `npx eslint src` temiz. Kareleri `npx remotion still CirirOnizleme <dosya> --frame=<n> --scale=0.5 --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell` ile /tmp/claude-0/-home-user-my-video/d39c80bb-173c-5664-b056-862f269c89f4/scratchpad/cirir/ altına al, Read ile incele, sorunları düzelt (karakter 5 ifadede ayırt edilmeli).

## Rehber
`strategy/bilgi/karakterler.md` dosyasına "Cırcır Cemil" bölümü ekle (görünüş, renkler, ifadeler, hareketler, ses tonu: orta yaşlı, kendinden emin, hafif kuru bir erkek sesi).

git commit YAPMA. Rapor: dosyalar, ifade tablosu, sapmalar, 3-4 temsilci kare yolu.
