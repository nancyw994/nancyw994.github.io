const themeToggle = document.querySelector('.theme-toggle');
function applyTheme(theme) {
  const dark = theme === 'dark';
  document.body.classList.toggle('dark', dark);
  themeToggle.textContent = dark ? 'Light' : 'Dark';
  themeToggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
  localStorage.setItem('nancy-site-theme', theme);
}
applyTheme(localStorage.getItem('nancy-site-theme') || 'light');
themeToggle.addEventListener('click', () => {
  applyTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
});

const bookLists = document.querySelector('.book-lists');
const yearLinks = document.querySelectorAll('[data-book-year]');
let openBookYear = null;
yearLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const year = link.dataset.bookYear;
    const closing = openBookYear === year && !bookLists.hidden;
    openBookYear = closing ? null : year;
    bookLists.hidden = closing;
    document.querySelectorAll('[data-year-list]').forEach((list) => {
      list.hidden = closing || list.dataset.yearList !== year;
    });
    yearLinks.forEach((yearLink) => {
      yearLink.setAttribute('aria-expanded', String(!closing && yearLink.dataset.bookYear === year));
    });
    if (!closing) document.querySelector(`[data-year-list="${year}"]`).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});
