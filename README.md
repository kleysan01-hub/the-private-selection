# The Private Selection

An editorial, bilingual property website for The Private Selection, Dubai.

## Preview and hosting
This is a static HTML/CSS/JavaScript site. It is designed to publish through GitHub Pages without a build step or paid hosting.

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. The workflow in `.github/workflows/pages.yml` deploys the site whenever changes are pushed to `main`.
4. The preview will appear at: https://kleysan01-hub.github.io/the-private-selection/

## Content notes
- The public site contains a curated selection only. It does not expose the full internal availability sheet or Softr record IDs.
- The full broker inventory remains on Softr: https://dubai-estate.softr.app
- Listing facts are based on the TPS availability sheet updated 23 December 2026 and listing details supplied by TPS.
- Prices and availability must be reconfirmed before launch. The Address Villas Hillcrest Type 04 listing is shown at AED 23.5M based on the specific listing details supplied; the availability sheet also contains another Hillcrest entry at a different price.
- Property photographs currently reference the supplied Google Drive thumbnails. For public launch, confirm each selected image is shared for public viewing or upload approved optimised copies into this repository.
- Only the Bluewaters PDF is labelled as a brochure. Other media links are labelled as property materials; they are not presented as downloadable brochures unless a PDF is confirmed.
- The enquiry form is a visual prototype and needs the TPS email or WhatsApp endpoint connected before launch.
- Russian and English versions are available via the language toggle.

## Edit content
Update the `properties` and `articles` arrays in `assets/site.js`. Update translations in the `copy` object.

## Design direction
Warm architectural editorial: parchment, olive and forest tones; restrained typography; large property photography; asymmetrical layouts; subtle movement; no retail-style catalogue treatment.
