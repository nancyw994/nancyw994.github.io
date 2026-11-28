# Nancy Wu — personal site

A simple, responsive static website. Open `index.html` directly or serve this folder with a static file server.

## Update the content

Edit `index.html` to replace the bracketed placeholders with your introduction, works, projects, and interests. Replace the sample project and social links with your own URLs. The 2023 through 2026 bookshelf cards open separate pages. Edit each `books-<year>.html` and matching `books-<year>.js` file to update that year's cards and author details.

`styles.css` contains the section styles, while `profile.css` contains the two-column introduction layout and year book cards. The `books-<year>.css` files style each book-list page. Each `books-<year>.js` file stores the books, one-sentence reading notes, and read-only statuses; edit those files to update them. Visitors can open book details but there are no outbound book links or public status and note editors. Recommendations are saved in each visitor's browser and are not shared. The year lists use book cover images stored in `assets/books/`. No build step or dependencies are required.

