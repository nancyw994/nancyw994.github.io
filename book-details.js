const books = window.bookData;
const bookYear = document.body.dataset.bookYear;
const dialog = document.querySelector('#book-dialog');
const detailsCover = document.querySelector('#detail-cover');
const titleField = document.querySelector('#detail-title');
const authorField = document.querySelector('#detail-author');
const statusField = document.querySelector('#reading-status');
const statusGroup = document.querySelector('#reading-status-field');
const noteField = document.querySelector('#reading-note');
const recommendButton = document.querySelector('#recommend-button');
const recommendCount = document.querySelector('#recommend-count');
const recommendCountWrap = document.querySelector('#recommend-count-wrap');
const recommendLabel = document.querySelector('#recommend-label');
const likesApiUrl = (window.BOOK_LIKES_API_URL || '').replace(/\/$/, '');
let currentBookId = null;
let recommendation = { liked: false, count: 0, busy: false };

const storageKey = (kind, id) => `nancy-books-${bookYear}-${kind}-${id}`;
const readStorage = (key) => {
  try { return window.localStorage.getItem(key); } catch { return null; }
};
const writeStorage = (key, value) => {
  try { window.localStorage.setItem(key, value); } catch { /* Keep book details usable when storage is blocked. */ }
};

function getVoterId() {
  const key = 'nancy-books-voter-id';
  let id = readStorage(key);
  if (!id) {
    id = window.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    writeStorage(key, id);
  }
  return id;
}

function renderRecommendation() {
  recommendButton.setAttribute('aria-pressed', String(recommendation.liked));
  recommendButton.setAttribute('aria-label', recommendation.liked ? 'Unlike this book' : 'Like this book');
  recommendButton.disabled = recommendation.busy;
  recommendCount.textContent = String(recommendation.count);
  if (recommendLabel) recommendLabel.textContent = recommendation.count === 1 ? 'like' : 'likes';
  if (recommendCountWrap) recommendCountWrap.hidden = false;
}

function apiBookId(id) {
  return `${bookYear}-${id}`;
}

async function postVote(id, liked) {
  const response = await fetch(`${likesApiUrl}/likes/${encodeURIComponent(apiBookId(id))}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ voterId: getVoterId(), liked }),
  });
  if (!response.ok) throw new Error(`Like request failed: ${response.status}`);
  return response.json();
}

async function loadVote(id) {
  const legacyLiked = readStorage(storageKey('recommended', id)) === 'true';
  if (!likesApiUrl) {
    if (currentBookId === id) {
      recommendation = { liked: legacyLiked, count: legacyLiked ? 1 : 0, busy: false };
      renderRecommendation();
    }
    return;
  }

  if (currentBookId === id) {
    recommendation = { ...recommendation, busy: true };
    renderRecommendation();
  }
  try {
    const query = new URLSearchParams({ voterId: getVoterId() });
    const response = await fetch(`${likesApiUrl}/likes/${encodeURIComponent(apiBookId(id))}?${query}`);
    if (!response.ok) throw new Error(`Like request failed: ${response.status}`);
    let result = await response.json();
    // Carry forward an existing local like once when the shared counter is enabled.
    if (legacyLiked && !result.liked) result = await postVote(id, true);
    writeStorage(storageKey('recommended', id), String(Boolean(result.liked)));
    if (currentBookId === id) {
      recommendation = { liked: Boolean(result.liked), count: Number(result.count) || 0, busy: false };
    }
  } catch (error) {
    console.error(error);
    if (currentBookId === id) {
      recommendation = { liked: legacyLiked, count: legacyLiked ? 1 : 0, busy: false };
    }
  }
  if (currentBookId === id) renderRecommendation();
}

document.querySelectorAll('[data-book]').forEach((coverButton) => {
  coverButton.addEventListener('click', () => {
    currentBookId = coverButton.dataset.book;
    const book = books?.[currentBookId];
    if (!book) return;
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

    const statuses = ['Want to Read', 'Currently Reading', 'Finished'];
    const status = statuses.includes(book.status) ? book.status : '';
    statusField.textContent = status;
    if (statusGroup) statusGroup.hidden = !status;
    noteField.textContent = book.readingNote || '';
    recommendation = { liked: false, count: 0, busy: false };
    renderRecommendation();
    dialog.showModal();
    loadVote(currentBookId);
  });
});

document.querySelectorAll('.book-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (event.target.closest('[data-book]')) return;
    card.querySelector('[data-book]')?.click();
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
recommendButton.addEventListener('click', async () => {
  if (!currentBookId || recommendation.busy) return;
  const id = currentBookId;
  const liked = !recommendation.liked;
  if (!likesApiUrl) {
    writeStorage(storageKey('recommended', id), String(liked));
    recommendation = { liked, count: liked ? 1 : 0, busy: false };
    renderRecommendation();
    return;
  }

  const prior = { ...recommendation };
  recommendation = { liked, count: Math.max(0, prior.count + (liked ? 1 : -1)), busy: true };
  renderRecommendation();
  try {
    const result = await postVote(id, liked);
    writeStorage(storageKey('recommended', id), String(Boolean(result.liked)));
    if (currentBookId === id) {
      recommendation = { liked: Boolean(result.liked), count: Number(result.count) || 0, busy: false };
    }
  } catch (error) {
    console.error(error);
    if (currentBookId === id) recommendation = { ...prior, busy: false };
    recommendButton.title = 'Could not save your like. Please try again.';
  }
  if (currentBookId === id) renderRecommendation();
});

const themeToggle = document.querySelector('.theme-toggle');
function applyTheme(theme) {
  const dark = theme === 'dark';
  document.body.classList.toggle('dark', dark);
  themeToggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
  writeStorage('nancy-site-theme', theme);
}
applyTheme(readStorage('nancy-site-theme') || 'light');
themeToggle.addEventListener('click', () => {
  applyTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
});
