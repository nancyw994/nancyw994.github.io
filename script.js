document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.project-card').forEach((card) => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.kind !== filter);
    });
  });
});

const rail = document.querySelector('#book-rail');
document.querySelector('#shelf-prev').addEventListener('click', () => rail.scrollBy({ left: -220, behavior: 'smooth' }));
document.querySelector('#shelf-next').addEventListener('click', () => rail.scrollBy({ left: 220, behavior: 'smooth' }));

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
