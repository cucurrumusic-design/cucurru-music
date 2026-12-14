# Hadley Rentz — Music Therapy & Live Music

Personal website for Hadley Rentz, a bilingual, board-certified music therapist and musician in San Diego. Hosted on GitHub Pages.

## Pages

| Page  | File               | Notes                                                                 |
| ----- | ------------------ | --------------------------------------------------------------------- |
| Home  | `index.html`       | Hero, La Opinión feature (photo: Alejandro López / La Opinión), Services (`#services`), Contact (`#contact`) |
| About | `about/index.html` | Story, values, testimonials, contact form                             |

`services-content/` and `contact/` redirect to `#services` and `#contact` on the home page, so old links keep working.

Styles are in `assets/css/style.css`, behaviour (mobile menu, contact form) in `assets/js/main.js`, and photos in `assets/img/`.

## Reference copy of the original site

`original/` holds a copy of the earlier Squarespace site (Cucurru Music) for reference. It is published at `/original/` but not linked from the new site.

## Contact form

GitHub Pages can't receive form submissions. By default, "Send message" opens the visitor's email app with the message pre-filled and addressed to `CONTACT_EMAIL` in `assets/js/main.js`.

To receive submissions directly instead, create a form with a service such as [Formspree](https://formspree.io), then paste its endpoint URL into `FORM_ENDPOINT` at the top of `assets/js/main.js`.

## Editing

Edit the HTML directly and push to `main`; GitHub Pages republishes within a minute or two. The header, footer and contact form appear on both pages, so change them in both files.
