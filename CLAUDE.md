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
`strategy/yaziyor/KURAL-KITABI.md` (v2, 12.12.2026; first set binding by the owner on 05.12.2026): no script or video
outside these rules. Read it before writing any such script. Key points: the owner approves every script first via the
one-screen approval package (11.1); topics pass the three share-gate questions and score 7+/10 (4.2, 4.3); 20–28 s
(never over 30); fixed roster shown by role name (Annem is the lead); first joke by 5 s; bubbles max 8 words (9 per
one-to-one chat, 11 per group); every line is a joke or an escalation; at least one "aynen bizim ev" line; the video ends
on the strongest line with nothing after it (leave the story's `soru` field empty); titles max 45 characters with no
series number; posting time weekdays 16:30, weekends 12:30, a second video that day at 20:30 (changed by the owner 25.12.2026; rule 13.1), same day and time on YouTube, Instagram and TikTok via
Metricool (section 13, verify every post); 6-hour and 48-hour checks (section 14); the error log (section 17) is read
before each new script; every delivery uses the template in 11.2. Upload
every finished video to the Drive folder "Kural Kitabına Göre Videolar" (id 181bVOPe-vCk3g8p2Jh5zeB3OFNUio0wM) together with
its delivery sheet and the cover reference images, without being asked. The only other format allowed on the channel is "Kısacası Sahne" stand-up (rule 3.4: the owner makes the video, Claude packages and posts it with the AI label on). If the owner's request conflicts with a rule, say so and ask.
