import type { Hikaye } from "./SohbetSahnesi";

// "Yazıyor..." playlist: one entry per video. Each story is written by us from scratch
// (themes may come from the agenda; never copy another channel's script).
// Voices: scripts/tts.py strategy/senaryolar/<file>.json <sesKlasoru>

export const Y01BirTaneEkmek: Hikaye = {
  kisiAdi: "Canımın İçi",
  kisiFoto: "brand/avatar-evli-cift.png",
  ben: "sohbet-erkek",
  sesKlasoru: "y01-bir-tane-ekmek",
  saat: "14:38",
  satirlar: [
    { kim: "sohbet-erkek", metin: "Marketten bir şey ister misin?" },
    { kim: "sohbet-kadin", metin: "Sadece ekmek al aşkım." },
    { kim: "sohbet-erkek", metin: "Tamam, aldım. Kasadayım." },
    { kim: "sohbet-kadin", metin: "Sepetin fotoğrafını at bakalım." },
    { kim: "sohbet-erkek", metin: "Niye ki?" },
    { kim: "sohbet-kadin", metin: "At at." },
    { kim: "sohbet-erkek", metin: "Ekmek, cips, kola, bir de mangal.", bekle: 0.6, efekt: { dosya: "riser.mp3", gecikme: -2, ses: 0.35 } },
    { kim: "sohbet-kadin", metin: "Mangal mı?!", sars: true, efekt: { dosya: "hit.mp3", ses: 0.55 } },
    { kim: "sohbet-erkek", metin: "Üç al iki öde vardı, kaçırmak olmazdı." },
    { kim: "sohbet-kadin", metin: "Üç mangal mı aldın?" },
    { kim: "sohbet-erkek", metin: "Biri sana aşkım. Hediye.", efekt: { dosya: "success.wav", gecikme: 1.2, ses: 0.4 } },
    { kim: "sohbet-kadin", metin: "Ekmek nerede?", sars: true, efekt: { dosya: "logo-hit.wav", ses: 0.5 } },
    { kim: "sohbet-erkek", metin: "Bir dakika, geri dönüyorum.", bekle: 1, efekt: { dosya: "whoosh.mp3", gecikme: 1.6, ses: 0.5 } },
  ],
};

// Theme only: "asking the brother-in-law for his car". Plot, jokes and ending are ours.
export const Y02EnistedenAraba: Hikaye = {
  kisiAdi: "Enişte",
  kisiFoto: "brand/avatar/eniste.png",
  ben: "sohbet-genc",
  sesKlasoru: "y02-enisteden-araba",
  saat: "21:12",
  satirlar: [
    { kim: "sohbet-genc", metin: "Enişteciğim, nasılsın? Çok özledim seni." },
    { kim: "sohbet-eniste", metin: "Ne istiyorsun?" },
    { kim: "sohbet-genc", metin: "Hiçbir şey ya, öyle hal hatır soruyorum." },
    { kim: "sohbet-eniste", metin: "Üç yıldır hal hatır sormadın. Ne istiyorsun?", sars: true, efekt: { dosya: "logo-hit.wav", ses: 0.45 } },
    { kim: "sohbet-genc", metin: "Cumartesi arabanı alabilir miyim?" },
    { kim: "sohbet-eniste", metin: "Olur. Bir şartla." },
    { kim: "sohbet-genc", metin: "Tabii, ne şartı?", efekt: { dosya: "riser.mp3", gecikme: 0.6, ses: 0.3 } },
    { kim: "sohbet-eniste", metin: "Ben de geliyorum.", bekle: 0.8, efekt: { dosya: "hit.mp3", ses: 0.55 } },
    { kim: "sohbet-genc", metin: "Enişte, kız arkadaşımla buluşacağım." },
    { kim: "sohbet-eniste", metin: "Tamam, ben arkada otururum. Sesim çıkmaz." },
    { kim: "sohbet-genc", metin: "Olmaz enişte!", sars: true },
    { kim: "sohbet-eniste", metin: "O zaman araba da olmaz." },
    { kim: "sohbet-genc", metin: "Peki... Ama sadece arka koltuk.", bekle: 1 },
    { kim: "sohbet-eniste", metin: "Teyzen de geliyor. Börek yaptı.", sars: true, efekt: { dosya: "success.wav", gecikme: 1.4, ses: 0.4 } },
  ],
};
