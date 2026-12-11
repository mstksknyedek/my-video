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

## Sesli mesaj / sohbet videoları: KESİN KURAL

Every new script or video in the voice-message / chat-screen format (SohbetSahnesi, `yaziyor` series) must follow
`strategy/yaziyor/KURAL-KITABI.md`, which the owner set as binding on 05.12.2026: no script or video outside these
rules. Read it before writing any such script. Key points: 24–30 s (never over 32), fixed character roster only (Annem is the lead), no series number in titles,
no empty chat opening, the first frame names the concrete topic (not just a catchphrase or "voice message 3:12"), first joke by 6 s, every line is a joke or an escalation, the video ends on the strongest line with nothing after it (so leave the
story's `soru` field empty; the question goes in the description and pinned comment), at most 2 scripts per day, at most 2 posts per day at 12:30 and 20:30 (never two at once, never 23:00–08:00), a 48-hour check per video (section 10),
and every delivery uses the 12-part template in section 9 (incl. YouTube tags and a Gemini cover prompt). Metricool uploads to YouTube, Instagram and TikTok (all three are Claude's job) follow section 11 (fixed settings per platform, verify every post, post-publish status and 6-hour checks) and the error log in section 12 is read before each new script. Upload
every finished video to the Drive folder "Kural Kitabına Göre Videolar" (id 181bVOPe-vCk3g8p2Jh5zeB3OFNUio0wM) together with
its delivery sheet and the cover reference images, without being asked. If the owner's request conflicts with a rule, say so and ask.
