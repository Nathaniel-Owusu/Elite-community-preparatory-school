# Elite Community Preparatory School — Frontend

Project frontend (Step 1): initial project setup for a modern, responsive school website.

Structure created:

- `index.html`: Main landing page. Links Bootstrap 5 from CDN and `css/styles.css` and `js/scripts.js`.
- `css/styles.css`: Custom styles and brand variables.
- `js/scripts.js`: Small script to set footer year and initialize UI.
- `assets/`: Place images (e.g., `school-photo.jpg`) and other media here.

Note: I found a saved logo file at the project root named `logo.jpeg`. It's currently referenced directly by `index.html`. You can move it into an `assets/` folder later if you prefer.

Also: your school building photo (`school building.jpeg`) is in the project root and is used in the homepage hero.

New: Added `about.html` — a dedicated About page with Vision, Mission, History, and contact info. Navbar now links to this page.

Headteacher placeholder: added `assets/headteacher-placeholder.svg` and a Headteacher's Message card on the homepage (`index.html`). Replace the placeholder with a real portrait by placing the image in `assets/` and updating the `src` if desired.

How Bootstrap is linked:

The project uses the Bootstrap 5 CDN in `index.html`:

```
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
```

And the JS bundle at the end of the body:

```
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
```

Next steps:

1. Build homepage content blocks (hero completed), then create About/Admissions/Contact pages.
2. Add images to `assets/` and refine styles.
3. New: Added `contact.html` — dedicated contact & location page with embedded Google Map and a client-side contact form (no backend). The homepage `Contact` navbar now points to `contact.html` and the homepage contact block shows a small map as well.
