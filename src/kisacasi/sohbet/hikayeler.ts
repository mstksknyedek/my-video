import type { Hikaye, SohbetSatiri } from "./SohbetSahnesi";
import parti1 from "../../../strategy/yaziyor/parti-1.json";
import parti2 from "../../../strategy/yaziyor/parti-2.json";
import parti3 from "../../../strategy/yaziyor/parti-3.json";
import parti4 from "../../../strategy/yaziyor/parti-4.json";

// "Yazıyor..." playlist: one entry per video. Each story is written by us from scratch
// (themes may come from the agenda; never copy another channel's script).
// Voices: scripts/tts.py strategy/senaryolar/<file>.json <sesKlasoru>

export const Y01BirTaneEkmek: Hikaye = {
  kisiAdi: "Canımın İçi",
  kisiFoto: "brand/avatar-evli-cift.png",
  ben: "sohbet-erkek",
  sesKlasoru: "y01-bir-tane-ekmek",
  soru: "Siz de markete bir şey için gidip sepeti doldurur musunuz?",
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
  soru: "Sizin de böyle bir enişteniz var mı?",
  saat: "21:12",
  satirlar: [
    { kim: "sohbet-genc", metin: "Enişteciğim, nasılsın? Çok özledim seni.", ton: "fazla tatlı, yalandan sevimli" },
    { kim: "sohbet-eniste", metin: "Ne istiyorsun?", ton: "kuru ve şüpheci, hiç oralı olmadan" },
    { kim: "sohbet-genc", metin: "Hiçbir şey ya, öyle hal hatır soruyorum.", ton: "masum numarası yapan, hafif telaşlı" },
    { kim: "sohbet-eniste", metin: "Üç yıldır hal hatır sormadın. Ne istiyorsun?", ton: "alaycı, kaşını kaldırarak", sars: true, efekt: { dosya: "logo-hit.wav", ses: 0.45 } },
    { kim: "sohbet-genc", metin: "Cumartesi arabanı alabilir miyim?", ton: "çekingen, çabuk çabuk söyleyen" },
    { kim: "sohbet-eniste", metin: "Olur. Bir şartla.", ton: "sakin ve kurnaz, bir şey saklıyormuş gibi" },
    { kim: "sohbet-genc", metin: "Tabii, ne şartı?", ton: "merak ve tedirginlik karışık", efekt: { dosya: "riser.mp3", gecikme: 0.6, ses: 0.3 } },
    { kim: "sohbet-eniste", metin: "Ben de geliyorum.", ton: "gayet doğal, hiçbir şey olmamış gibi", bekle: 0.8, efekt: { dosya: "hit.mp3", ses: 0.55 } },
    { kim: "sohbet-genc", metin: "Enişte, kız arkadaşımla buluşacağım.", ton: "yalvaran, sesi inceleşen" },
    { kim: "sohbet-eniste", metin: "Tamam, ben arkada otururum. Sesim çıkmaz.", ton: "fazla anlayışlı numarası, alaycı" },
    { kim: "sohbet-genc", metin: "Olmaz enişte!", ton: "panik içinde, yüksek sesle", sars: true },
    { kim: "sohbet-eniste", metin: "O zaman araba da olmaz.", ton: "umursamaz, omuz silkerek" },
    { kim: "sohbet-genc", metin: "Peki... Ama sadece arka koltuk.", ton: "pes etmiş, iç çekerek", bekle: 1 },
    { kim: "sohbet-eniste", metin: "Teyzen de geliyor. Börek yaptı.", ton: "son darbeyi vuran, zevkle ve neşeli", sars: true, efekt: { dosya: "success.wav", gecikme: 1.4, ses: 0.4 } },
  ],
};

/* ---------------------------------------------------------------------------------------------
 * Stories 3-12. Theme taken only from a title (BirDublaj); plot, jokes and endings are ours.
 * Spouse chats reuse the married-couple avatar; other avatars are listed in strategy/yaziyor-avatarlar.md.
 * ------------------------------------------------------------------------------------------- */

const HIT = { dosya: "hit.mp3", ses: 0.55 };
const VURGU = { dosya: "logo-hit.wav", ses: 0.45 };
const TADA = { dosya: "success.wav", ses: 0.4, gecikme: 1.2 };

export const Y03YuzukNerede: Hikaye = {
  kisiAdi: "Hanımım",
  kisiFoto: "brand/avatar-evli-cift.png",
  ben: "sohbet-erkek",
  sesKlasoru: "y03-yuzuk-nerede",
  soru: "Yüzüğünüzü en son nerede kaybettiniz?",
  saat: "19:04",
  satirlar: [
    { kim: "sohbet-kadin", metin: "Fotoğrafta yüzüğün yok. Neden?" },
    { kim: "sohbet-erkek", metin: "Hangi fotoğraf?" },
    { kim: "sohbet-kadin", metin: "Halı saha grubuna attığın fotoğraf." },
    { kim: "sohbet-erkek", metin: "Sen o grupta mısın?", sars: true, efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Kaleci Murat'ın karısı ekledi. Soruma cevap ver." },
    { kim: "sohbet-erkek", metin: "Top oynarken parmağım şişiyor aşkım." },
    { kim: "sohbet-kadin", metin: "Geçen hafta düğünde de yoktu." },
    { kim: "sohbet-erkek", metin: "Düğünde halay çektim, yine şişti." },
    { kim: "sohbet-kadin", metin: "Halay parmakla mı çekiliyor?" },
    { kim: "sohbet-erkek", metin: "Lavabonun giderine düşmüş olabilir.", bekle: 0.8 },
    { kim: "sohbet-kadin", metin: "Tesisatçı az önce geldi. İçinden yüzük, iki küpe ve senin kayıp diş fırçan çıktı.", sars: true, efekt: HIT },
    { kim: "sohbet-kadin", metin: "Yüzüğü buzdolabına koydum. Akşama kadar takmazsan yemek de yok." },
  ],
};

export const Y04EDevletSoyAgaci: Hikaye = {
  kisiAdi: "Annem",
  kisiFoto: "brand/avatar/anne.png",
  ben: "sohbet-genc-kiz",
  sesKlasoru: "y04-edevlet-soy-agaci",
  soru: "Sizin anneniz de e-Devlet dedektifi mi?",
  saat: "16:20",
  satirlar: [
    { kim: "sohbet-anne", metin: "Kızım, o çocuğun soyadı neydi?" },
    { kim: "sohbet-genc-kiz", metin: "Hangi çocuk anne?" },
    { kim: "sohbet-anne", metin: "Pazar günü kahveye gelecek olan." },
    { kim: "sohbet-genc-kiz", metin: "Yılmaz. Neden sordun?" },
    { kim: "sohbet-anne", metin: "Hiç. Öyle." },
    { kim: "sohbet-genc-kiz", metin: "Anne, ne yapıyorsun?" },
    { kim: "sohbet-anne", metin: "Teyzen e-Devlet'e bakıyor.", sars: true, efekt: HIT },
    { kim: "sohbet-genc-kiz", metin: "Anne, başkasının e-Devlet'ine bakılmaz!" },
    { kim: "sohbet-anne", metin: "Kendi soy ağacına bakıyor. Akraba çıkmayın diye." },
    { kim: "sohbet-genc-kiz", metin: "Ve?" },
    { kim: "sohbet-anne", metin: "Müjde! Akraba değilsiniz.", efekt: TADA },
    { kim: "sohbet-genc-kiz", metin: "Oh be." },
    { kim: "sohbet-anne", metin: "Ama onun dedesi senin dedene borç vermiş. Hâlâ ödememişiz.", bekle: 0.8, sars: true, efekt: VURGU },
    { kim: "sohbet-anne", metin: "Kahveyi şekersiz yap, borç büyümesin." },
  ],
};

export const Y05SiveDegisen: Hikaye = {
  kisiAdi: "Annem",
  kisiFoto: "brand/avatar/anne.png",
  ben: "sohbet-genc",
  sesKlasoru: "y05-sive-degisen-anne",
  soru: "Annenizin şivesi en çok ne zaman değişiyor?",
  saat: "20:47",
  satirlar: [
    { kim: "sohbet-anne", metin: "Oğlum, neredesin?" },
    { kim: "sohbet-genc", metin: "Kütüphanedeyim anne, ders çalışıyorum." },
    { kim: "sohbet-anne", metin: "Aferin benim aslan oğluma." },
    { kim: "sohbet-anne", metin: "Kütüphanede maç mı var?", bekle: 0.8, sars: true, efekt: VURGU },
    { kim: "sohbet-genc", metin: "Ne maçı anne?" },
    { kim: "sohbet-anne", metin: "Komşunun oğlu stadyumdan fotoğraf attı. Yanında sen varsın." },
    { kim: "sohbet-genc", metin: "Bana benzetmiştir." },
    { kim: "sohbet-anne", metin: "Formanın arkasında adın yazıyor." },
    { kim: "sohbet-genc", metin: "Anne, sakin ol." },
    { kim: "sohbet-anne", metin: "Ula ben sakinum! Sen eve bi gel hele!", sars: true, efekt: HIT },
    { kim: "sohbet-genc", metin: "Anne, şiven değişti." },
    { kim: "sohbet-anne", metin: "Daha değişecek. Akşam ezanından önce evde ol." },
  ],
};

export const Y06BattaniyeSavasi: Hikaye = {
  kisiAdi: "Canımın İçi",
  kisiFoto: "brand/avatar-evli-cift.png",
  ben: "sohbet-erkek",
  sesKlasoru: "y06-battaniye-savasi",
  soru: "Evinizde battaniye kimde kalıyor?",
  saat: "03:12",
  satirlar: [
    { kim: "sohbet-erkek", metin: "Aşkım, uyandın mı?" },
    { kim: "sohbet-kadin", metin: "Saat üç. Neden yazıyorsun? Yanımdasın." },
    { kim: "sohbet-erkek", metin: "Konuşursam uyanırsın diye." },
    { kim: "sohbet-kadin", metin: "Ne istiyorsun?" },
    { kim: "sohbet-erkek", metin: "Battaniyenin tamamı sende." },
    { kim: "sohbet-kadin", metin: "Hayır, değil." },
    { kim: "sohbet-erkek", metin: "Ben şu an paspasın üstünde yatıyorum.", sars: true, efekt: VURGU },
    { kim: "sohbet-kadin", metin: "O zaman biraz çek." },
    { kim: "sohbet-erkek", metin: "Çektim. Battaniyeyle birlikte sen de geldin." },
    { kim: "sohbet-erkek", metin: "Kedi bile benden fazla battaniye alıyor." },
    { kim: "sohbet-kadin", metin: "Kedi de ben de üşüyoruz." },
    { kim: "sohbet-erkek", metin: "Ben de üşüyorum!", sars: true },
    { kim: "sohbet-kadin", metin: "Yarın sana kendi battaniyeni alırım. Şimdi sessiz yaz, tuş sesi geliyor.", efekt: HIT },
  ],
};

export const Y07YapayZekaOdev: Hikaye = {
  kisiAdi: "Ayşe Hoca",
  kisiFoto: "brand/avatar/ogretmen.png",
  ben: "sohbet-genc",
  sesKlasoru: "y07-yapay-zeka-odev",
  soru: "Ödevinizi en son kim yaptı? Dürüst olun!",
  saat: "17:35",
  satirlar: [
    { kim: "sohbet-hoca", metin: "Ödevini okudum Emre." },
    { kim: "sohbet-genc", metin: "Nasıl olmuş hocam?" },
    { kim: "sohbet-hoca", metin: "Çok güzel. Fazla güzel." },
    { kim: "sohbet-genc", metin: "Teşekkür ederim, çok çalıştım." },
    { kim: "sohbet-hoca", metin: "Son cümleyi okuyorum: Başka bir konuda yardımcı olabileceğim bir şey var mı?", sars: true, efekt: HIT },
    { kim: "sohbet-genc", metin: "O benim nezaketim hocam." },
    { kim: "sohbet-hoca", metin: "Ödevin konusu dedenin köyüydü." },
    { kim: "sohbet-genc", metin: "Evet hocam." },
    { kim: "sohbet-hoca", metin: "Dedenin köyünde metro var diye yazmışsın." },
    { kim: "sohbet-genc", metin: "Yeni açıldı hocam." },
    { kim: "sohbet-hoca", metin: "Deden İstanbul'da doğmuş. Köyü yok.", sars: true, efekt: VURGU },
    { kim: "sohbet-genc", metin: "O zaman ödevi dedeme mi yaptırayım?" },
    { kim: "sohbet-hoca", metin: "Dedenle birlikte yarın okula geliyorsunuz." },
  ],
};

export const Y08BankaSifresi: Hikaye = {
  kisiAdi: "Babam",
  kisiFoto: "brand/avatar/baba.png",
  ben: "sohbet-genc",
  sesKlasoru: "y08-banka-sifresi",
  soru: "Babanızın şifresini siz de biliyor musunuz?",
  saat: "11:02",
  satirlar: [
    { kim: "sohbet-baba", metin: "Oğlum, bankanın şifresi ne olsun?" },
    { kim: "sohbet-genc", metin: "Baba, şifreyi bana söyleme!" },
    { kim: "sohbet-baba", metin: "Söylemiyorum, soruyorum." },
    { kim: "sohbet-genc", metin: "Tahmin edilemeyecek bir şey yap." },
    { kim: "sohbet-baba", metin: "Doğum tarihim?" },
    { kim: "sohbet-genc", metin: "Herkesin ilk denediği şey o baba." },
    { kim: "sohbet-baba", metin: "Annenin doğum tarihi?" },
    { kim: "sohbet-genc", metin: "O da ikinci." },
    { kim: "sohbet-baba", metin: "Annenle tanıştığımız gün?" },
    { kim: "sohbet-genc", metin: "İşte bu güzel. Hangi tarih?" },
    { kim: "sohbet-baba", metin: "Bilmiyorum.", bekle: 1, sars: true, efekt: HIT },
    { kim: "sohbet-baba", metin: "Annene sorarsam, şifreden önce beni sıfırlar." },
    { kim: "sohbet-baba", metin: "En iyisi bir iki üç dört yapayım. Kimsenin aklına gelmez.", efekt: VURGU },
  ],
};

export const Y09AzaltarakBirakmak: Hikaye = {
  kisiAdi: "Hayatım",
  kisiFoto: "brand/avatar-evli-cift.png",
  ben: "sohbet-erkek",
  sesKlasoru: "y09-azaltarak-birakmak",
  soru: "Azaltarak bırakmak gerçekten işe yarar mı?",
  saat: "22:15",
  satirlar: [
    { kim: "sohbet-kadin", metin: "Sigarayı bıraktın mı?" },
    { kim: "sohbet-erkek", metin: "Azaltarak bırakıyorum." },
    { kim: "sohbet-kadin", metin: "Dün kaç tane içtin?" },
    { kim: "sohbet-erkek", metin: "On." },
    { kim: "sohbet-kadin", metin: "Bugün?" },
    { kim: "sohbet-erkek", metin: "Dokuz buçuk." },
    { kim: "sohbet-kadin", metin: "Buçuk ne demek?" },
    { kim: "sohbet-erkek", metin: "Yarısını balkonda rüzgâr içti." },
    { kim: "sohbet-kadin", metin: "Bu hızla ne zaman bitiyor?" },
    { kim: "sohbet-erkek", metin: "Hesapladım. İki bin otuz bir, mart.", sars: true, efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Doktor, hemen bırakmazsa merdiven çıkamaz dedi." },
    { kim: "sohbet-erkek", metin: "Asansörlü eve taşınırız." },
    { kim: "sohbet-kadin", metin: "Balkonu olmayan bir eve taşınıyoruz. Kaporayı bile verdim.", sars: true, efekt: HIT },
  ],
};

export const Y10KombiServisi: Hikaye = {
  kisiAdi: "Hayatım",
  kisiFoto: "brand/avatar-evli-cift.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y10-kombi-servisi",
  soru: "Sizce Kombi Servisi kimdi?",
  saat: "23:08",
  satirlar: [
    { kim: "sohbet-kadin", metin: "Telefonunda Kombi Servisi diye biri var." },
    { kim: "sohbet-erkek", metin: "Evet, kombici." },
    { kim: "sohbet-kadin", metin: "Kombici sana gece on birde uyudun mu diye yazıyor." },
    { kim: "sohbet-erkek", metin: "Çok ilgili bir firma." },
    { kim: "sohbet-kadin", metin: "Bizim evde kombi yok Hakan!", sars: true, efekt: HIT },
    { kim: "sohbet-erkek", metin: "Tamam, eski sevgilim. Ama sadece doğum günümü kutladı." },
    { kim: "sohbet-kadin", metin: "Senin doğum günün martta." },
    { kim: "sohbet-erkek", metin: "Geç kaldığını söyledi." },
    { kim: "sohbet-kadin", metin: "Sekiz ay mı?" },
    { kim: "sohbet-erkek", metin: "Kargoyla göndermiş olabilir." },
    { kim: "sohbet-kadin", metin: "Numarasını sildim. Yerine annemin numarasını Kombi Servisi diye kaydettim.", bekle: 0.8 },
    { kim: "sohbet-kadin", metin: "Artık gece on birde o yazacak.", efekt: TADA },
  ],
};

export const Y11KapidakiBaba: Hikaye = {
  kisiAdi: "Babam",
  kisiFoto: "brand/avatar/baba.png",
  ben: "sohbet-genc-kiz",
  sesKlasoru: "y11-kapidaki-baba",
  soru: "Sizin babanız da kapının önünde bekler mi?",
  saat: "15:40",
  satirlar: [
    { kim: "sohbet-genc-kiz", metin: "Baba, arkadaşlarım geldi. Odama girme lütfen." },
    { kim: "sohbet-baba", metin: "Tamam kızım, girmiyorum." },
    { kim: "sohbet-genc-kiz", metin: "Kapının önünde de durma." },
    { kim: "sohbet-baba", metin: "Durmuyorum." },
    { kim: "sohbet-genc-kiz", metin: "Kapının altından gölgeni görüyoruz baba.", sars: true, efekt: VURGU },
    { kim: "sohbet-baba", metin: "O gölge annenin." },
    { kim: "sohbet-genc-kiz", metin: "Annem çarşıda." },
    { kim: "sohbet-baba", metin: "O zaman hırsızdır. Ben bir bakayım.", efekt: HIT },
    { kim: "sohbet-genc-kiz", metin: "Baba!", sars: true },
    { kim: "sohbet-baba", metin: "Tamam, gidiyorum. Meyve keseyim mi?" },
    { kim: "sohbet-genc-kiz", metin: "Gerek yok." },
    { kim: "sohbet-baba", metin: "Kestim bile. Kapının önüne bıraktım." },
    { kim: "sohbet-baba", metin: "Tabağı almak için kapıyı açman lazım. Ben de tabağın yanında bekliyorum.", bekle: 0.6, efekt: TADA },
  ],
};

export const Y12PerdeRengi: Hikaye = {
  kisiAdi: "Canımın İçi",
  kisiFoto: "brand/avatar-evli-cift.png",
  ben: "sohbet-erkek",
  sesKlasoru: "y12-perde-rengi",
  soru: "Siz olsanız hangi rengi seçerdiniz?",
  saat: "13:26",
  satirlar: [
    { kim: "sohbet-kadin", metin: "Perde için iki renk attım. Hangisi?" },
    { kim: "sohbet-erkek", metin: "İkisi de güzel." },
    { kim: "sohbet-kadin", metin: "Birini seçmen lazım." },
    { kim: "sohbet-erkek", metin: "Soldaki." },
    { kim: "sohbet-kadin", metin: "Neden soldaki?" },
    { kim: "sohbet-erkek", metin: "Daha perde gibi." },
    { kim: "sohbet-kadin", metin: "İkisi de perde." },
    { kim: "sohbet-erkek", metin: "O zaman sağdaki." },
    { kim: "sohbet-kadin", metin: "Fikrini neden değiştirdin?" },
    { kim: "sohbet-erkek", metin: "Sen neden deyince yanlış seçtiğimi anladım." },
    { kim: "sohbet-kadin", metin: "Bu renklerin adı ne, biliyor musun?" },
    { kim: "sohbet-erkek", metin: "Bej ve bej." },
    { kim: "sohbet-kadin", metin: "Kum beji ve fildişi!", sars: true, efekt: HIT },
    { kim: "sohbet-erkek", metin: "Fildişi olsun. Fil sevimli." },
    { kim: "sohbet-kadin", metin: "Ben kum bejini çoktan aldım zaten. Sadece sormak istedim.", bekle: 0.6, efekt: VURGU },
  ],
};

/* ------------------------------------------------------------------------------------------ */
/* From Y101 on every story follows strategy/yaziyor/KURAL-KITABI.md (owner's binding rules,   */
/* 05.12.2026): fixed characters, lock-screen opening, 28-35 s, no end card, corner face.      */
/* The full delivery sheet of each story is in strategy/senaryolar/<sesKlasoru>.md.            */
/* ------------------------------------------------------------------------------------------ */

// Annem Dosyaları 1. Opening: missed calls.
export const Y101AnnemOnDortArama: Hikaye = {
  kisiAdi: "Annem ❤️",
  kisiFoto: "brand/avatar/anne.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y101-annem-on-dort-arama",
  saat: "11:47",
  acilis: { tur: "cevapsiz", gonderen: "Annem ❤️", sayi: 14 },
  satirlar: [
    { kim: "sohbet-kadin", metin: "Anne dişçideydim! Ne oldu, kötü bir şey mi var?", yuz: "panik" },
    { kim: "sohbet-anne", metin: "Yok kızım. Akşam ne yiyorsun?", yuz: "bikkin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "On dört kere bunu sormak için mi aradın?" },
    { kim: "sohbet-anne", metin: "Açmayınca merak ettim, iş yerini aradım.", yuz: "saskin", sars: true, efekt: HIT },
    { kim: "sohbet-kadin", metin: "Anne! İş yerimi mi aradın?", yuz: "panik" },
    { kim: "sohbet-anne", metin: "Müdürün çok tatlı adammış. Yarım saat konuştuk.", tur: "sesli", sesliSure: "4:37", yuz: "bikkin" },
    { kim: "sohbet-anne", metin: "Bebeklik fotoğraflarını gönderdim, çok beğendi.", yuz: "panik", sars: true, efekt: HIT },
    { kim: "sohbet-kadin", metin: "Anne, o benim müdürüm!" },
    { kim: "sohbet-anne", metin: "Biliyorum. Pazar günü yemeğe geliyor.", yuz: "saskin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Ne? Ben onunla ne konuşacağım?" },
    { kim: "sohbet-anne", metin: "Sen bir şey deme. Müdürün seni arıyor, açsana!", yuz: "panik", sars: true, efekt: HIT },
  ],
};

// Enişte Dosyaları 1. Opening: a message notification (his habit: "Ne istiyorsun?").
export const Y102EnisteNakliyat: Hikaye = {
  kisiAdi: "Enişte",
  kisiFoto: "brand/avatar/eniste.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y102-eniste-nakliyat",
  saat: "20:15",
  acilis: { tur: "bildirim", gonderen: "Enişte" },
  satirlar: [
    { kim: "sohbet-eniste", metin: "Ne istiyorsun? Üç kere aramışsın." },
    { kim: "sohbet-kadin", metin: "Cumartesi taşınıyorum. Kamyonetini verebilir misin?" },
    { kim: "sohbet-eniste", metin: "Veririm. Benzini senden.", yuz: "normal" },
    { kim: "sohbet-eniste", metin: "Köprü parası da senden. Gidiş dönüş.", yuz: "bikkin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Olur enişte." },
    { kim: "sohbet-eniste", metin: "Şoför de ben olurum. Öğle yemeği senden, Adana kebap.", yuz: "saskin" },
    { kim: "sohbet-kadin", metin: "Tamam, kebap da benden.", yuz: "bikkin" },
    { kim: "sohbet-eniste", metin: "Kolileri de taşırım. Kat başı yüz lira.", yuz: "saskin", sars: true, efekt: HIT },
    { kim: "sohbet-kadin", metin: "Enişte, yeni ev beşinci kat!", yuz: "panik" },
    { kim: "sohbet-eniste", metin: "O zaman beş yüz. Asansör varsa indirim var." },
    { kim: "sohbet-kadin", metin: "Nakliyeci her şey dahil bin lira istedi.", yuz: "sinsi", efekt: VURGU },
    { kim: "sohbet-eniste", metin: "Ben bin dokuz yüz diyorum, akraba indirimiyle. Başka ne istiyorsun?", yuz: "panik", sars: true, efekt: HIT },
  ],
};

// Kemal Bey Dosyaları 1. Opening: a voice message (his habit: "Müsait misin? Kısa bir konu var").
export const Y103KemalBeyKombi: Hikaye = {
  kisiAdi: "Ev Sahibi Kemal Bey",
  kisiFoto: "brand/avatar/ev-sahibi.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y103-kemal-bey-kombi",
  saat: "08:42",
  acilis: { tur: "sesli", gonderen: "Ev Sahibi Kemal Bey", sure: "3:12" },
  satirlar: [
    { kim: "sohbet-ev-sahibi", metin: "Müsait misin kızım? Kısa bir konu var.", tur: "sesli", sesliSure: "3:12" },
    { kim: "sohbet-kadin", metin: "Kemal Bey, üç dakikalık sesli mesaj kısa mı?", yuz: "bikkin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Ben de yazacaktım, kombi iki gündür çalışmıyor." },
    { kim: "sohbet-ev-sahibi", metin: "Biliyorum kızım, ondan yazdım.", yuz: "normal" },
    { kim: "sohbet-kadin", metin: "Tamirci mi geliyor?" },
    { kim: "sohbet-ev-sahibi", metin: "Yok. Kombi eskiymiş, yenisini aldım.", yuz: "saskin" },
    { kim: "sohbet-kadin", metin: "Kemal Bey, çok teşekkür ederim!", yuz: "normal" },
    { kim: "sohbet-ev-sahibi", metin: "Rica ederim. Yeni kombi otuz bin lira.", yuz: "saskin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Bunu bana neden söylüyorsunuz?", yuz: "panik" },
    { kim: "sohbet-ev-sahibi", metin: "Kiraya ekledim. Ayda bin lira, sonsuza kadar.", yuz: "panik", sars: true, efekt: HIT },
    { kim: "sohbet-kadin", metin: "Otuz ay sonra kombi benim mi oluyor?", yuz: "sinsi" },
    { kim: "sohbet-ev-sahibi", metin: "Yok kızım. Bir de kısa bir konu var, müsait misin?", yuz: "panik", sars: true, efekt: HIT },
  ],
};

// Aile Grubu 1. Opening: a group message. Members: Annem, Babam, Enişte (fixed voices) and the phone owner.
const AILE_GRUBU = {
  "sohbet-anne": { ad: "Annem ❤️", renk: "#D6336C" },
  "sohbet-baba": { ad: "Babam", renk: "#1C7ED6" },
  "sohbet-eniste": { ad: "Enişte", renk: "#E8590C" },
} as const;

export const Y104AileGrubuCeyrek: Hikaye = {
  kisiAdi: "Aile Grubu",
  kisiFoto: "brand/avatar/aile-grubu.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y104-aile-grubu-ceyrek",
  saat: "21:05",
  grup: AILE_GRUBU,
  acilis: { tur: "grup", gonderen: "Aile Grubu" },
  satirlar: [
    { kim: "sohbet-anne", metin: "Cumartesi düğüne ne takıyoruz?" },
    { kim: "sohbet-eniste", metin: "Ne istiyorsun? Benden çeyrek çıkmaz.", yuz: "bikkin", efekt: VURGU },
    { kim: "sohbet-anne", metin: "Kızım, sen al. Sonra ödeşiriz.", yuz: "saskin" },
    { kim: "sohbet-kadin", metin: "Anne, geçen bayramdan beri ödeşmedik.", yuz: "bikkin" },
    { kim: "sohbet-baba", metin: "Çeyrek dört bin lira olmuş.", yuz: "saskin" },
    { kim: "sohbet-kadin", metin: "Peki dört bini kim gönderiyor?", yuz: "sinsi" },
    { kim: "sohbet-baba", metin: "Ben gönderirim.", tur: "silindi" },
    { kim: "sohbet-kadin", metin: "Baba, gördüm. Mesajı sildin!", yuz: "sinsi" },
    { kim: "sohbet-baba", metin: "Telefon bozuldu. Kapatıp açıyorum.", yuz: "bikkin" },
    { kim: "sohbet-anne", metin: "Durun! Bizim düğünden kalan çeyrek dolapta duruyor.", yuz: "saskin", sars: true, efekt: HIT },
    { kim: "sohbet-baba", metin: "O çeyreği bize kuzenin annesi takmıştı.", yuz: "panik" },
    { kim: "sohbet-anne", metin: "Daha iyi. Çeyrek evine dönüyor.", yuz: "sinsi", sars: true, efekt: HIT },
  ],
};

// Babam 1. Opening: a notification that names the topic (KURAL-KITABI 4.8). His habit: one-word answers, "kapat aç".
export const Y105BabamEdevlet: Hikaye = {
  kisiAdi: "Babam",
  kisiFoto: "brand/avatar/baba.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y105-babam-edevlet",
  saat: "10:12",
  acilis: { tur: "bildirim", gonderen: "Babam" },
  satirlar: [
    { kim: "sohbet-baba", metin: "Kızım, e-Devlet şifrem neydi?" },
    { kim: "sohbet-kadin", metin: "Baba, bu ay yedinci kez soruyorsun!", yuz: "bikkin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Buzdolabının üstüne yazmıştık ya?" },
    { kim: "sohbet-baba", metin: "Annen buzdolabını sildi.", yuz: "saskin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Tamam, yeni şifre aldım. Bu sefer bir yere yaz.", yuz: "bikkin" },
    { kim: "sohbet-baba", metin: "Yazdım.", yuz: "normal" },
    { kim: "sohbet-kadin", metin: "Nereye yazdın?" },
    { kim: "sohbet-baba", metin: "Aile grubuna.", yuz: "panik", sars: true, efekt: HIT },
    { kim: "sohbet-kadin", metin: "Baba! Grupta kırk kişi var!", yuz: "panik" },
    { kim: "sohbet-baba", metin: "Kırk bir. Enişte de girdi.", yuz: "panik", efekt: VURGU },
    { kim: "sohbet-baba", metin: "Dur, telefonu kapatıp açayım.", yuz: "bikkin" },
    { kim: "sohbet-kadin", metin: "Telefonu değil, mesajı sil baba!", yuz: "panik" },
    { kim: "sohbet-baba", metin: "Sildim. Kızım, e-Devlet şifrem neydi?", yuz: "panik", sars: true, efekt: HIT },
  ],
};

// Annem Dosyaları 2. Opening: a deleted message whose text names the topic before it disappears.
export const Y106AnnemBorek: Hikaye = {
  kisiAdi: "Annem ❤️",
  kisiFoto: "brand/avatar/anne.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y106-annem-borek",
  saat: "19:47",
  acilis: { tur: "silindi", gonderen: "Annem ❤️" },
  satirlar: [
    { kim: "sohbet-anne", metin: "Kapına üç tepsi börek bıraktım.", tur: "silindi" },
    { kim: "sohbet-kadin", metin: "Anne gördüm, neden sildin?", yuz: "saskin" },
    { kim: "sohbet-anne", metin: "Diyettesin ya. Görme diye sildim.", yuz: "bikkin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Kapıda üç tepsi börek duruyor anne!", yuz: "panik" },
    { kim: "sohbet-anne", metin: "Biri ıspanaklı. Sebze, diyete uygun.", yuz: "sinsi", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Diyeti nereden duydun? Kimseye söylemedim.", yuz: "saskin" },
    { kim: "sohbet-anne", metin: "Komşu seni asansörde salatayla görmüş.", yuz: "panik", sars: true, efekt: HIT },
    { kim: "sohbet-kadin", metin: "Anne, komşu her şeyi sana mı anlatıyor?", yuz: "bikkin" },
    { kim: "sohbet-anne", metin: "Anlatıyor. Ona da üç tepsi bıraktım.", yuz: "sinsi" },
    { kim: "sohbet-kadin", metin: "Onun kapısına neden börek bıraktın?", yuz: "saskin" },
    { kim: "sohbet-anne", metin: "O da diyete başlamış. Ona da yazıp sildim.", yuz: "panik", sars: true, efekt: HIT },
  ],
};

export const Y107EnisteBorc: Hikaye = {
  kisiAdi: "Enişte",
  kisiFoto: "brand/avatar/eniste.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y107-eniste-borc",
  saat: "18:26",
  acilis: { tur: "bildirim", gonderen: "Enişte" },
  satirlar: [
    { kim: "sohbet-eniste", metin: "Beş bin lira borç lazım. Faizini ben belirledim." },
    { kim: "sohbet-kadin", metin: "Borcu alan sensin, faizi sen mi belirliyorsun?", yuz: "saskin" },
    { kim: "sohbet-eniste", metin: "Tabii. Sıfır. Akrabadan faiz alınmaz.", yuz: "sinsi", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Peki ne zaman ödeyeceksin?", yuz: "bikkin" },
    { kim: "sohbet-eniste", metin: "Vadeyi de ben belirledim. Bayramdan bayrama.", yuz: "saskin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Hangi bayram enişte?", yuz: "panik" },
    { kim: "sohbet-eniste", metin: "Hangisi denk gelirse.", yuz: "bikkin" },
    { kim: "sohbet-kadin", metin: "Geçen bayram aldığın üç bin ne oldu?", yuz: "sinsi" },
    { kim: "sohbet-eniste", metin: "Onu da ekle, sekiz bin olsun. Yuvarlak dursun.", yuz: "panik", sars: true, efekt: HIT },
    { kim: "sohbet-kadin", metin: "Enişte, borçlu olan ben miyim, sen misin?", yuz: "panik" },
    { kim: "sohbet-eniste", metin: "Faizi ben belirlediğime göre sen. Başka ne istiyorsun?", yuz: "panik", sars: true, efekt: HIT },
  ],
};

export const Y108KemalBeySatilik: Hikaye = {
  kisiAdi: "Ev Sahibi Kemal Bey",
  kisiFoto: "brand/avatar/ev-sahibi.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y108-kemal-bey-satilik",
  saat: "21:05",
  acilis: { tur: "silindi", gonderen: "Ev Sahibi Kemal Bey" },
  satirlar: [
    { kim: "sohbet-ev-sahibi", metin: "Evi satıyorum. Pazar dokuzda alıcı geliyor.", tur: "silindi" },
    { kim: "sohbet-kadin", metin: "Kemal Bey gördüm, neden sildiniz?", yuz: "saskin" },
    { kim: "sohbet-ev-sahibi", metin: "Müsait misin kızım? Kısa bir konu var.", yuz: "bikkin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Evi satıyorsunuz, gördüm dedim ya!", yuz: "panik" },
    { kim: "sohbet-ev-sahibi", metin: "Pazar dokuzda evi sen gezdireceksin. Kahve de yap.", yuz: "saskin" },
    { kim: "sohbet-kadin", metin: "Pazar benim tek tatil günüm!", yuz: "bikkin" },
    { kim: "sohbet-ev-sahibi", metin: "Rutubet sorarlarsa «hiç yok» de.", yuz: "sinsi" },
    { kim: "sohbet-kadin", metin: "Banyo duvarında mantar çıktı Kemal Bey!", yuz: "panik" },
    { kim: "sohbet-ev-sahibi", metin: "Ona «doğal dekor» dersin.", yuz: "saskin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Ev satılırsa ben ne olacağım?", yuz: "panik" },
    { kim: "sohbet-ev-sahibi", metin: "Satmayacağım kızım. Değeri yükselsin diye gösteriyorum.", yuz: "sinsi", efekt: VURGU },
    { kim: "sohbet-ev-sahibi", metin: "Değeri yükselince kira da yükselir. Pazar dokuzda kahve!", yuz: "panik", sars: true, efekt: HIT },
  ],
};

export const Y109AileGrubuKap: Hikaye = {
  kisiAdi: "Aile Grubu",
  kisiFoto: "brand/avatar/aile-grubu.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y109-aile-grubu-kap",
  saat: "23:04",
  grup: AILE_GRUBU,
  acilis: { tur: "grup", gonderen: "Aile Grubu" },
  satirlar: [
    { kim: "sohbet-anne", metin: "Benim mavi saklama kabımı kim aldı?" },
    { kim: "sohbet-kadin", metin: "Gece on birde kap mı anne?", yuz: "saskin" },
    { kim: "sohbet-anne", metin: "Dolma gitsin, kap otuz yıllık.", yuz: "bikkin", efekt: VURGU },
    { kim: "sohbet-eniste", metin: "Dolmayı ben yedim. Kap sanayide, içinde vida var.", yuz: "sinsi" },
    { kim: "sohbet-anne", metin: "Otuz yıllık kabımda vida mı duruyor?", yuz: "panik", sars: true, efekt: HIT },
    { kim: "sohbet-baba", metin: "Hanım, mutfakta yirmi tane kap var.", yuz: "bikkin" },
    { kim: "sohbet-anne", metin: "Onların hiçbiri bizim değil. Hepsi komşunun.", yuz: "saskin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Komşular kaplarını istemiyor mu?", yuz: "saskin" },
    { kim: "sohbet-anne", metin: "İstiyorlar. Kabımı getirene veriyorum.", yuz: "sinsi" },
    { kim: "sohbet-kadin", metin: "Bütün apartman enişteyi bekliyor yani.", yuz: "panik" },
    { kim: "sohbet-eniste", metin: "Mavi kabı veririm. Dolu gelsin, bu sefer sarma olsun.", yuz: "panik", sars: true, efekt: HIT },
  ],
};

export const Y110BabamKumanda: Hikaye = {
  kisiAdi: "Babam",
  kisiFoto: "brand/avatar/baba.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y110-babam-kumanda",
  saat: "20:47",
  acilis: { tur: "bildirim", gonderen: "Babam" },
  satirlar: [
    { kim: "sohbet-baba", metin: "Kızım, televizyonun sesi gitti. Usta çağırayım mı?" },
    { kim: "sohbet-kadin", metin: "Baba dur! Kumandada sessiz tuşuna bastın mı?", yuz: "bikkin" },
    { kim: "sohbet-baba", metin: "Hangi tuş? Kumandada elli tane tuş var.", yuz: "saskin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Üstü çizili hoparlör olan. Kırmızının yanında." },
    { kim: "sohbet-baba", metin: "Bastım, olmadı. Annen de bastı, o da olmadı.", yuz: "bikkin" },
    { kim: "sohbet-kadin", metin: "Kumandayı televizyona doğru tutuyor musunuz?", yuz: "saskin" },
    { kim: "sohbet-baba", metin: "Tutuyoruz. Annen kumandayı yere de vurdu.", yuz: "panik", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Baba, kumandayı dövmeyin! Fişi çekip takın.", yuz: "panik" },
    { kim: "sohbet-baba", metin: "Çektim. Garanti olsun diye modemi de çektim.", yuz: "sinsi", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Baba, şimdi internet de gitti!", yuz: "panik" },
    { kim: "sohbet-baba", metin: "Usta geldi. Kumandanın pili bitmiş. Servis ücreti beş yüz lira.", yuz: "panik", sars: true, efekt: HIT },
  ],
};

export const Y111AnnemMaydanoz: Hikaye = {
  kisiAdi: "Annem ❤️",
  kisiFoto: "brand/avatar/anne.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y111-annem-maydanoz",
  saat: "17:42",
  acilis: { tur: "silindi", gonderen: "Annem ❤️" },
  satirlar: [
    { kim: "sohbet-anne", metin: "Gelirken bir demet maydanoz al.", tur: "silindi" },
    { kim: "sohbet-anne", metin: "Sildim, çünkü liste uzayacak.", yuz: "saskin", efekt: VURGU },
    { kim: "sohbet-anne", metin: "Yanına iki kilo domates, bir kova yoğurt.", yuz: "bikkin" },
    { kim: "sohbet-kadin", metin: "Anne, işten çıktım. Minibüsle geliyorum!", yuz: "panik" },
    { kim: "sohbet-anne", metin: "Minibüs pazarın önünden geçiyor. İn, kabak bak.", yuz: "saskin", efekt: VURGU },
    { kim: "sohbet-anne", metin: "Kasap da orada. Yarım kilo kıyma, yağsız.", yuz: "bikkin" },
    { kim: "sohbet-anne", metin: "Halıcıya da uğra, salon halısı yıkanmış.", yuz: "sinsi", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Anne, halıyla minibüse binemem!", yuz: "panik" },
    { kim: "sohbet-anne", metin: "Maydanozu halının üstüne koy, ezilmesin.", yuz: "panik", sars: true, efekt: HIT },
  ],
};

export const Y112AileGrubuArama: Hikaye = {
  kisiAdi: "Aile Grubu",
  kisiFoto: "brand/avatar/aile-grubu.png",
  ben: "sohbet-kadin",
  sesKlasoru: "y112-aile-grubu-arama",
  saat: "21:12",
  grup: AILE_GRUBU,
  acilis: { tur: "grup", gonderen: "Aile Grubu" },
  satirlar: [
    { kim: "sohbet-anne", metin: "Bugün kimse aramadı. Sorun değil." },
    { kim: "sohbet-kadin", metin: "Anne, sabah aradım, yarım saat konuştuk!", yuz: "saskin" },
    { kim: "sohbet-anne", metin: "Sabah araması sayılmaz. Akşam aranır.", yuz: "bikkin", efekt: VURGU },
    { kim: "sohbet-eniste", metin: "Anne, ben öğlen aradım, açmadın.", yuz: "sinsi" },
    { kim: "sohbet-anne", metin: "Damat araması da sayılmaz.", yuz: "saskin", efekt: VURGU },
    { kim: "sohbet-kadin", metin: "Tamam, şimdi arıyorum!", yuz: "panik" },
    { kim: "sohbet-anne", metin: "Şimdi olmaz, dizim başladı. Reklamda ara.", yuz: "bikkin", efekt: VURGU },
    { kim: "sohbet-baba", metin: "Hanım, ben yanındayım zaten.", yuz: "saskin" },
    { kim: "sohbet-anne", metin: "Yanımdasın ama aramıyorsun.", yuz: "panik", bekle: 0.6, sars: true, efekt: HIT },
  ],
};

/* Stories Y13-Y100 live in strategy/yaziyor/parti-*.json in a compact form:
 * { id, ad (chat header), foto (public/brand/avatar/<foto>.png), ben, o (the two characters), saat, soru,
 *   s: ["b|text", "o|text", ...] } where b = the phone's owner, o = the other person, and flags before the
 *   "|" add timing and sound: ! shake + hit, * accent hit, + "tada" after the line, ~ short pause before it.
 * scripts/yaziyor_toplu.py reads the same files. */
type KisaHikaye = { id: string; ad: string; foto: string; ben: string; o: string; saat: string; soru: string; s: string[] };

export const klasorAdi = (id: string) => id.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

const ac = (k: KisaHikaye): { id: string; hikaye: Hikaye } => ({
  id: k.id,
  hikaye: {
    kisiAdi: k.ad,
    kisiFoto: `brand/avatar/${k.foto}.png`,
    ben: k.ben,
    sesKlasoru: klasorAdi(k.id),
    saat: k.saat,
    soru: k.soru,
    satirlar: k.s.map((satir): SohbetSatiri => {
      const i = satir.indexOf("|");
      const kod = satir.slice(0, i);
      return {
        kim: kod.includes("b") ? k.ben : k.o,
        metin: satir.slice(i + 1),
        ...(kod.includes("~") ? { bekle: 0.6 } : {}),
        ...(kod.includes("!") ? { sars: true, efekt: HIT } : {}),
        ...(kod.includes("*") ? { efekt: VURGU } : {}),
        ...(kod.includes("+") ? { efekt: TADA } : {}),
      };
    }),
  },
});

/** Every story, in publishing order. Root.tsx makes one composition per entry. */
export const HIKAYELER: readonly { id: string; hikaye: Hikaye }[] = [
  { id: "Y01BirTaneEkmek", hikaye: Y01BirTaneEkmek },
  { id: "Y02EnistedenAraba", hikaye: Y02EnistedenAraba },
  { id: "Y03YuzukNerede", hikaye: Y03YuzukNerede },
  { id: "Y04EDevletSoyAgaci", hikaye: Y04EDevletSoyAgaci },
  { id: "Y05SiveDegisen", hikaye: Y05SiveDegisen },
  { id: "Y06BattaniyeSavasi", hikaye: Y06BattaniyeSavasi },
  { id: "Y07YapayZekaOdev", hikaye: Y07YapayZekaOdev },
  { id: "Y08BankaSifresi", hikaye: Y08BankaSifresi },
  { id: "Y09AzaltarakBirakmak", hikaye: Y09AzaltarakBirakmak },
  { id: "Y10KombiServisi", hikaye: Y10KombiServisi },
  { id: "Y11KapidakiBaba", hikaye: Y11KapidakiBaba },
  { id: "Y12PerdeRengi", hikaye: Y12PerdeRengi },
  ...([...parti1, ...parti2, ...parti3, ...parti4] as KisaHikaye[]).map(ac),
  { id: "Y101AnnemOnDortArama", hikaye: Y101AnnemOnDortArama },
  { id: "Y102EnisteNakliyat", hikaye: Y102EnisteNakliyat },
  { id: "Y103KemalBeyKombi", hikaye: Y103KemalBeyKombi },
  { id: "Y104AileGrubuCeyrek", hikaye: Y104AileGrubuCeyrek },
  { id: "Y105BabamEdevlet", hikaye: Y105BabamEdevlet },
  { id: "Y106AnnemBorek", hikaye: Y106AnnemBorek },
  { id: "Y107EnisteBorc", hikaye: Y107EnisteBorc },
  { id: "Y108KemalBeySatilik", hikaye: Y108KemalBeySatilik },
  { id: "Y109AileGrubuKap", hikaye: Y109AileGrubuKap },
  { id: "Y110BabamKumanda", hikaye: Y110BabamKumanda },
  { id: "Y111AnnemMaydanoz", hikaye: Y111AnnemMaydanoz },
  { id: "Y112AileGrubuArama", hikaye: Y112AileGrubuArama },
];
