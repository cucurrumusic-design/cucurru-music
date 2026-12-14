# Cucurru Music

Static website for Cucurru Music (San Diego), hosted on GitHub Pages.

## Pages

| Page     | File                          |
| -------- | ----------------------------- |
| Home     | `index.html`                  |
| About    | `about/index.html`            |
| Services | `services-content/index.html` |
| Contact  | `contact/index.html`          |

Shared styles are in `assets/css/site.css`, behaviour (mobile menu, accordion, forms) in `assets/js/site.js`, and images in `assets/img/`.

## Contact forms

GitHub Pages can't receive form submissions. By default, submitting a form opens the visitor's email app with the message pre-filled and addressed to `CONTACT_EMAIL` in `assets/js/site.js`.

To receive submissions directly instead, create a form with a service such as [Formspree](https://formspree.io), then paste its endpoint URL into `FORM_ENDPOINT` at the top of `assets/js/site.js`.

## Editing

Edit the HTML files directly and push to `main`; GitHub Pages republishes automatically within a minute or two. The header and footer are repeated in each page, so change them in all four files.
