const books = window.bookData;
const bookYear = document.body.dataset.bookYear;
const dialog = document.querySelector('#book-dialog');
const detailsCover = document.querySelector('#detail-cover');
const titleField = document.querySelector('#detail-title');
const authorField = document.querySelector('#detail-author');
const statusField = document.querySelector('#reading-status');
const noteField = document.querySelector('#reading-note');
const recommendButton = document.querySelector('#recommend-button');
const recommendCount = document.querySelector('#recommend-count');
let currentBookId = null;

const storageKey = (kind, id) => `nancy-books-${bookYear}-${kind}-${id}`;

function renderRecommendation(id) {
  const recommended = localStorage.getItem(storageKey('recommended', id)) === 'true';
  const count = recommended ? 1 : 0;
  recommendButton.setAttribute('aria-pressed', String(recommended));
  recommendButton.setAttribute('aria-label', recommended ? 'Remove recommendation' : 'Recommend this book');
  recommendCount.textContent = String(count);
}

document.querySelectorAll('[data-book]').forEach((coverButton) => {
  coverButton.addEventListener('click', () => {
    currentBookId = coverButton.dataset.book;
    const book = books[currentBookId];
    titleField.textContent = book.title;
    authorField.textContent = book.author;
    detailsCover.className = `detail-cover ${book.coverClass || ''}`;
    detailsCover.replaceChildren();

    if (book.cover) {
      const coverImage = document.createElement('img');
      coverImage.className = `detail-real-cover ${book.coverFit || ''}`;
      coverImage.src = book.cover;
      coverImage.alt = `${book.title} cover`;
      detailsCover.append(coverImage);
    } else {
      const label = document.createElement('span');
      label.className = 'cover-small';
      label.textContent = book.coverLabel;
      const coverTitle = document.createElement('span');
      coverTitle.className = 'detail-cover-title';
      coverTitle.textContent = book.coverTitle;
      const coverAuthor = document.createElement('span');
      coverAuthor.className = 'cover-author';
      coverAuthor.textContent = book.author;
      detailsCover.append(label, coverTitle, coverAuthor);
    }

    statusField.textContent = book.status || 'Not set';
    noteField.textContent = book.readingNote || '';
    renderRecommendation(currentBookId);
    dialog.showModal();
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
recommendButton.addEventListener('click', () => {
  if (!currentBookId) return;
  const recommended = localStorage.getItem(storageKey('recommended', currentBookId)) === 'true';
  localStorage.setItem(storageKey('recommended', currentBookId), String(!recommended));
  renderRecommendation(currentBookId);
});

const themeToggle = document.querySelector('.theme-toggle');
function applyTheme(theme) {
  const dark = theme === 'dark';
  document.body.classList.toggle('dark', dark);
  themeToggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
  localStorage.setItem('nancy-site-theme', theme);
}
applyTheme(localStorage.getItem('nancy-site-theme') || 'light');
themeToggle.addEventListener('click', () => {
  applyTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
});
