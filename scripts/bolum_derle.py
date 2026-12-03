#!/usr/bin/env python3
"""Compile an episode source (seriler/<seri>/bNN-kaynak.json) into:
  - bNN-chatgpt.txt : the message to paste into ChatGPT, every frame numbered (001, 002, ...); a talking shot
                      gets three frames: mouth closed, half open, open
  - bNN-kurgu.json  : the edit for scripts/kare_proje.py (frame numbers, lines, camera, effects)

  python3 scripts/bolum_derle.py seriler/27-kat/b01-kaynak.json

Source format: see seriler/27-kat/b01-kaynak.json. A shot has "istem" (English image prompt, characters named
in CAPS as in "karakterler"), "aciklama" (Turkish note), and either "sure" (seconds) or "satir" (a line id; the
shot lasts the line). "agiz": true asks for three mouth frames. "kamera", "efekt", "gecis" pass through.
"""
import json
import sys
from pathlib import Path

STIL = ("Vertical 9:16 frame. Hand-drawn 2D anime / Japanese manga film style, clean ink lines, soft cel "
        "shading, cinematic lighting, warm orange sunset tones against cool blue-grey glass office tones, "
        "Istanbul. No text, captions, logos or watermark unless the scene asks for a screen or a sign.")


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    kaynak = Path(sys.argv[1])
    k = json.loads(kaynak.read_text(encoding="utf-8"))
    on = kaynak.name.replace("-kaynak.json", "")
    no = 0

    def yeni():
        nonlocal no
        no += 1
        return f"{no:03d}"

    satir_metni = {s["id"]: s["metin"] for s in k["satirlar"]}
    kurgu_cekim, chat = [], []
    for i, c in enumerate(k["cekimler"], 1):
        kim = [ad for ad in k["karakterler"] if ad in c["istem"]]
        ekle = ("Ekte karakter sayfası: " + ", ".join(kim) + ". ") if kim else ""
        replik = f' (Bu sırada söylenen: "{satir_metni[c["satir"]]}")' if c.get("satir") else ""
        if c.get("agiz"):
            a, b, d = yeni(), yeni(), yeni()
            kare = {"kapali": a, "yari": b, "acik": d}
            konusan = c.get("kim", "the speaking character")
            chat += [
                f"KARE {a} — {c['aciklama']}{replik}\n{ekle}{c['istem']} {konusan}'s mouth closed.",
                f"KARE {b} — KARE {a} ile birebir aynı görsel; hiçbir şeyi değiştirme, sadece {konusan} ağzını yarı açsın (konuşurken).",
                f"KARE {d} — KARE {a} ile birebir aynı görsel; hiçbir şeyi değiştirme, sadece {konusan} ağzını tam açsın (konuşurken).",
            ]
        else:
            kare = yeni()
            chat.append(f"KARE {kare} — {c['aciklama']}{replik}\n{ekle}{c['istem']}")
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
    (kaynak.parent / f"{on}-chatgpt.txt").write_text(metin, encoding="utf-8")
    print(f"{on}: {len(kurgu_cekim)} çekim, {no} kare -> {on}-chatgpt.txt, {on}-kurgu.json")


if __name__ == "__main__":
    main()
