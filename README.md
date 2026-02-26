# Candle Store One-Page View

Responsywna strona one-page w stylu sklepu: nagłówek, pełnoszerokościowe zdjęcie główne automatycznie przełączane między 5 zdjęciami, siatka produktów, sekcja "O mnie", social media oraz koszyk zakupów (drawer).

Każda kategoria ma 9 produktów oraz aktywne stronicowanie w sekcji produktów.

## Quick edit

Open `script.js` and edit the `pageData` object:
- `brandName`
- `categories` (Świece, Woski, Zawieszki, Gipsy, Akcesoria)
- `hero` (kicker, title, description, ctaLabel, images)
- `about` (text, points, image)
- `social` (instagram, facebook)
- `footerText`
- `products` (id, title, description, price, image, category)

## Pagination

Liczbę produktów na stronę ustawisz w `script.js` przez stałą `PRODUCTS_PER_PAGE`.

## Image placeholders

Replace local files with your real photos:
- `gallery-1.svg`
- `gallery-2.svg`
- `gallery-3.svg`
- `gallery-4.svg`
- `gallery-5.svg`
- `about-image.svg`
- `product-1.svg`
- `product-2.svg`
- `product-3.svg`

## Run locally

Option 1: open `index.html` directly in your browser.

Option 2: run a local server from this folder:

```powershell
cd .
python -m http.server 8000
```

Then open `http://localhost:8000`.
