# Taylor Sanders – UI/UX Portfolio

Keep all files in one folder and open `index.html` in a browser.

## Adding a project
1. Put your image in an `images/` folder (create it next to `index.html`).
2. Open `projects.js` and copy one `{ ... }` block inside the `projects` array (keep a comma between blocks).
3. Fill in `title`, `role`, `description`, `image` (e.g. `"images/my-app.png"`) and `link`.
4. Save and refresh. Cards alternate left/right automatically.

## Other things to personalize
- Email / LinkedIn / Behance links: bottom of `index.html`
- Resume: add `resume.pdf` next to `index.html`
- Colors: variables at the top of `styles.css`

## Poster gallery

The **Poster Design Collection** project opens `posters.html`. Designs are listed in
`posters.js`; the gallery and its design count update automatically from that list.

To add a design:
1. Add the original PDF and a JPG/PNG preview to `posters/` (use filenames without spaces).
2. Copy an entry in the `posters` array in `posters.js` and set its title, category,
   description, preview path, PDF path, and PDF page number.
3. For a multipage PDF, add an entry for each page you want to show, pointing to
   the same PDF with the matching `page` number. Preview images should show the
   full page; the gallery fits them without cropping.

To generate previews locally when Poppler is installed:
```bash
pdftoppm -jpeg -scale-to 1100 -jpegopt quality=88 posters/example.pdf posters/example
```
This creates `example-1.jpg`, `example-2.jpg`, etc. Both poster previews and
**View PDF** links open the original PDF in a new tab. The new project opens its
gallery in the same tab, with links back to selected work. No build is needed.

For a sequence displayed as one gallery card, use only its first-page preview and
link that entry to the complete multipage PDF. The MOHF entry uses this approach:
`posters/mohf-cover.jpg` opens `posters/mohf-collection.pdf`, which contains
MOHF-1_01 through MOHF-1_08 in that order.
