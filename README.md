# Nancy Wu — Personal Website

Personal website for Nancy Wu, a Computer Science and Robotics student at Johns Hopkins University.

[![Homepage preview](assets/website-preview.png)](https://nancyw994.github.io/)

**[Visit nancyw994.github.io →](https://nancyw994.github.io/)**

## Explore

- **Works** — research and professional experience
- **Projects** — software, AI, and interactive applications
- **Bookshelf** — reading lists organized by year
- **Hobby** — interests outside of work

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
| `assets/` | Images, book covers, illustrations, and video |
| `robots.txt`, `sitemap.xml` | Search crawler guidance and sitemap |
| `backend/` | Infrastructure and setup notes for shared book likes |

## Run locally

From the repository root, start a local server:

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). No frontend build step or package installation is required.
