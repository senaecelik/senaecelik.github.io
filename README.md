# senaecelik.github.io

Sena Ercihan Çelik'in kişisel portfolyosu. Astro ile yazılmış statik bir site; Türkçe (`/`) ve İngilizce (`/en/`).

## İçeriği düzenleme

Bütün metinler iki dosyada durur, kod bilmeye gerek yok:

- `src/i18n/tr.json` Türkçe
- `src/i18n/en.json` İngilizce

Proje, yazı veya bağlantı eklemek için ilgili listeye bir kayıt ekleyin. `{kelime}` biçimi, o kelimeyi vurgular.
Değişikliği `main` dalına kaydetmeniz yeterli, site GitHub Actions ile kendiliğinden yayınlanır. Medium yazıları da her pazartesi otomatik yenilenir.

## Geliştirme

```bash
npm install
npm run dev      # yerel önizleme
npm run build    # dist/ klasörüne üretir
```

## Yapı

- `src/components/Page.astro` simülatör, ana ekran, uygulamalar ve tarayıcı ekranı
- `src/data/medium.ts` Medium yazılarını derleme sırasında çeker (telefonun içindeki okuyucu)
- `src/data/github.ts` GitHub depolarını derleme sırasında çeker
- `src/styles/global.css` tasarım (renkler, yazı tipleri, hareket)
- `src/scripts/sim.js` uygulama açma/kapama, Kontrol Merkezi, tarayıcı ekranı, konsol ve animasyonlar
- `src/scripts/browser.js` monitördeki tarayıcı penceresi (hakkımda, Medium yazıları, kartlar)
- `public/` ikonlar, paylaşım görseli, yazı tipleri

Eski Flutter sürümü `eski-site` dalında ve git geçmişinde durur.
