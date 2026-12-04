#!/usr/bin/env python3
"""Build scene ambiences and composite foley for the frame-by-frame series (27. KAT and others).

  python3 scripts/ortam.py              # every preset into public/sfx/ortam/, composites into public/sfx/foley/
  python3 scripts/ortam.py asansor ofis # only these

An ambience is three layers, each made here, never downloaded:
  - walla: Turkish background lines (Google Cloud TTS, many voices), low-passed, panned, overlapped, in a room
  - bed:   filtered noise for engines, air conditioning, traffic, a room's hum (ffmpeg anoisesrc / sine)
  - events: earshot one-shots from sounds/generated/foley/ scattered at random (steps, keyboards, glasses...)
The result is a 40 s stereo WAV at about -26 LUFS that the composition loops under a scene and ducks under the
dialogue. Seeded, so the same preset always comes out the same. Composites (paper scatter, coffee machine,
elevator ding and doors, turnstile beep, PA announcements) go to public/sfx/foley/.
"""
import random
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from tts import synth  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
FOLEY = ROOT / "sounds" / "generated" / "foley"
GEN = ROOT / "sounds" / "generated"
CIKTI_ORTAM = ROOT / "public" / "sfx" / "ortam"
CIKTI_FOLEY = ROOT / "public" / "sfx" / "foley"
SURE = 40.0
SESLER = ["tr-TR-Chirp3-HD-Achird", "tr-TR-Chirp3-HD-Alnilam", "tr-TR-Chirp3-HD-Fenrir", "tr-TR-Chirp3-HD-Umbriel",
          "tr-TR-Chirp3-HD-Zubenelgenubi", "tr-TR-Chirp3-HD-Sadaltager", "tr-TR-Chirp3-HD-Algieba",
          "tr-TR-Chirp3-HD-Achernar", "tr-TR-Chirp3-HD-Autonoe", "tr-TR-Chirp3-HD-Callirrhoe",
          "tr-TR-Chirp3-HD-Gacrux", "tr-TR-Chirp3-HD-Laomedeia", "tr-TR-Chirp3-HD-Pulcherrima"]

# room colouring for walla: (lowpass Hz, echo)
ODA = {
    "dis": (2800, "aecho=0.8:0.5:60:0.12"),
    "kucuk": (2400, "aecho=0.8:0.6:18|31:0.22|0.14"),
    "buyuk": (2600, "aecho=0.8:0.8:70|140|230:0.25|0.18|0.1"),
    "ofis": (2300, "aecho=0.8:0.7:40|75:0.18|0.1"),
}

PRESET = {
    "otogar": dict(oda="dis", yogunluk=1.0, ses=0.5, satir=[
        "Malatya'ya bilet kaldı mı abi?", "Bavulu bagaja verelim.", "Çay, simit, su var!", "Hadi hadi, kalkıyor!",
        "Kaçıncı peron?", "Annem aradı, geliyorum dedim.", "Sıcak simit!", "Biletini göster kardeşim."],
        yatak=[("brown", 140, 0.55, 0.6), ("pink", 900, 0.12, 0)],
        olay=[("step-concrete.wav", 2.0, 0.35), ("car_door-slam.wav", 9.0, 0.25), ("cloth-rustle.wav", 5.0, 0.2)],
        anons=("Malatya, İstanbul seferi. Yirmi iki otuz otobüsü, birinci perondan kalkmak üzeredir.", 4.0)),
    "otobus": dict(oda="kucuk", yogunluk=0.15, ses=0.25, satir=["Muavin bey, su var mı?", "Uyuyor musun?"],
        yatak=[("brown", 220, 0.9, 1.4), ("pink", 1400, 0.18, 0.3)],
        olay=[("cloth-rustle.wav", 6.0, 0.2)]),
    "metrobus": dict(oda="kucuk", yogunluk=1.6, ses=0.55, satir=[
        "İnecek var!", "Biraz ilerler misiniz lütfen?", "Pardon, pardon.", "Sıkıştık ya, nefes alamıyorum.",
        "Kart basmadı.", "Abla çantanı alır mısın?", "Gayrettepe'de iniyorum.", "Of, her sabah aynı."],
        yatak=[("brown", 260, 0.9, 2.0), ("pink", 1600, 0.2, 0.6)],
        olay=[("swell-air.wav", 8.0, 0.3), ("cloth-rustle.wav", 2.0, 0.3)],
        anons=("Sıradaki durak, Gayrettepe.", 10.0)),
    "sehir": dict(oda="dis", yogunluk=0.4, ses=0.3, satir=["Taksi!", "Günaydın!", "Geç kaldım, koş!"],
        yatak=[("brown", 300, 0.6, 0.3), ("pink", 2500, 0.15, 0.2)],
        olay=[("whoosh-low.wav", 4.0, 0.35), ("step-concrete.wav", 1.5, 0.25), ("car_door-slam.wav", 14.0, 0.15)]),
    "lobi": dict(oda="buyuk", yogunluk=0.9, ses=0.4, satir=[
        "Günaydın.", "Toplantı kaçta başlıyor?", "Kartımı unuttum yine.", "Asansör geldi mi?", "Kahve alalım mı?"],
        yatak=[("pink", 500, 0.12, 0)],
        olay=[("step-heels.wav", 1.2, 0.35), ("step-tile.wav", 1.5, 0.3)]),
    "asansor": dict(oda="kucuk", yogunluk=0.9, ses=0.45, satir=[
        "Kaçıncı kat?", "Pardon, sıkıştırmayayım.", "Evet, toplantıya giriyorum, sonra ararım.", "Yirmi beş lütfen.",
        "Bugün de geç kaldık.", "Hm hm, tamam, mail at."],
        yatak=[("pink", 300, 0.25, 0), ("sine60", 0, 0.05, 0)],
        olay=[("cloth-rustle.wav", 3.0, 0.3), ("phone-vibrate.wav", 15.0, 0.15)]),
    "ofis": dict(oda="ofis", yogunluk=1.0, ses=0.4, satir=[
        "Toplantı kaçta?", "Müşteri yine revize istedi.", "Sunumu attın mı?", "Kahve alan var mı?",
        "Şu banner olmamış.", "Kaan Bey nerede?", "Yazıcı yine bozuk.", "Öğlen ne yiyoruz?"],
        yatak=[("pink", 450, 0.22, 0)],
        olay=[("keyboard-laptop.wav", 0.35, 0.22), ("keyboard-desktop.wav", 0.5, 0.2), ("phone-ring.wav", 14.0, 0.12),
              ("stapler-desk.wav", 9.0, 0.2), ("step-tile.wav", 3.0, 0.2)]),
    "cay-ocagi": dict(oda="kucuk", yogunluk=0.25, ses=0.25, satir=["Yusuf Abi, iki çay!", "Demli olsun."],
        yatak=[("pink", 400, 0.15, 0)],
        olay=[("kettle-boil.wav", 7.0, 0.35), ("tick-glass.wav", 2.5, 0.35), ("glass-tap.wav", 4.0, 0.25)]),
    "mutfak-gece": dict(oda="kucuk", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("pink", 250, 0.06, 0)],
        olay=[("tick-glass.wav", 9.0, 0.2)], dongu=[(GEN / "circir.wav", 0.35)]),
    "ofis-gece": dict(oda="ofis", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("pink", 350, 0.2, 0), ("brown", 200, 0.15, 0)],
        olay=[("keyboard-laptop.wav", 1.2, 0.2), ("whoosh-low.wav", 15.0, 0.08)]),
    # ---- Gecikmiş Mektuplar ----
    "yikim": dict(oda="dis", yogunluk=0.35, ses=0.4, satir=["Geri çekil, geri!", "Dikkat, düşüyor!", "Tamam usta, vur!"],
        yatak=[("brown", 180, 0.7, 1.2), ("pink", 1500, 0.15, 0.4)],
        olay=[("jackhammer-burst.wav", 9.0, 0.25), ("truck-reverse.wav", 18.0, 0.15), ("hammer-drop.wav", 5.0, 0.25),
              ("land-concrete.wav", 3.0, 0.3)]),
    "yikim-uzak": dict(oda="dis", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("brown", 160, 0.45, 0.8), ("pink", 900, 0.06, 0)],
        olay=[("jackhammer-burst.wav", 12.0, 0.1), ("step-concrete.wav", 2.0, 0.2)]),
    "moda-aksam": dict(oda="dis", yogunluk=0.15, ses=0.18, satir=["Hadi eve, yemek soğudu!", "Simitçi geçti mi?"],
        yatak=[("pink", 700, 0.08, 0), ("brown", 250, 0.12, 0.2)],
        olay=[("gull.wav", 11.0, 0.18), ("ship_horn-blast.wav", 30.0, 0.08), ("step-stone.wav", 6.0, 0.15)]),
    "haydarpasa-1987": dict(oda="buyuk", yogunluk=1.0, ses=0.35, satir=[
        "Ankara treni hangi perondan?", "Bilet, bilet!", "Hoşça kal anne, yazarım.", "Bavulu ver, ben taşırım.",
        "Tren rötarlı mı?", "Gazete, gazete!"],
        yatak=[("brown", 220, 0.3, 0.4), ("pink", 1200, 0.1, 0)],
        olay=[("steam_engine-chuff.wav", 20.0, 0.15), ("step-stone.wav", 0.8, 0.25)]),
    "ev-gece": dict(oda="kucuk", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("pink", 250, 0.05, 0)],
        olay=[], dongu=[(FOLEY / "clock-ticktock.wav", 0.35)]),
    "kuzguncuk": dict(oda="dis", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("pink", 600, 0.06, 0), ("brown", 220, 0.1, 0.15)],
        olay=[("gull.wav", 7.0, 0.2), ("chirp-robin.wav", 9.0, 0.12), ("ship_horn-blast.wav", 34.0, 0.06),
              ("crow-caw.wav", 21.0, 0.06)]),
    # 1987 Sarıkamış: a blizzard around a wooden hut, heard from inside, a dog far away
    "sarikamis": dict(oda="dis", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("brown", 500, 0.75, 1.6), ("pink", 2200, 0.16, 1.2), ("white", 5000, 0.03, 1.0)],
        olay=[("dog-bark.wav", 13.0, 0.05), ("wind-open.wav", 8.0, 0.18), ("door-creak.wav", 25.0, 0.05)]),
    "mezarlik": dict(oda="dis", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("brown", 350, 0.3, 0.9), ("pink", 1500, 0.06, 0.4)],
        olay=[("chirp-robin.wav", 6.0, 0.14), ("crow-caw.wav", 14.0, 0.08), ("wings-flap.wav", 19.0, 0.1),
              ("step-stone.wav", 9.0, 0.08)]),
    "orman-yolu": dict(oda="dis", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("brown", 300, 0.2, 0.5), ("pink", 1800, 0.05, 0.3)],
        olay=[("chirp-robin.wav", 4.0, 0.16), ("wings-flap.wav", 17.0, 0.08), ("crow-caw.wav", 23.0, 0.05)]),
    "orman-aksam": dict(oda="dis", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("brown", 260, 0.18, 0.6), ("pink", 1400, 0.04, 0.3)],
        olay=[("chirp-robin.wav", 9.0, 0.09), ("crow-caw.wav", 15.0, 0.06), ("owl-hoot.wav", 26.0, 0.05)]),
    # a village school at noon: children playing in the yard, heard from the corridor
    "koy-okulu": dict(oda="buyuk", yogunluk=0.55, ses=0.16, satir=[
        "Pas ver, pas!", "Gol! Gol oldu!", "Öğretmenim, zil çaldı mı?", "Sıra bende!", "Koş, koş!", "Ebe sensin!"],
        yatak=[("pink", 900, 0.05, 0), ("brown", 250, 0.08, 0.2)],
        olay=[("chirp-robin.wav", 8.0, 0.1), ("step-floorboard.wav", 6.0, 0.12)]),
    "sinif-1987": dict(oda="kucuk", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("brown", 400, 0.12, 0.8), ("pink", 700, 0.04, 0)],
        olay=[("wind-open.wav", 14.0, 0.06)], dongu=[(FOLEY / "clock-ticktock.wav", 0.25)]),
    "depo": dict(oda="buyuk", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("brown", 180, 0.2, 0.2), ("sine60", 0, 0.03, 0)],
        olay=[("step-concrete.wav", 5.0, 0.12), ("car_door-slam.wav", 24.0, 0.05)]),
    # episode 4: a narrow Balat street in the morning, two old houses facing each other
    "balat": dict(oda="dis", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("pink", 650, 0.06, 0), ("brown", 230, 0.1, 0.15)],
        olay=[("gull.wav", 8.0, 0.16), ("chirp-robin.wav", 6.0, 0.1), ("step-stone.wav", 7.0, 0.1),
              ("ship_horn-blast.wav", 33.0, 0.05), ("dog-bark.wav", 27.0, 0.04)]),
    # the same street in 1987 at night, after the wedding car has gone
    "balat-1987": dict(oda="dis", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("brown", 260, 0.14, 0.5), ("pink", 900, 0.03, 0)],
        olay=[("dog-bark.wav", 16.0, 0.04), ("owl-hoot.wav", 22.0, 0.05)], dongu=[(FOLEY / "clock-ticktock.wav", 0.2)]),
    # Gülten's small kitchen: a kettle on low, a clock, the street faintly outside
    "mutfak-gunduz": dict(oda="kucuk", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("pink", 300, 0.05, 0)],
        olay=[("kettle-boil.wav", 15.0, 0.12), ("gull.wav", 19.0, 0.06)], dongu=[(FOLEY / "clock-ticktock.wav", 0.22)]),
    "sehir-gece": dict(oda="dis", yogunluk=0.0, ses=0.0, satir=[],
        yatak=[("brown", 250, 0.45, 0.2), ("pink", 1800, 0.08, 0)],
        olay=[("whoosh-low.wav", 7.0, 0.2), ("owl-hoot.wav", 18.0, 0.1)]),
}


def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *a], check=True)


def tts_dosya(metin, ses, hedef, hiz=1.0):
    hedef.write_bytes(synth(metin, ses, hiz))
    return hedef


def yatak_dosya(tur, kesim, ses, dalga, hedef):
    """Filtered noise bed. dalga = slow loudness wobble depth (engine surge), 0 = steady."""
    if tur == "sine60":
        src = f"sine=frequency=60:duration={SURE}"
        af = f"volume={ses}"
    else:
        src = f"anoisesrc=color={tur}:duration={SURE}:seed=11:amplitude=0.6"
        af = f"lowpass=f={kesim},lowpass=f={kesim},volume={ses}"
        if dalga:
            af += f",tremolo=f=0.35:d={min(0.9, dalga / 2)}"
    ff("-f", "lavfi", "-i", src, "-af", af + ",aformat=channel_layouts=stereo", "-ar", "48000", str(hedef))
    return hedef


def anons_dosya(metin, hedef, tmp):
    ham = tts_dosya(metin, "tr-TR-Chirp3-HD-Orus", tmp / "anons.mp3", 0.92)
    ff("-i", str(ham), "-af", "highpass=f=450,lowpass=f=3200,acompressor=threshold=-18dB:ratio=4,"
       "aecho=0.8:0.85:120|260:0.35|0.2,volume=0.9", str(hedef))
    return hedef


def preset_kur(ad, p, rnd, tmp):
    olaylar = []  # (file, start, volume, pan, walla?)
    if p["satir"] and p["yogunluk"]:
        walla = []
        for i, metin in enumerate(p["satir"]):
            walla.append(tts_dosya(metin, SESLER[(i * 3 + len(ad)) % len(SESLER)], tmp / f"{ad}-w{i}.mp3",
                                   rnd.uniform(0.95, 1.1)))
        t = rnd.uniform(0, 0.8)
        while t < SURE:
            olaylar.append((rnd.choice(walla), t, p["ses"] * rnd.uniform(0.6, 1.0), rnd.uniform(-0.8, 0.8), True))
            t += rnd.uniform(0.6, 1.8) / p["yogunluk"]
    for dosya, aralik, vol in p["olay"]:
        f = FOLEY / dosya
        t = rnd.uniform(0, aralik)
        while t < SURE:
            olaylar.append((f, t, vol * rnd.uniform(0.6, 1.0), rnd.uniform(-0.7, 0.7), False))
            t += rnd.expovariate(1 / aralik)
    if p.get("anons"):
        metin, zaman = p["anons"]
        olaylar.append((anons_dosya(metin, tmp / f"{ad}-anons.wav", tmp), zaman, 0.55, 0.2, False))
    for f, vol in p.get("dongu", []):
        olaylar.append((f, 0.0, vol, 0.0, False))
    yataklar = [yatak_dosya(tur, k, s, d, tmp / f"{ad}-y{i}.wav") for i, (tur, k, s, d) in enumerate(p["yatak"])]

    lp, echo = ODA[p["oda"]]
    girdi, filtre = [], []
    for k, (f, bas, vol, pan, walla_mi) in enumerate(olaylar):
        girdi += ["-i", str(f)]
        sol, sag = (1 - pan) / 2, (1 + pan) / 2
        renk = f"highpass=f=160,lowpass=f={lp}," if walla_mi else ""
        ms = int(bas * 1000)
        filtre.append(f"[{k}:a]aformat=channel_layouts=stereo,{renk}volume={vol:.3f},"
                      f"pan=stereo|c0={sol:.2f}*c0|c1={sag:.2f}*c1,adelay={ms}|{ms}[a{k}]")
    n = len(olaylar)
    for j, y in enumerate(yataklar):
        girdi += ["-i", str(y)]
        filtre.append(f"[{n + j}:a]anull[a{n + j}]")
    toplam = n + len(yataklar)
    filtre.append("".join(f"[a{k}]" for k in range(toplam)) + f"amix=inputs={toplam}:normalize=0:duration=longest,"
                  f"{echo},atrim=0:{SURE},afade=t=in:d=0.4,afade=t=out:st={SURE - 0.4}:d=0.4,"
                  "loudnorm=I=-26:TP=-6[out]")
    script = tmp / f"{ad}.txt"
    script.write_text(";\n".join(filtre))
    hedef = CIKTI_ORTAM / f"{ad}.wav"
    ff(*girdi, "-filter_complex_script", str(script), "-map", "[out]", "-ar", "48000", str(hedef))
    print(f"ortam/{ad}.wav  {n} olay")


def birlesik(ad, parcalar, tmp, son_filtre="", maks=None):
    """Layer one-shots at offsets: parcalar = [(file, start s, volume)]. maks = cut to this many seconds
    (with a short fade) so the sound fits inside its shot."""
    if maks:
        son_filtre += f",atrim=0:{maks},afade=t=out:st={max(0, maks - 0.25)}:d=0.25"
    girdi, filtre = [], []
    for k, (f, bas, vol) in enumerate(parcalar):
        girdi += ["-i", str(f)]
        ms = int(bas * 1000)
        filtre.append(f"[{k}:a]aformat=channel_layouts=stereo,volume={vol},adelay={ms}|{ms}[a{k}]")
    filtre.append("".join(f"[a{k}]" for k in range(len(parcalar))) +
                  f"amix=inputs={len(parcalar)}:normalize=0:duration=longest{son_filtre},loudnorm=I=-18:TP=-3[out]")
    script = tmp / f"f-{ad}.txt"
    script.write_text(";\n".join(filtre))
    ff(*girdi, "-filter_complex_script", str(script), "-map", "[out]", "-ar", "48000", str(CIKTI_FOLEY / f"{ad}.wav"))
    print(f"foley/{ad}.wav")


def foley_kur(tmp):
    F = lambda a: FOLEY / a  # noqa: E731
    # papers scattering: several page flips and flutters over a second
    birlesik("kagit-sacilma", [(F("cloth-flag.wav"), 0.0, 0.5), (F("page-turn.wav"), 0.05, 0.9),
                               (F("page-turn.wav"), 0.25, 0.7), (F("page-turn.wav"), 0.45, 0.6),
                               (F("paper-ball.wav"), 0.15, 0.25), (F("page-turn.wav"), 0.7, 0.45)], tmp)
    birlesik("kagit-toplama", [(F("page-turn.wav"), 0.0, 0.6), (F("page-turn.wav"), 0.5, 0.5),
                               (F("cloth-rustle.wav"), 0.2, 0.4), (F("page-turn.wav"), 1.0, 0.5)], tmp)
    # a shoulder bump: body hit, briefcase hits the floor, papers fly
    birlesik("carpisma", [(F("punch-body.wav"), 0.0, 0.5), (F("cloth-rustle.wav"), 0.0, 0.5),
                          (F("bag-drop.wav"), 0.18, 1.0), (CIKTI_FOLEY / "kagit-sacilma.wav", 0.25, 0.9)], tmp)
    # lift: a two-note ding and the doors sliding
    ff("-i", str(F("notify-pair.wav")), "-af", "aecho=0.8:0.7:40:0.3,volume=0.8", str(tmp / "ding.wav"))
    ff("-i", str(F("whoosh-airy.wav")), "-af", "lowpass=f=1200,volume=0.6", str(tmp / "kapi.wav"))
    birlesik("asansor-ding", [(tmp / "ding.wav", 0.0, 1.0), (tmp / "kapi.wav", 0.35, 0.8)], tmp, maks=1.5)
    # lobby turnstile: a short beep, then the refusing buzzer
    ff("-f", "lavfi", "-i", "sine=frequency=1320:duration=0.12", "-af", "afade=t=out:st=0.08:d=0.04,volume=0.4",
       str(tmp / "bip.wav"))
    birlesik("turnike-red", [(tmp / "bip.wav", 0.0, 1.0), (F("buzzer-deny.wav"), 0.15, 0.8)], tmp)
    # office coffee machine: grinding motor, then steam hiss and pouring
    ff("-f", "lavfi", "-i", "anoisesrc=color=brown:duration=1.6:seed=3:amplitude=0.7",
       "-af", "bandpass=f=180:width_type=h:w=120,tremolo=f=28:d=0.7,afade=t=in:d=0.1,afade=t=out:st=1.4:d=0.2",
       str(tmp / "ogut.wav"))
    birlesik("kahve-makinesi", [(tmp / "ogut.wav", 0.0, 1.0), (F("swell-air.wav"), 1.0, 0.8),
                                (F("drink-pour.wav"), 1.9, 0.7)], tmp, maks=3.0)
    birlesik("cay-dokme", [(F("drink-pour.wav"), 0.0, 0.8), (F("tick-glass.wav"), 1.6, 0.6)], tmp, maks=2.2)
    birlesik("kavanoz", [(F("glass-tap.wav"), 0.0, 0.8), (F("bottle-clink.wav"), 0.12, 0.35)], tmp)
    birlesik("eposta", [(F("notify-pair.wav"), 0.0, 1.0)], tmp)
    birlesik("kalp", [(F("heart-beat.wav"), 0.0, 1.0)], tmp, ",lowpass=f=400", maks=2.6)
    birlesik("dugme", [(F("stapler-desk.wav"), 0.0, 0.6)], tmp, ",highpass=f=800")


def foley_mektup(tmp):
    F = lambda a: FOLEY / a  # noqa: E731
    # excavator bucket into a stone wall: impact, cracking, debris raining
    birlesik("yikim-carpma", [(F("brake_drum-hit.wav"), 0.0, 0.9), (F("land-concrete.wav"), 0.05, 1.0),
                              (F("hammer-drop.wav"), 0.3, 0.6), (F("drop-sack.wav"), 0.45, 0.7),
                              (F("hammer-drop.wav"), 0.7, 0.4), (F("whoosh-heavy.wav"), 0.0, 0.5)], tmp, maks=1.6)
    # a paper storm: many flips and flutters over two seconds, a gust under it
    birlesik("kagit-firtinasi", [(F("wind-open.wav"), 0.0, 0.25), (F("cloth-flag.wav"), 0.0, 0.6)] +
             [(F("page-turn.wav"), t, v) for t, v in [(0.05, .9), (0.2, .7), (0.35, .8), (0.55, .6), (0.75, .7),
                                                       (0.95, .5), (1.2, .5), (1.5, .4), (1.8, .3)]] +
             [(F("whoosh-cloth.wav"), 0.3, 0.6), (F("whoosh-cloth.wav"), 0.9, 0.4)], tmp, maks=2.3)
    birlesik("cuval-surukleme", [(F("cloth-rustle.wav"), 0.0, 0.7), (F("cloth-rustle.wav"), 0.5, 0.6),
                                 (F("page-turn.wav"), 0.3, 0.3), (F("cloth-rustle.wav"), 1.0, 0.5)], tmp, maks=1.5)
    birlesik("sandik-kapak", [(F("drop-sack.wav"), 0.0, 0.7), (F("car_trunk-slam.wav"), 0.45, 0.6)], tmp, maks=1.1)
    birlesik("motor-kalkis", [(F("motorcycle-pass.wav"), 0.0, 0.8)], tmp, ",lowpass=f=3000", maks=3.0)
    birlesik("kapi-zili", [(F("doorbell-ring.wav"), 0.0, 0.7)], tmp, maks=1.4)
    birlesik("terlik-kilit", [(F("step-floorboard.wav"), 0.0, 0.4), (F("step-floorboard.wav"), 0.45, 0.35),
                              (F("lock-key.wav"), 0.9, 0.7)], tmp, maks=1.8)
    # the 1987 station: a distant horn through the sepia, softened
    # episode 2
    birlesik("kapi-vurma", [(F("door-knock.wav"), 0.0, 0.8), (F("door-knock.wav"), 0.28, 0.75),
                            (F("door-knock.wav"), 0.55, 0.85)], tmp, maks=1.2)
    birlesik("ahsap-kapi", [(F("door-creak.wav"), 0.0, 0.6)], tmp, maks=1.6)
    birlesik("kalem", [(F("pencil-write.wav"), 0.0, 0.7)], tmp, ",lowpass=f=6000", maks=2.6)
    birlesik("defter-kapanma", [(F("cloth-rustle.wav"), 0.0, 0.3), (F("book-shut.wav"), 0.25, 0.4)], tmp,
             ",lowpass=f=3500", maks=1.0)
    birlesik("kumas", [(F("cloth-rustle.wav"), 0.0, 0.6), (F("cloth-rustle.wav"), 0.5, 0.4)], tmp, maks=1.3)
    # episode 4
    birlesik("kedi", [(F("cat-meow.wav"), 0.0, 0.7)], tmp, maks=1.4)
    birlesik("kapi-carpma", [(F("door-slam.wav"), 0.0, 0.9)], tmp, maks=1.5)
    birlesik("sulama", [(F("water-pour.wav"), 0.0, 0.5)], tmp, ",lowpass=f=5000", maks=2.5)
    birlesik("tren-duduk", [(F("train-horn.wav"), 0.0, 0.6)], tmp, ",lowpass=f=1800,aecho=0.8:0.8:200:0.3", maks=3.0)


def main():
    CIKTI_ORTAM.mkdir(parents=True, exist_ok=True)
    CIKTI_FOLEY.mkdir(parents=True, exist_ok=True)
    # "--foley" rebuilds the one-shots alone; preset names rebuild only those presets
    args = [a for a in sys.argv[1:] if a != "--foley"]
    secim = args if sys.argv[1:] else list(PRESET)
    tmp = Path(tempfile.mkdtemp())
    if not sys.argv[1:] or "--foley" in sys.argv[1:]:
        foley_kur(tmp)
        foley_mektup(tmp)
    for ad in secim:
        preset_kur(ad, PRESET[ad], random.Random(f"{ad}-7"), tmp)


if __name__ == "__main__":
    main()
