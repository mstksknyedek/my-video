# my-video

A Remotion video project with sound-effect tools.

## Sound effects

- `sounds/sfx/`: recordings downloaded from Openverse. Every one is listed with its licence in
  `sounds/sfx/LICENSES.json` and `sounds/sfx/CREDITS.md`. CC BY sounds must be credited where the video is published.
- `sounds/generated/`: sounds made with earshot (`earshot make "a soft whoosh" -o sounds/generated/x.wav`).
  These are ours to use commercially with no credit.
- Add a recording: `python scripts/openverse_sfx.py get "<english query>" --cc0 --count 2`.
  Only commercial-use licences are downloaded; never add a sound whose licence contains NC or ND.

## Before using the real-sfx skill

Real SFX stores its library as an absolute path, so on a fresh clone or another computer, first run:

```bash
python scripts/setup_sounds.py
```

It points Real SFX at this project's `sounds/` folder and rebuilds its index (`--check` only reports).
Run it again after adding sounds, so Real SFX can find them.

## Placing sounds in Remotion

In a Remotion composition the frame of every animation is already known, so place sounds directly rather than
detecting moments with Real SFX: copy the chosen file into `public/sfx/` (`staticFile()` only reads `public/`) and
use `<Sequence from={frame}><Audio src={staticFile("sfx/<file>")} /></Sequence>`.
Real SFX is for videos that were rendered or recorded outside this project.

## Marketing, social media and design skills

Official skills from Anthropic (Apache-2.0), installed under `.agents/skills/`:
content-creation, campaign-plan, competitive-brief, brand-review, seo-audit, performance-report,
social-content-engine, data-visualization, canvas-design, algorithmic-art, theme-factory.

- Only the skill folders were installed, not their plugins' connectors (Slack, Canva, HubSpot, ...).
  Without connectors they produce drafts, calendars and briefs for manual posting; nothing is published.
- `social-content-engine` hands finished campaigns to a `canva-creator` skill that is not installed.
- The owner's voice lives in two files: `.agents/shared/voice-profile.md` (marketing skills) and
  `youtube/voice.md` (yt- skills). Keep them consistent when either changes.

## Son Bir El (series)

Vertical okey-table sketches in Şenler Kıraathanesi. The `son-bir-el` skill (`.agents/skills/son-bir-el/SKILL.md`)
holds the series bible: characters and voices, the master table layout, okey tile continuity, camera rules and the
production steps. The owner's reference pack is in `seriler/son-bir-el/referans/` (do not edit); stills are made with
`scripts/gorsel.py` (Gemini image model, reference images for consistency). Pilot: `src/sonbirel/SonBirElPilot.tsx`.

## Kare kare animasyon (27. KAT and later series)

Frames are drawn by the owner in the Gemini app (Nano Banana; since 03.12.2026, faster than ChatGPT); Claude lays
them on the voice track. Flow: `seriler/<seri>/bNN-kaynak.json` (episode source, written by Claude) →
`python3 scripts/bolum_derle.py <kaynak>` (writes `bNN-gemini.txt`: a first rules message, then one self-contained
prompt per frame naming the sheets to attach, mouth frames as edits; `--chatgpt` writes the old `bNN-chatgpt.txt`;
plus `bNN-kurgu.json`) →
`python3 scripts/kare_proje.py <kurgu>` (voices, mouth envelopes, `src/kare/projeler/<proje>.ts`) → composition
`KareVideo`. Incoming frames: `python3 scripts/kare_hazirla.py <zip|folder> <proje> --kurgu <kurgu>`. Missing frames
render as numbered placeholder cards. Season plan: `seriler/27-kat/SEZON-1.md`.

### Ses kuralları (kanal sahibinin kararı, 02.12.2026)

1. **Diyalog sahne sahne tek parça seslendirilir.** Replikler tek tek üretilmez: ses ve duygu kopar. Kaynakta
   her repliğe `sahne` yazılır; `kare_proje.py` sahneyi tek seferde üretir ve replikleri keser. Varsayılan motor
   **Gemini TTS** (`--motor gemini`, gemini-2.5-pro-preview-tts, sahne başına en fazla iki konuşmacı, karakterin
   sesi `voice/sesler.json` → `gemini`; replik sınırları metinden tahmin edilip sesteki duraklara oturtulur).
   ElevenLabs (`--motor el`, text-to-dialogue) yedek. Her sahne kaydı Gemini Flash ile yazıya dökülüp metinle karşılaştırılır; satır atlanmışsa ya da ses gelmemişse sahne yeniden üretilir (en fazla 3 deneme). Sahneler önbellekte durur; yeniden çalıştırmak para harcamaz.
   Test için ayrıca istek atma: kanal sahibi kredinin testlere harcanmasını istemiyor.
2. **Ortam sesi konuşmayı bastırmaz.** Ortam konuşma yokken düşük (0.6), konuşma sırasında çok düşük (0.22).
3. **Sahne, içindeki efekt bitmeden kapanmaz.** Çekim, efektin süresi kadar otomatik uzar (en fazla +2,5 sn);
   uzun efektlerin kuyruğu `ortam.py`'de `maks` ile kısaltılır.
4. **Müzik yalnızca kendi ürettiğimiz müzik olur.** Freesound/Openverse'teki "CC0" müzikler güvenilmez: Gecikmiş
   Mektuplar 1'deki piyano YouTube Content ID ile başkasının şarkısı ("Crypt Candle – Crooked Spire") olarak hak
   talebi aldı. Müzik Google Lyria ile üretilir (`python3 scripts/muzik.py <ad> "<istem>"`, `lyria-3-pro-preview`) ve `sounds/generated/muzik/` ile `public/sfx/muzik/`'e konur.
