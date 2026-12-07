# Bluetooth Pil Paneli

Windows'ta bagli Bluetooth cihazlarin pil yuzdesini ekranin sag alt kosesinde kucuk bir panelde gosterir.

## Kurulum
1. Bu klasoru bilgisayarina indir (klasorun tamami: `PilPaneli.ps1`, `Kur.bat`, `Kaldir.bat`).
2. `Kur.bat` dosyasina cift tikla. Panel hemen acilir ve bilgisayar her acildiginda kendiliginden baslar.

## Kullanim
- Panel 20 saniyede bir yenilenir. Surukleyerek tasiyabilirsin.
- Sag tik veya sistem tepsisi simgesi: gizle/goster, simdi yenile, kapat.
- Pil %20'nin altina inince bildirim gelir (ayar: `PilPaneli.ps1` icinde `$UyariYuzdesi`).

## Kaldirma
`Kaldir.bat` calistir, calisan paneli tepsiden "Kapat" ile kapat, klasoru sil.

## Sinirlar
- Windows pil yuzdesini yalnizca bu bilgiyi paylasan cihazlar icin verir. Paylasmayan cihazda "pil bilgisi yok" yazar.
- USB alicili (2.4 GHz) cihazlar Bluetooth degildir, bu surumde gorunmez.
