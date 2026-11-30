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
