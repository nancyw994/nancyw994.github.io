# Nancy Wu — Personal Website

Personal website for Nancy Wu, a Computer Science and Robotics student at Johns Hopkins University.

[![Watercolor illustration of the Golden Gate Bridge from Nancy Wu's website](assets/main_bg.png)](https://nancyw994.github.io/)

**[Visit the website →](https://nancyw994.github.io/)**

## Contents

| File | Purpose |
| --- | --- |
| `index.html` | Homepage with introduction, research and professional experience, projects, bookshelf, and hobbies |
| `styles.css` | Shared site styles, colors, typography, and responsive behavior |
| `profile.css` | Homepage layout, watercolor details, and visual effects |
| `script.js` | Homepage interactions, including theme and bookshelf controls |
| `dragon-scroll.js` | Animated dragon behavior while scrolling |
| `books-2023.html`–`books-2026.html` | Yearly bookshelf pages and book detail dialogs |
| `books-2023.js`–`books-2026.js` | Book data and reading status for each year |
| `books-2025.css`, `books-2026.css` | Year-specific bookshelf presentation styles |
| `book-details.js` | Book detail behavior and shared likes interaction |
| `likes-config.js` | Shared book-likes API configuration |
| `assets/nancy-wu-johns-hopkins-profile.png` | Homepage profile photo |
| `assets/main_bg.png` | Watercolor homepage background |
| `assets/books/` | Book cover images used in the bookshelf |
| `assets/omni-reason-full-demo.mp4` | Omni-Reason research demo video |
| `assets/dragon-*.png`, `assets/book-buddies-reading.png` | Animated dragons and bookshelf illustration |
| `assets/favicon-watercolor.png` | Website favicon |
| `robots.txt`, `sitemap.xml` | Search crawler guidance and sitemap |
| `backend/template.yaml`, `backend/README.md` | AWS infrastructure template and setup notes for shared book likes |

No frontend build step or package dependencies are required. To preview locally, run `python3 -m http.server 8000` from the repository root and open http://localhost:8000.
