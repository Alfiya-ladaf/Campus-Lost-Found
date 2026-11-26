# Campus Lost & Found

A polished, responsive frontend for a college lost-and-found board. Students can report lost or found belongings, search the community board, and connect safely to arrange a handover.

Built with **HTML5, CSS3 and vanilla JavaScript** — no frameworks, no build step, and a local copy of Lucide icons so the UI keeps working offline. All listings and contact details are stored in the browser with `localStorage` for demo purposes.

---

## Run it locally

### Option 1 — VS Code + Live Server (recommended)

1. Open the `campus-lost-found` folder in VS Code.
2. Install the **Live Server** extension by Ritwick Dey if you do not have it yet.
3. In the Explorer, right-click `index.html` → **Open with Live Server**.
4. The site opens at an address such as `http://127.0.0.1:5500/index.html`.

### Option 2 — Any static server

From the project folder:

```bash
python3 -m http.server 5500
```

Then visit <http://127.0.0.1:5500/index.html>.

> A local server is recommended. Opening `index.html` directly as a file also mostly works in modern browsers, but using a server gives you predictable URLs and browser storage behaviour.

No installation, package manager or build command is required.

---

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Hero, live statistics, recently reported items, “how it works”, and calls to action. |
| `browse.html` | Full item board with keyword search, Lost/Found filters, category filters, sort order, result counts and empty states. |
| `report-lost.html` | Validated lost-item form with photo upload/preview, live listing preview and success confirmation. |
| `report-found.html` | The same form experience for found items, with found-specific labels and guidance. |
| `item-details.html` | Full listing view, photo lightbox, safe contact panel, sharing, status tracking and delete confirmation. |

---

## Features

- **Fully responsive** layouts for desktop, tablet and mobile, with an animated mobile navigation drawer.
- **Light and dark themes** with the choice remembered across visits.
- **Live statistics** for lost, found, reunited and active items, calculated from saved listings.
- **Search and filtering** by keyword, category and listing type, plus newest/oldest sorting. Filters are synced to the URL.
- **Real form validation** for every required field, including dates, email and phone rules.
- **Photo support** with drag-and-drop, client-side resizing/compression, previews and removal.
- **Smooth feedback** through toasts, inline errors, loading states, success panels and empty states.
- **Safe contact reveal** in a modal rather than printing personal details in the listing.
- **Status tracking** — mark an item as reunited or move it back to active.
- **Delete confirmation** modal followed by a flash message on the browse page.
- **Shareable listings** using the Web Share API where available, with clipboard fallback.
- **Twelve demo listings** covering multiple categories, relative dates and two reunited items.
- **Local Lucide icons** and hand-made SVG illustrations for every demo item.

---

## Project structure

```
campus-lost-found/
├── index.html
├── browse.html
├── report-lost.html
├── report-found.html
├── item-details.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── lucide.min.js      # local Lucide UMD bundle
│   ├── app.js             # seed data, storage, shared UI helpers, home page
│   ├── browse.js          # search, filters, sorting, URL state
│   ├── forms.js           # validation, uploads, success flow
│   └── details.js         # details rendering, contact, share, status, delete
├── assets/
│   └── images/            # local SVG illustrations + favicon
└── README.md
```

---

## Demo data and storage

The first visit seeds twelve demo items into:

- `clf_items_v1` — the listing collection
- `clf_theme` — `light` or `dark`
- `clf_contact` — optional saved contact details
- `clf_flash` — one-time toast message after actions such as deletion

To reset the board to the original demo items, open DevTools → **Application** → **Local Storage**, remove `clf_items_v1`, and reload. You can also run:

```js
localStorage.removeItem("clf_items_v1");
location.reload();
```

Because everything is client-side, data is per-browser and per-origin. Clearing site data resets the demo.

### A note on the demo

There is no backend or authentication in this frontend demo. The “Manage this listing” controls and contact details are intentionally open so that every workflow can be demonstrated. Do not enter real sensitive information, and in a production version contact reveal and listing management would be protected by authentication and server-side authorisation.

---

## Tech and assets

- **HTML5 / CSS custom properties / vanilla JavaScript (ES5-compatible patterns)**
- **Lucide v0.468.0** vendored locally in `js/lucide.min.js`
- **Plus Jakarta Sans** loaded from Google Fonts with system fallbacks
- Custom local SVG illustrations in `assets/images/`

Tested in current Chrome, and designed to work in modern Safari, Firefox and Edge.
