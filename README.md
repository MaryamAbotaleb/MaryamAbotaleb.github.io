# Maryam Abotaleb — portfolio site

Static site. HTML + CSS + one data file. No build step, no server, no database.
Every piece of content lives in `assets/js/data.js`.

---

## 1. Files

```
index.html            home page — the nine sections in spec order
painting.html         one painting page (?id=p01&scene=wall)
assets/css/site.css   all styling, RTL-first, 7 CSS-only preview scenes
assets/js/data.js     ← the only file you edit for content
assets/js/site.js     renders the pages from data.js
assets/img/           cover, logo, favicon, portrait, paintings/
README.md             this file
```

Open `index.html` in a browser to preview. Everything works from `file://`,
no local server needed.

---

## 2. Deploy on GitHub Pages (account `MaryamAbotaleb`)

1. Create a repository named `MaryamAbotaleb.github.io` (public).
2. Upload the **contents** of this folder to the repository root, so that
   `index.html` sits at the top level, next to `assets/`.
3. Repository → **Settings → Pages** → Source: *Deploy from a branch* →
   Branch `main`, folder `/ (root)` → Save.
4. After a minute the site is at `https://maryamabotaleb.github.io/`.

`index.html` must stay at the root. `painting.html?id=…` links work as they are.
A custom domain (e.g. `maryamabotaleb.com`) can be added later in the same
Pages settings screen.

---

## 3. Add a painting

One painting = one object in the `paintings` array in `assets/js/data.js`.

```js
{
  id: "p10",                                  // unique, never reuse
  title: { ar: "اسم اللوحة", en: "Painting name" },
  category: "acrylic",                        // acrylic | digital | illustrator | ai
  image: "assets/img/paintings/p10.jpg",      // put the file in that folder
  size: "٥٠ × ٧٠ سم",
  price: "٤٥٠٠",                              // digits only, currency comes from config
  song: { title: { ar: "اسم الأغنية", en: "Song name" }, url: "https://open.spotify.com/..." },
  description: { ar: "سطر أو سطران عن اللوحة", en: "One or two lines" },
  year: "٢٠٢٥"
}
```

Copy an existing object, change the values, keep the commas. The painting then
appears in section 4 (paintings + songs), in section 5 (prices), in the category
filter, and gets its own page at `painting.html?id=p10` with all seven previews.

Image rules: JPG, longest side 1600 px, sRGB. The card and the previews fit the
image by its own proportions, so portrait, square and landscape all work.

The nine paintings currently in the site (p01–p09) were cut out of photos of
Maryam holding each canvas. The geometry is corrected and nothing is repainted,
but three of them (p07, p08, p09) came from small phone crops and look soft when
shown large. Replacing them with Maryam's own photos of each painting at 1600 px
would fix that. Titles are placeholders ("بدون اسم ١"), and `price`, `size` and
`song` are empty: the site then shows "السعر عند الطلب" and "يُضاف قريبًا".

To remove a painting, delete its object. To reorder, move the object up or down.

**بالعربي — كيف تضيفين لوحة:** افتحي `assets/js/data.js`، انسخي أي لوحة من
`paintings`، الصقيها بعدها، وغيّري `id` والاسم والصورة والسعر. ضعي الصورة في
`assets/img/paintings/` بنفس الاسم المكتوب في `image`.

---

## 4. Swap the cover, logo, portrait, favicon

All in the `config` block at the top of `data.js`:

| What | Key | Notes |
| --- | --- | --- |
| Cover photo (section 1) | `cover.image` | Portrait or landscape both fine, ~2000 px. `cover.position.desktop` / `.mobile` are `object-position` values — they decide which part of the photo stays visible when the screen crops it. Current values keep Maryam and the easel in frame. |
| Header logo | `logo.header` | The flower mark, transparent PNG |
| Footer logo | `logo.full` | The full lockup with the wordmark |
| Favicon | `favicon` | Square PNG |
| Portrait (section 9) | `portrait.image` | JPG, ~1200 × 1500 |

Replacing a file without renaming it needs no code change at all.

---

## 5. Other content

- **Articles** — `articles[]`: `title`, `outlet`, `url`, `date`. Links open in a new tab.
- **Courses** — `courses[]`: title, `audience` (kids / adults), `materials`, `modes`, `meta` (place, group size, price), and the two buttons.
- **Contact** — `contact[]`: WhatsApp, Instagram, Facebook. Each has an `icon`, a `handle` and a `url`. Replace the placeholder number and links before publishing.
- **About** — `about.paragraphs[]`: one string per paragraph.
- **Categories** — `categories[]`: the four circles and the names shown on cards.

---

## 6. Before publishing

1. Replace every placeholder image in `assets/img/` and `assets/img/paintings/`.
2. Replace the WhatsApp number (`https://wa.me/201000000000`) and the Instagram /
   Facebook URLs in `contact[]`.
3. Fill the real painting data: title, size, price, song link and category for
   each painting, then the articles, courses and about text. All nine are filed
   under "Acrylic on canvas" for now, so the other three category circles show
   the empty state until the categories are confirmed.
4. Set `demoMode: false` — this removes the small "content is provisional" note
   in the footer.
5. Set `baseUrl` to the final address.

---

## 7. English later

The site is Arabic-first but built for two languages from the start:

- Every text value is either a plain string or `{ ar: "…", en: "…" }`.
- Add `"en"` to `config.langs` (e.g. `["ar", "en"]`) and the language switch
  appears in the header automatically. `?lang=en` opens the English version and
  the choice is remembered in the browser.
- Fill the `en` side of each value; anything left empty falls back to Arabic.
- The layout mirrors on its own: it uses logical CSS properties, so a
  left-to-right language flips the page without new CSS.

---

## 8. The seven previews (section 5, painting page)

`حائط · كونسول · شنطة · تي شيرت · سجادة · ملاية · كوشن`

Each one is built from CSS shapes (a wall, a console, a tote, a t-shirt, a rug,
a bed sheet, a cushion) and the **same** painting image is placed into it. The
artwork is never cropped, restyled, recoloured or regenerated: the frame adapts
to the painting's own proportions, and the scene changes around it. That is why
the previews cost nothing to load — no image files, no libraries.

---

## 9. What a static GitHub Pages site cannot do

Everything in the spec is implemented. These points are the honest limits of
static hosting, and how each was handled:

1. **No CMS / admin panel.** There is no login and no dashboard on GitHub Pages.
   Content is edited in `data.js` — through the GitHub web editor (pencil icon →
   commit) or by uploading a new file. It is one small block per painting.
   A real CMS would need a server or a paid service (Netlify CMS, Sanity,
   Contentful); the data file is already shaped so one could be attached later
   without touching the layout.
2. **No server-side forms.** A form cannot send email from GitHub Pages. Ordering
   and booking therefore go through direct links: the "اطلب هذه اللوحة" button
   opens WhatsApp with a pre-written message naming the painting, and the contact
   section links straight to WhatsApp, Instagram and Facebook.
3. **No server-side image resizing.** Every image is uploaded at its final size.
   The spec's sizes are respected: cover ~2000 px, paintings 1600 px on the long
   side. If a full-size photo is uploaded the page still works, it is just heavier.
4. **No server-side language negotiation.** Language is a client-side choice
   (`?lang=` and a saved preference), not `/en/` folders. This keeps one copy of
   every page.
5. **No search, no comments, no analytics** unless a third-party script is added.
   None is included, so the site stays fast and needs no cookie notice.
6. **Uppercase wordmark.** The name bar is set in a serif with wide letter spacing
   as the spec asked. If the final logo wordmark differs, `nameBar` in `config`
   is the single place to change it.

---

## 10. What Maryam still needs to supply

- Real images: cover, portrait, and one JPG per painting (1600 px).
- Per painting: title, size, price, song link, one or two lines of description.
- Articles: title, newspaper, link (and date if she wants it shown).
- Courses: place, price, group size, and whether booking is by WhatsApp or message.
- About text (study, experience, artistic life, why art matters to her).
- WhatsApp number, Instagram URL, Facebook URL.
- English translations, when she wants the English version live.

Until these arrive the site runs with visible placeholders and `demoMode: true`.
