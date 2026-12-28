# senaecelik.github.io

Sena Çelik'in kişisel portfolyosu. Astro ile yazılmış statik bir site; Türkçe (`/`) ve İngilizce (`/en/`).

## İçeriği düzenleme

Bütün metinler iki dosyada durur, kod bilmeye gerek yok:

- `src/i18n/tr.json` Türkçe
- `src/i18n/en.json` İngilizce

Proje, yazı veya bağlantı eklemek için ilgili listeye bir kayıt ekleyin. `{kelime}` biçimi, o kelimeyi vurgular.
Değişikliği `main` dalına kaydetmeniz yeterli, site GitHub Actions ile kendiliğinden yayınlanır.

## Geliştirme

```bash
npm install
npm run dev      # yerel önizleme
npm run build    # dist/ klasörüne üretir
```

## Yapı

- `src/components/Page.astro` sayfanın bütün bölümleri (her bölüm bir sekme)
- `src/styles/global.css` tasarım (renkler, yazı tipleri, hareket)
- `src/scripts/main.js` sekme geçişleri (telefon ve sol panel), tema ve animasyonlar
- `public/` ikonlar, paylaşım görseli, yazı tipleri

Eski Flutter sürümü `eski-site` dalında ve git geçmişinde durur.
