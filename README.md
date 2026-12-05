# Nancy Wu — Personal Website

Personal website for Nancy Wu, a Computer Science and Robotics student at Johns Hopkins University.

[![Homepage preview](assets/website-preview.png)](https://nancyw994.github.io/)

**[Visit nancyw994.github.io →](https://nancyw994.github.io/)**

## Explore

- **Works** — research and professional experience
- **Projects** — software, AI, and interactive applications
- **Bookshelf** — reading lists organized by year
- **Hobby** — interests outside of work and a national parks atlas

## Project structure

| File or folder | Purpose |
| --- | --- |
| `index.html` | Homepage content and search metadata |
| `styles.css`, `profile.css` | Shared styles and homepage layout |
| `script.js`, `dragon-scroll.js` | Homepage interactions and animated dragons |
| `books-2023.html`–`books-2026.html` | Yearly bookshelf pages |
| `books-2023.js`–`books-2026.js` | Book details and reading status |
| `books-2025.css`, `books-2026.css` | Bookshelf styles |
| `book-details.js`, `likes-config.js` | Book dialogs and shared likes |
| `parks.html`, `parks.css`, `parks.js` | Interactive national parks atlas |
| `assets/national-parks.json` | Park locations, visit details, and photographs |
| `traveling.html`, `traveling.css`, `traveling.js` | Interactive traveling globe |
| `assets/visited-countries.json` | Countries highlighted on the globe |
| `assets/country-landmarks.json`, `assets/countries/` | Curated country landmark photos and attribution |
| `assets/` | Images, book covers, illustrations, and video |
| `robots.txt`, `sitemap.xml` | Search crawler guidance and sitemap |
| `backend/` | Infrastructure and setup notes for shared book likes |
## Adding park memories

In `assets/national-parks.json`, set a park's `visited` to `true`, add a `visitDate` and optional `description`, and add photos as objects such as `{"src": "assets/parks/example.jpg", "alt": "A descriptive caption"}` to its `photos` array. Copy personal photos into the repository at the paths used. Parks without confirmed visits use `null`.

The atlas also includes reference photographs from Wikimedia Commons. Each reference photo has its creator, license, and source recorded in the park data and displayed alongside the photo.

Park data is based on [Park Atlas open data](https://github.com/kirkwood-justin/park-atlas-data), with individual entries for parks combined in National Park Service records. The map uses [D3](https://d3js.org/), [TopoJSON Client](https://github.com/topojson/topojson-client), and [us-atlas](https://github.com/topojson/us-atlas); their licenses are included in `assets/`.

To highlight visited countries on the globe, add country names from `assets/world-countries-110m.json` or their numeric identifiers as strings to the `visited` array in `assets/visited-countries.json`. The country shapes come from [world-atlas](https://github.com/topojson/world-atlas); capital data is based on [country-data](https://github.com/iliyaj/country-data). Curated landmark photos include image credits and source links. Country descriptions and other reference images load from Wikipedia and Wikimedia Commons when a country is selected, and require an internet connection.
