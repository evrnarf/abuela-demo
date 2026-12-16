# Abuela Gastronomi — web sitesi demosu

Tasarım dosyalarına (v0.3 TASLAK ve Kahvelerimiz ek dosyası) göre hazırlanmış tıklanabilir demo.

## Sayfalar
- **Ana sayfa** — `index.html`
- **Kategoriler** — `index.html#/kahvaltiliklar`, `#/el-lezzetleri`, `#/kuruyemisler`
- **Ürün detay** — `index.html#/{kategori}/{ürün}` (ör. `#/el-lezzetleri/manti`)
- **Kahvelerimiz** — `kahvelerimiz.html`, kahve detay: `kahvelerimiz.html#/kahve-1` … `kahve-10`
- **KVKK / Çerez** — `index.html#/kvkk`, `index.html#/cerez-politikasi` (taslak, hukuki onay bekliyor)
- **404** — `404.html`

## İçerik nereden değişir?
- `data.js` — WhatsApp numarası, kategoriler, ürünler, birimler, “Fiyat Sor” mesajları, kahveler
- `content.js` — KVKK ve Çerez metinleri, kahve detay bilgileri

Köşeli parantezli alanlar (`[Kahve adı]`, `[Hamur işi 1]` …) müşteriden gelecek bilgilerdir. Fotoğraflar ve logo yer tutucudur.
