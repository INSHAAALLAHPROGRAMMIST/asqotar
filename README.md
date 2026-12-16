# Asqotar

[asqotar.uz](https://asqotar.uz) saytining kodi: özbek tilidagi ilovalar vitrinasi. Har ilovaga alohida sahifa, yuklab oliş havolalari, maxfiylik siyosati va foydalaniş şartlari.

- **Astro** (statik sayt), 3D karusel faqat CSS bilan.
- Versiyalar va yuklab oliş havolalari sayt yiğilayotganda GitHub release'laridan olinadi.
- **Cloudflare** orqali tarqatiladi.

## Işga tuşiriş

Node 22.23.4 yoki undan yangisi kerak.

```sh
npm ci
npm run dev      # mahalliy körik
npm run check    # turlarni tekşiriş
npm run build    # dist/ papkasiga yiğiş
```

GitHub soatiga 60 tadan körp sörovni rad etsa, `GH_TOKEN` muhit özgaruvçisini bering.

## Qayerda nima bor

| Yöl | Vazifasi |
|---|---|
| `src/data/ilovalar.ts` | ilovalar röyxati va matnlari |
| `src/components/Vitrina.astro` | 3D karusel |
| `src/pages/` | sahifalar |
| `public/ikonka/` | ilova ikonkalari |
| `.github/workflows/deploy.yml` | avtomatik joylaş (`CLOUDFLARE_API_TOKEN` va `CLOUDFLARE_ACCOUNT_ID` sirlari kerak) |

## Litsenziya

Hippocratic License 3.0 va qöşimça şartlar: [LICENSE](LICENSE), özbekça tuşuntirma: [LICENSE-uz.md](LICENSE-uz.md).
