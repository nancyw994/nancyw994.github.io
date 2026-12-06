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

const yearRail = document.querySelector('.year-grid');
if (yearRail) {
  const yearCards = [...yearRail.querySelectorAll('.year-card')];
  const controls = [...document.querySelectorAll('[data-shelf-step]')];
  const nearestYearIndex = () => {
    const railCenter = yearRail.getBoundingClientRect().left + yearRail.clientWidth / 2;
    return yearCards.reduce((nearest, card, index) => {
      const cardCenter = card.getBoundingClientRect().left + card.offsetWidth / 2;
      const nearestCenter = yearCards[nearest].getBoundingClientRect().left + yearCards[nearest].offsetWidth / 2;
      return Math.abs(cardCenter - railCenter) < Math.abs(nearestCenter - railCenter) ? index : nearest;
    }, 0);
  };
  const updateYearControls = () => {
    const index = nearestYearIndex();
    yearCards.forEach((card, cardIndex) => card.classList.toggle('is-active', cardIndex === index));
    controls.forEach((button) => {
      const step = Number(button.dataset.shelfStep);
      button.disabled = index + step < 0 || index + step >= yearCards.length;
    });
  };
  let updateFrame = 0;
  yearRail.addEventListener('scroll', () => {
    if (!updateFrame) updateFrame = requestAnimationFrame(() => {
      updateFrame = 0;
      updateYearControls();
    });
  }, { passive: true });
  controls.forEach((button) => button.addEventListener('click', () => {
    const next = Math.max(0, Math.min(yearCards.length - 1, nearestYearIndex() + Number(button.dataset.shelfStep)));
    yearCards[next].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }));
  updateYearControls();
}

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

const omniAuthorsToggle = document.querySelector('.research-authors-toggle');
if (omniAuthorsToggle) {
  const details = document.querySelector('#omni-author-details');
  const ellipsis = document.querySelector('#omni-author-ellipsis');
  omniAuthorsToggle.hidden = false;
  omniAuthorsToggle.addEventListener('click', () => {
    const expanded = omniAuthorsToggle.getAttribute('aria-expanded') === 'true';
    details.hidden = expanded;
    ellipsis.hidden = !expanded;
    omniAuthorsToggle.setAttribute('aria-expanded', String(!expanded));
    omniAuthorsToggle.textContent = expanded ? 'Show more' : 'Show less';
  });
}

const omniVideoButton = document.querySelector('.research-video-link');
const omniVideoDialog = document.querySelector('#omni-video-dialog');
if (omniVideoButton && omniVideoDialog) {
  const player = omniVideoDialog.querySelector('video');
  omniVideoButton.addEventListener('click', () => {
    omniVideoDialog.showModal();
    player.play().catch(() => {});
  });
  omniVideoDialog.querySelector('.omni-video-close').addEventListener('click', () => omniVideoDialog.close());
  omniVideoDialog.addEventListener('close', () => { player.pause(); omniVideoButton.focus(); });
}
