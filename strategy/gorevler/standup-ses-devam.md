# Stand-up seslendirme: kaldığımız yer (28.11.2026)

Karar: düz Chirp 3 HD okuması kabul edilmedi ("duyguyu aktaramıyor"). Yol: Gemini TTS, duygu yönergeli, Google AI Studio
anahtarıyla (Cloud Console'daki kuruluş politikası hizmet hesabı anahtarlarını engelliyor, bu yüzden AI Studio).

Yapılanlar: AI Studio anahtarı oluşturuldu; ortama `generativelanguage.googleapis.com` izni eklendi (update_environment).
Eksik/denetle: ortam ayarlarında (Düzenle > Ağ sırları) `generativelanguage.googleapis.com` için başlık `x-goog-api-key` ile
anahtarın girilmiş olması. Yeni sır YENİ OTURUMDA geçerli olur. Anahtar sohbete yazılmaz.

Sıradaki adım (yeni oturumda): `python3 scripts/gemini_tts.py <satirlar.json> <video-adi>` ile Poşetin Poşeti'ni her satıra
"stil" (oyunculuk yönergesi) ekleyerek üret (örnek yönerge: "genç, enerjik komedyen; önce coşkulu, 'Lan' şaşkın ve yüksek,
sonda yorgun ve çaresiz"), kanal sahibine dinlet (SES KALİTE KAPISI), beğenirse `Video08StandupPoset` seslerini değiştir.
Çalışmazsa: model adı `scripts/gemini_tts.py` içinde `MODEL`; Pro modeli de denenir. Olmazsa gerçek insan sesi yolu.
