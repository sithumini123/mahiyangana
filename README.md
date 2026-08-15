# Mahiyangana · Village Identity Geo-Platform

A 5-page static site built for PL1106 Assignment 2 (Web-Based Geo-Platform for Village Identity).

## Structure
```
index.html        Home
about.html         Heritage, land, and people
places.html        Filterable list of points of interest
geoportal.html     Interactive Leaflet map (layers, search, GeoJSON export)
contact.html       Community feedback form + comment section
css/style.css      All styling (single stylesheet)
js/main.js         Shared nav + scroll-reveal behaviour
js/geo.js          Geoportal map logic
js/places.js        Places page filtering
js/contact.js      Feedback form → comment list
data/mahiyangana.geojson   Sample point dataset (also embedded in geo.js)
```

## Before you submit
1. **Add real photos** — this build uses SVG/gradient placeholders instead of
   photographs so nothing is copied without rights. Drop your own images into
   `images/` and reference them (e.g. in the hero, about, and place cards) —
   credit any source that isn't your own photo, per the assignment's citation
   rule.
2. **Check/adjust coordinates** in `data/mahiyangana.geojson` and `js/geo.js`
   — they're placed from general knowledge of the town and should be
   verified/refined against an actual map before submission.
3. **Personalise the copy** — timeline dates, facts, and comments are
   illustrative; replace with anything you can verify or that reflects your
   own research/fieldwork, and cite sources where the brief requires it.

## Hosting (for the "website URL" part of the submission)
Any static host works since there's no backend:
- **GitHub Pages**: push this folder to a repo, enable Pages on the `main`
  branch → free URL in a couple of minutes.
- **Netlify / Vercel**: drag-and-drop this folder in their dashboard for an
  instant URL.

## Submission
Zip this whole folder (as required by the assignment) and submit it together
with the hosted URL by **15-08-2026, 4:00 pm**.
