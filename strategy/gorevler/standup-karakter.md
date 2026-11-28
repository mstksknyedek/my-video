# Görev: Stand-up karakterleri "Derya" ve "Barış" + sahne seti

Ajan: `kanal-karakter-animasyon`. Proje: /home/user/my-video (Remotion). Kanal sahibi (28.11.2026) stand-up formatı için sahneye uygun, İNSAN ve İKİ AYRI karakter istedi: bir kadın, bir erkek. Espriye ve anlatan kişinin bakış açısına göre hangisi uygunsa o sahneye çıkacak. Format: karakterimiz sahnede mikrofonla kısa, ÖZGÜN monologlar yapar (başkasının esprisi/sesi/tarzı yok).

## Karakterler (çalışma adları; ileride değişebilir)
- **Derya**: 28-32 yaş civarı kadın amatör stand-up komedyeni. Enerjik, ifadeleri geniş, kendi esprisine ilk gülen tip.
- **Barış**: 30-35 yaş civarı erkek amatör stand-up komedyeni. Daha kuru, deadpan, omuz silkmeli.
- ÖZGÜN olmalılar: hiçbir gerçek komedyene, ünlüye ya da tanınan bir çizgi film karakterine benzemesin (karikatür yok, gerçek kişi yok). Gündelik, sevimli, sade çizim.
- Kanalın diğer insanlarından (Nermin Teyze: 60'larında, topuz, gözlük, mavi hırka; Anne: 50'lerinde, kısa dalgalı saç, kırmızı önlük) siluet, yaş ve renkle AYIRT EDİLEBİLİR olmalılar: genç yetişkinler; Derya için kıvırcık ya da omuz hizası dağınık saç + denim ya da sarı ceket gibi bir üst; Barış için kısa saç, hafif sakal ya da gözlüksüz yüz, gömlek/kazak. Palet: kanal renkleri (kırmızı #E51C0F, sarı #F7C600, mavi #1E3FAE, krem #F3EBDD) + doğal ten/saç tonları.
- Çeşitlilik: stereotip yok; kadın karakter "kadın esprileri", erkek karakter "erkek esprileri" diye sınırlanmaz. Hangisinin çıkacağını konuyu yaşayan kişinin bakışı belirler. Bunu rehbere yaz.
- Stil: aynı kurallar (#111111 8 px kontur, düz renkler, useCurrentFrame ile göz kırpma/nefes, CSS animasyonu yok); ortak `src/kisacasi/karakterler/animasyon.ts` ve `Agiz.tsx` kullan. Tekrarı azaltmak için ortak bir gövde/el/mikrofon parçası çıkarabilirsin; iki karakterin tasarımı ayrı olsun.
- Props (ikisi için aynı): `size`, `ifade` ("kendinden-emin" | "saskin" | "sinirli" | "ciddi" (deadpan, kahkaha bekliyor) | "kahkaha" (kendi esprisine gülüyor)), `konusuyor`, `mikrofon` ("elde" | "agizda" | "standda"), `omuzSilk`, `yuru` (sahnede volta), `yon`, `kirpmaGecikmesi`.
- Dosyalar: `src/kisacasi/karakterler/Derya.tsx`, `Baris.tsx` (dosya adında Türkçe karakter yok).

## Sahne seti
**KURAL (kanal sahibi, 28.11.2026): stand-up ortamı TÜM videolarda AYNI olacak.** Aynı kulüp: aynı tuğla duvar, aynı neon yazı, aynı mikrofon sehpası, tabure, su bardağı ve seyirci. Sahne, kanalın bir mekân/marka öğesi gibi tasarlanır ve TEK bileşenden gelir. Videolar arasındaki çeşitlilik yalnızca şunlardan gelir: kamera yakınlığı (`kadraj`: "genis" | "orta" | "yakin", yavaş zoom), spot ışığı oynaması, seyircinin tepkisi (`kahkaha` 0-1) ve konuşan karakter. Duvarı/renkleri video başına değiştirme.
- `src/kisacasi/StandupSahnesi.tsx`: 1080x1920 dikey stand-up kulübü sahnesi: tuğla duvar, spot ışığı (yumuşak koni), mikrofon sehpası, tabure ve su bardağı, duvarda uydurma neon yazı (gerçek bir kulüp/marka adı YOK; "KISACASI SAHNE" gibi), altta seyirci silüetleri (kadın/erkek, yaş karışık; `kahkaha` 0-1 prop'u ile zıplama). Karakter ekranın orta-üst bölümüne tam boy sığsın; altyazı alanı (y≈1250-1430) ve LogoBadge (sol üst) boş kalsın; önemli içerik x 80-940, y 100-1450 içinde.
- `StandupSahnesi` props: `kadraj`, `kahkaha`, `spot` (isteğe bağlı), `children` (sahnedeki karakterler). Karakterlerin ayakları sahne zeminine oturur.
- Önizleme: `src/kisacasi/StandupOnizleme.tsx`, 8 sn (240 kare): önce Derya sahneye girer, mikrofonu alır, konuşur, ciddi bekler, kahkaha atar; sonra aynı sahnede Barış deadpan bir an yaşar. `src/Root.tsx`'e `<Folder name="Kisacasi">` içine `<Composition id="StandupOnizleme" ...>` ekle (literal durationInFrames, sadece kendi satırın).

## Doğrulama
`npx tsc --noEmit`, `npx eslint src` temiz. Kareleri `npx remotion still StandupOnizleme <dosya> --frame=<n> --scale=0.5 --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell` ile /tmp/claude-0/-home-user-my-video/d39c80bb-173c-5664-b056-862f269c89f4/scratchpad/standup/ altına al, Read ile incele, sorunları düzelt (5 ifade ayırt edilebilmeli, iki karakter birbirinden ve Nermin/Anne'den ayırt edilebilmeli).

## Rehber
`strategy/bilgi/karakterler.md` dosyasına "Derya" ve "Barış" bölümleri ekle (görünüş, renkler, ifadeler, hareketler, ses tonu: Derya canlı ve hızlı genç kadın sesi; Barış kuru, ölçülü genç erkek sesi; seçim kuralı).

git commit YAPMA. Rapor: dosyalar, ifade tablosu, sapmalar, 3-4 temsilci kare yolu.
