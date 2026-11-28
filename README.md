# Nancy Wu — personal site

A simple, responsive static website. Open `index.html` directly or serve this folder with a static file server.

## Update the content

Edit `index.html` to replace the bracketed placeholders with your introduction, works, projects, and interests. Replace the sample project and social links with your own URLs. The 2024, 2025, and 2026 bookshelf cards open separate pages. Edit each `books-<year>.html` and matching `books-<year>.js` file to update that year's cards and author details.

`styles.css` contains the section styles, while `profile.css` contains the two-column introduction layout and year book cards. The `books-<year>.css` files style each book-list page. `book-details.js` powers the book detail dialog, reading status, notes, recommendation button, and theme toggle. Notes, status, and recommendation are currently saved only in the visitor's browser; there is no shared recommendation counter yet. The year lists use real edition cover images stored in `assets/books/`, with source links in each book's detail view. No build step or dependencies are required.

## Log

- **2026-11-27** — Created the personal site with a two-column introduction, Works, Projects, Bookshelf, and Hobby sections, responsive layout, theme switch, and contact links.
- **2026-11-27** — Organized the bookshelf by year; each cover preview links to that year's full reading list.
- **2026-11-27** — Keep year reading lists collapsed until a cover or year label is selected.
- **2026-11-27** — Added a dedicated 2026 book page with cover cards and interactive book details.
- **2026-11-27** — Added a 2025 reading list with publisher cover images and the same interactive book details.
- **2026-11-27** — Added a separate 2024 list and replaced the 2024 and 2026 mock covers with real edition cover images.
