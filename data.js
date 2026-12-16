/* Abuela Gastronomi — demo içerik verisi (brief v0.3, sayfa 3).
   Gerçek sitede bu alanlar içerik yönetiminden gelir (brief 8). */

window.SITE = {
  // WhatsApp numarası tek ayardan değişir (ör. "905xxxxxxxxx"). Boşken wa.me kişi seçtirir.
  whatsapp: "",
  generalMessage: "Merhaba Abuela, sipariş vermek istiyorum.",
};

window.CATEGORIES = [
  { slug: "kahvaltiliklar", name: "Kahvaltılıklar", desc: "Sabah sofrasının olmazsa olmazları; Abuela'nın kilerinden.", icon: "sucuk", count: "lezzet" },
  { slug: "el-lezzetleri", name: "El Lezzetleri", desc: "Hamuru açılan, yaprağı sarılan, şerbeti dökülen; hepsi el emeği.", icon: "manti", count: "lezzet" },
  { slug: "kuruyemisler", name: "Kuruyemişler", desc: "Çay saatinin, misafirin, uzun sohbetlerin eşlikçisi.", icon: "nut", count: "lezzet" },
];

const U = { kg: "Kiloyla satılır", adet: "Adetle satılır", paket: "Paketle satılır", ph: "[Satış birimi]" };

function ph(cat, slug, name, icon) {
  return { cat, slug, name, icon, unit: "ph", placeholder: true,
    short: "[Kısa açıklama].", note: "", msg: "İyi günler, [ürün] [birimi] kaç TL?" };
}

window.PRODUCTS = [
  // ---- Kahvaltılıklar (8) ----
  { cat: "kahvaltiliklar", slug: "sucuk", name: "Sucuk", icon: "sucuk", unit: "kg", gen: "Sucuğun",
    short: "Kahvaltı sofralarının baş tacı.",
    long: "Tavada cızırdadığı an kokusu bütün evi sarar. Yumurtanın yanına, tostun içine, sabahın ilk lokmasına.",
    note: "Tavada cızırdasın, kokusu sokağa çıksın.", msg: "İyi günler, sucuğun kilosu kaç TL?" },
  { cat: "kahvaltiliklar", slug: "tereyagi", name: "Tereyağı", icon: "butter", unit: "kg", gen: "Tereyağının",
    short: "Sıcak ekmeğin en iyi arkadaşı.", long: "Sıcak ekmeğin üstünde yavaşça eriyen, gerçek tereyağı.",
    note: "Ekmeği sıcak, yağı bol olsun.", msg: "İyi günler, tereyağının kilosu kaç TL?" },
  { cat: "kahvaltiliklar", slug: "kavurma", name: "Kavurma", icon: "pot", unit: "kg", gen: "Kavurmanın",
    short: "Kendi yağında, sabırla kavrulmuş.", long: "Kendi yağında, kısık ateşte sabırla kavrulmuş. Yumurtayla kır, pilavın üstüne koy.",
    note: "Kışın kilerin en kıymetlisi.", msg: "İyi günler, kavurmanın kilosu kaç TL?" },
  ph("kahvaltiliklar", "kahvaltilik-1", "[Kahvaltılık ürün 1]", "jar"),
  ph("kahvaltiliklar", "kahvaltilik-2", "[Kahvaltılık ürün 2]", "jar"),
  ph("kahvaltiliklar", "kahvaltilik-3", "[Kahvaltılık ürün 3]", "jar"),
  ph("kahvaltiliklar", "kahvaltilik-4", "[Kahvaltılık ürün 4]", "jar"),
  ph("kahvaltiliklar", "kahvaltilik-5", "[Kahvaltılık ürün 5]", "jar"),

  // ---- El Lezzetleri (9) ----
  { cat: "el-lezzetleri", slug: "manti", name: "Mantı", icon: "manti", unit: "kg", gen: "Mantının",
    short: "Minik minik kapatılmış, sabırla hazırlanan ev mantısı. Kaynat, sosunu dök, sofraya koy.",
    long: "Minik minik kapatılmış, sabırla hazırlanan ev mantısı. Kaynat, sosunu dök, sofraya koy. Kalabalık sofralar ve hafta sonu öğleleri için.",
    note: "“Bir kaşıkta kırk mantı!”", msg: "İyi günler, mantının kilosu kaç TL?" },
  { cat: "el-lezzetleri", slug: "sarma", name: "Sarma", icon: "sarma", unit: "kg", gen: "Sarmanın",
    short: "İncecik sarılmış yaprak sarma, zeytinyağıyla.", long: "Yapraklar tek tek, incecik sarılır. Zeytinyağıyla, limonla, soğuk ya da ılık.",
    note: "Parmak kadar, ince ince.", msg: "İyi günler, sarmanın kilosu kaç TL?" },
  { cat: "el-lezzetleri", slug: "icli-kofte", name: "İçli Köfte", icon: "kofte", unit: "adet", gen: "İçli Köftenin",
    short: "İnce kabuğu, bol iç harcıyla.", long: "İnce bulgur kabuğu, cevizli ve bol iç harcı. Kızart ya da haşla, sıcak sıcak ye.",
    note: "Kabuğu ince, içi bol.", msg: "İyi günler, içli köftenin tanesi kaç TL?" },
  { cat: "el-lezzetleri", slug: "eriste", name: "Erişte", icon: "eriste", unit: "kg", gen: "Eriştenin",
    short: "Çorbaya, pilava, sofraya: ev eriştesi.", long: "Yumurtalı hamur, oklavayla açılır, güneşte kurutulur. Çorbaya, pilava, sofraya.",
    note: "Kışlık hazır.", msg: "İyi günler, eriştenin kilosu kaç TL?" },
  { cat: "el-lezzetleri", slug: "sivrihisar-baklavasi", name: "Sivrihisar Baklavası", icon: "baklava", unit: "kg", gen: "",
    short: "Kat kat açılmış yufka, çıtır çıtır. Bayram sabahlarının o tanıdık kokusu.",
    long: "Kat kat açılmış yufka, çıtır çıtır. Bayram sabahlarının o tanıdık kokusu, şimdi her gün sofranızda.",
    note: "Bayramı beklemeye gerek yok.", msg: "İyi günler, Sivrihisar baklavasının kilosu kaç TL?" },
  { cat: "el-lezzetleri", slug: "kruvasan", name: "Kruvasan", icon: "croissant", unit: "adet", gen: "Kruvasanın",
    short: "Kat kat, çıtır çıtır kruvasan.", long: "Tereyağlı, kat kat açılmış hamur. Fırından çıktığı gibi çıtır.",
    note: "Kahvenin yanına.", msg: "İyi günler, kruvasanın tanesi kaç TL?" },
  ph("el-lezzetleri", "hamur-isi-1", "[Hamur işi 1]", "hamur"),
  ph("el-lezzetleri", "hamur-isi-2", "[Hamur işi 2]", "hamur"),
  { cat: "el-lezzetleri", slug: "met-helvasi", name: "Met Helvası", icon: "helva", unit: "kg", gen: "Met Helvasının",
    short: "Eskişehir'in kendine has tatlısı, bol köpüklü. Çayın yanına bir kaşık yeter.",
    long: "Eskişehir'in kendine has tatlısı, bol köpüklü. Çayın yanına bir kaşık yeter.",
    note: "Eskişehir'den sevgiyle.", msg: "İyi günler, met helvasının kilosu kaç TL?" },

  // ---- Kuruyemişler (5) ----
  ph("kuruyemisler", "kuruyemis-1", "[Kuruyemiş 1]", "nut"),
  ph("kuruyemisler", "kuruyemis-2", "[Kuruyemiş 2]", "nut"),
  ph("kuruyemisler", "kuruyemis-3", "[Kuruyemiş 3]", "nut"),
  ph("kuruyemisler", "kuruyemis-4", "[Kuruyemiş 4]", "nut"),
  ph("kuruyemisler", "kuruyemis-5", "[Kuruyemiş 5]", "nut"),
];

// Ana sayfa seçkisi (2 öne çıkan + 3 kart) ve ilk ekran slaytları
window.HOME_PICKS = { featured: ["manti", "sivrihisar-baklavasi"], cards: ["sucuk", "sarma", "tereyagi"] };
window.HERO_SLIDES = ["manti", "sivrihisar-baklavasi", "sucuk", "sarma", "@kahve"];

// Kahvelerimiz (ek dosya) — bilgiler müşteriden gelecek; şimdilik yer tutucu (No. 01–10)
// forms: ["çekirdek","çekilmiş"] ya da tek seçenek (ör. ["çekilmiş"]) → seçici yerine etiket
window.COFFEES = Array.from({ length: 10 }, (_, i) => ({
  cat: "kahvelerimiz", slug: "kahve-" + (i + 1), no: String(i + 1).padStart(2, "0"),
  name: "[Kahve adı]", origin: "[Köken]", roast: "[Kavrum derecesi]",
  short: i === 0 || i === 4 ? "[Tat notları — ör. 3 kısa ifade]" : "[Tat notları]",
  pack: "[ör. 250 g]", icon: "bean", unit: "paket", coffee: true,
  forms: ["çekirdek", "çekilmiş"],
  msg: "İyi günler, [Kahve adı] kahvesinin {form} paketi kaç TL?",
}));

window.UNITS = U;
