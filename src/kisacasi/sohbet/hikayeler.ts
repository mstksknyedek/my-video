import type { Hikaye } from "./SohbetSahnesi";

// "Yazıyor..." playlist: one entry per video. Each story is written by us from scratch
// (themes may come from the agenda; never copy another channel's script).
// Voices: scripts/tts.py strategy/senaryolar/<file>.json <sesKlasoru>

export const Y01BirTaneEkmek: Hikaye = {
  kisiAdi: "Canımın İçi",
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
    { kim: "sohbet-erkek", metin: "Ekmek, cips, kola, bir de mangal.", bekle: 0.6 },
    { kim: "sohbet-kadin", metin: "Mangal mı?!" },
    { kim: "sohbet-erkek", metin: "Üç al iki öde vardı, kaçırmak olmazdı." },
    { kim: "sohbet-kadin", metin: "Üç mangal mı aldın?" },
    { kim: "sohbet-erkek", metin: "Biri sana aşkım. Hediye." },
    { kim: "sohbet-kadin", metin: "Ekmek nerede?" },
    { kim: "sohbet-erkek", metin: "Bir dakika, geri dönüyorum.", bekle: 1 },
  ],
};
