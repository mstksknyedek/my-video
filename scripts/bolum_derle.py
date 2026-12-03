#!/usr/bin/env python3
"""Compile an episode source (seriler/<seri>/bNN-kaynak.json) into:
  - bNN-chatgpt.txt : the message to paste into ChatGPT, every frame numbered (001, 002, ...); a talking shot
                      gets three frames: mouth closed, half open, open
  - bNN-kurgu.json  : the edit for scripts/kare_proje.py (frame numbers, lines, camera, effects)

  python3 scripts/bolum_derle.py seriler/27-kat/b01-kaynak.json            # Gemini (Nano Banana), default
  python3 scripts/bolum_derle.py seriler/27-kat/b01-kaynak.json --chatgpt  # old ChatGPT message

Gemini output (bNN-gemini.txt): one self-contained prompt per frame, each naming the sheets to attach, because
Gemini keeps characters best when every prompt carries the references and the full description; mouth frames
are edits of the previous image.

Source format: see seriler/27-kat/b01-kaynak.json. A shot has "istem" (English image prompt, characters named
in CAPS as in "karakterler"), "aciklama" (Turkish note), and either "sure" (seconds) or "satir" (a line id; the
shot lasts the line). "agiz": true asks for three mouth frames. "kamera", "efekt", "gecis" pass through.
"""
import json
import re
import sys
from pathlib import Path

STIL = ("Vertical 9:16 frame. Hand-drawn 2D anime / Japanese manga film style, clean ink lines, soft cel "
        "shading, cinematic lighting, warm orange sunset tones against cool blue-grey glass office tones, "
        "Istanbul. No text, captions, logos or watermark unless the scene asks for a screen or a sign.")


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        sys.exit(__doc__)
    chatgpt = "--chatgpt" in sys.argv
    kaynak = Path(args[0])
    k = json.loads(kaynak.read_text(encoding="utf-8"))
    on = kaynak.name.replace("-kaynak.json", "")
    no = 0

    def yeni():
        nonlocal no
        no += 1
        return f"{no:03d}"

    satir_metni = {s["id"]: s["metin"] for s in k["satirlar"]}
    kurgu_cekim, chat, gem = [], [], []
    # character/place name -> sheet file; default: sayfalar/karakter-<name>.png when it exists
    sayfa = {ad: f"karakter-{ad.lower()}.png" for ad in k["karakterler"]
             if (kaynak.parent / "sayfalar" / f"karakter-{ad.lower()}.png").exists()}
    sayfa.update(k.get("sayfalar", {}))
    for i, c in enumerate(k["cekimler"], 1):
        kim = [ad for ad in k["karakterler"] if ad in c["istem"]]
        ekle = ("Ekte karakter sayfası: " + ", ".join(kim) + ". ") if kim else ""
        replik = f' (Bu sırada söylenen: "{satir_metni[c["satir"]]}")' if c.get("satir") else ""
        if c.get("agiz"):
            a, b, d = yeni(), yeni(), yeni()
            kare = {"kapali": a, "yari": b, "acik": d}
            konusan = c.get("kim", "the speaking character")
            gem += [
                gemini_kare(a, c, kim, sayfa, replik, f"{c['istem']} {konusan}'s mouth closed."),
                f"KARE {b} — (KARE {a} görseli sohbette açıkken, görsel eklemeden yaz)\n"
                f"Edit the last image: keep everything exactly the same, only {konusan}'s mouth half open, mid-word.",
                f"KARE {d} — (KARE {a} görselini yeniden ekle ya da üstüne yaz)\n"
                f"Edit KARE {a}'s image: keep everything exactly the same, only {konusan}'s mouth fully open, mid-word.",
            ]
            chat += [
                f"KARE {a} — {c['aciklama']}{replik}\n{ekle}{c['istem']} {konusan}'s mouth closed.",
                f"KARE {b} — KARE {a} ile birebir aynı görsel; hiçbir şeyi değiştirme, sadece {konusan} ağzını yarı açsın (konuşurken).",
                f"KARE {d} — KARE {a} ile birebir aynı görsel; hiçbir şeyi değiştirme, sadece {konusan} ağzını tam açsın (konuşurken).",
            ]
        else:
            kare = yeni()
            chat.append(f"KARE {kare} — {c['aciklama']}{replik}\n{ekle}{c['istem']}")
            gem.append(gemini_kare(kare, c, kim, sayfa, replik, c["istem"]))
        kc = {key: c[key] for key in ("sure", "satir", "kamera", "efekt", "gecis", "ortam", "ortamSes", "odak", "zum") if key in c}
        kurgu_cekim.append({"kare": kare, "aciklama": f"{i}. {c['aciklama']}", **kc})

    for c, kc in zip(k["cekimler"], kurgu_cekim):
        if c.get("kare_tekrar"):
            kc["kare"] = kurgu_cekim[c["kare_tekrar"] - 1]["kare"]
    kurgu = {"proje": k["proje"], "satirlar": k["satirlar"], "cekimler": kurgu_cekim, "sfx": k.get("sfx", []),
             **({"muzik": k["muzik"]} if k.get("muzik") else {})}
    (kaynak.parent / f"{on}-kurgu.json").write_text(json.dumps(kurgu, ensure_ascii=False, indent=2), encoding="utf-8")

    karakter = "\n".join(f"- {ad}: {tarif}" for ad, tarif in k["karakterler"].items())
    metin = f"""=== {k['baslik']} · ChatGPT mesajı ===
Kullanım: önce seri kurulumunda ürettiğin karakter ve mekân sayfalarını bu sohbete görsel olarak ekle. Sonra
aşağıdaki çizginin altındaki her şeyi TEK mesaj olarak gönder. Her görsel gelince indir, dosya adını KARE
numarasıyla kaydet (001.png, 002.png...), ChatGPT'ye sadece "devam" yaz.
Toplam {no} kare.
------------------------------------------------------------------------

Merhaba! Bir anime dizisinin bölümü için kareleri birlikte çizeceğiz. Kurallar:
1) Her cevabında yalnızca BİR görsel çiz, sonra dur. Ben "devam" yazınca listedeki bir sonraki kareye geç.
2) Her görsel dikey 9:16 olsun.
3) Karakterler ve mekânlar ekteki sayfalardakiyle birebir aynı görünsün (yüz, saç, kıyafet, renkler).
4) Bir kare "birebir aynı görsel" diyorsa bir önceki görseli kopyala, sadece söylenen yeri (ağız) değiştir.
5) Görsellere altyazı ya da yazı ekleme (sahne bir ekran ya da tabela istemiyorsa).

ÇİZİM TARZI: {STIL}

KARAKTERLER:
{karakter}

KARELER:

""" + "\n\n".join(chat) + f"""

Şimdi KARE 001'den başla.
------------------------------------------------------------------------
Karakter tutmazsa: "Karakter, karakter sayfasındakinden farklı olmuş; sayfadaki gibi tekrar çiz." yaz.
Sohbet uzayıp ChatGPT karakterleri unutursa: yeni sohbet aç, sayfaları ekle, bu mesajı tekrar yapıştır ve
"KARE X'ten devam et" yaz.
"""
    if chatgpt:
        (kaynak.parent / f"{on}-chatgpt.txt").write_text(metin, encoding="utf-8")
        print(f"{on}: {len(kurgu_cekim)} çekim, {no} kare -> {on}-chatgpt.txt, {on}-kurgu.json")
        return
    tarifler = " ".join(f"{ad}: {t}." for ad, t in k["karakterler"].items())
    gmetin = f"""=== {k['baslik']} · Gemini (Nano Banana) istemleri ===
Toplam {no} kare. Nasıl kullanılır:
1) Gemini'de yeni bir sohbet aç, model menüsünden görsel üretimi (Nano Banana) seç.
2) Aşağıdaki İLK MESAJ'ı gönder (görsel istemez, sadece kuralları öğretir).
3) Sonra her KARE bloğunu sırayla ayrı mesaj olarak gönder. "Ekle:" satırındaki sayfaları o mesaja görsel
   olarak ekle (seriler/.../sayfalar). Ağız kareleri (yarı/açık) bir önceki görselin düzenlemesidir, görsel ekleme.
4) Gelen görseli KARE numarasıyla kaydet (001.png, 002.png...). Beğenmezsen aynı bloğu tekrar gönder.
5) Karakter kayarsa: "Karakter ekteki sayfadakinden farklı; sayfadaki gibi tekrar çiz." yaz. Sohbet 25-30
   görseli geçince yeni sohbet açıp İLK MESAJ'ı tekrar gönder: tutarlılık korunur.
------------------------------------------------------------------------

İLK MESAJ:
We are drawing the frames of an anime short, one image per message. Rules for every image: vertical 9:16;
same art style in every frame; characters must match the attached character sheets exactly (face, hair,
clothes, colours); no captions, subtitles or added text unless the prompt asks for a sign or a letter.
Style: {STIL_GEMINI}
Characters: {tarifler}
Reply "OK" and wait for the first frame.

------------------------------------------------------------------------

""" + "\n\n".join(gem) + "\n"
    (kaynak.parent / f"{on}-gemini.txt").write_text(gmetin, encoding="utf-8")
    print(f"{on}: {len(kurgu_cekim)} çekim, {no} kare -> {on}-gemini.txt, {on}-kurgu.json")


STIL_GEMINI = ("hand-drawn 2D anime film style (Japanese animated feature look), clean ink lines, soft cel shading, "
               "painterly backgrounds, cinematic lighting, gentle film grain, Istanbul.")


def gemini_kare(no, c, kim, sayfa, replik, istem):
    ekler = [sayfa[ad] for ad in kim if ad in sayfa] + [sayfa[m] for m in c.get("mekan", []) if m in sayfa]
    ek = ("Ekle: " + ", ".join(ekler) + "\n") if ekler else ""
    adlar = (" Characters as in the attached sheets: " + ", ".join(kim) + ".") if kim else ""
    replik = re.sub(r"\s*\[[^\]]*\]", "", replik)
    return (f"KARE {no} — {c['aciklama']}{replik}\n{ek}"
            f"Frame {no}, vertical 9:16, same style as before.{adlar} {istem}")


if __name__ == "__main__":
    main()
