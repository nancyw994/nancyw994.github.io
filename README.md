# Nancy Wu — personal site

A simple, responsive static website. Open `index.html` directly or serve this folder with a static file server.

## Update the content

Edit `index.html` to replace the bracketed placeholders with your introduction, works, projects, and interests. Replace the sample project and social links with your own URLs. The 2026 bookshelf card opens `books-2026.html`; edit that page and `books-2026.js` to update book cards and author details.

`styles.css` contains the section styles, while `profile.css` contains the two-column introduction layout and year book cards. `books-2026.css` styles the book-list page. `books-2026.js` powers the book detail dialog, reading status, notes, recommendation button, and theme toggle. Notes, status, and recommendation are currently saved only in the visitor's browser; there is no shared recommendation counter yet. No build step or dependencies are required.

## Log

- **2026-11-27** — Created the personal site with a two-column introduction, Works, Projects, Bookshelf, and Hobby sections, responsive layout, theme switch, and contact links.
- **2026-11-27** — Organized the bookshelf by year; each cover preview links to that year's full reading list.
- **2026-11-27** — Keep year reading lists collapsed until a cover or year label is selected.
- **2026-11-27** — Added a dedicated 2026 book page with cover cards and interactive book details.
