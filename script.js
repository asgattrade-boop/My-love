// Personal details are easy to edit here.
const CONFIG = {
  herName: '',
  signature: 'Your Asgat ♥',
  youtubeSong: 'https://www.youtube.com/watch?v=3r1KUgXCSyA'
};

(() => {
  const scenes = [...document.querySelectorAll('.scene')];
  const chrome = document.getElementById('chrome');
  const progressFill = document.getElementById('progress-fill');
  const progressLabel = document.getElementById('progress-label');
  const chapterCount = document.getElementById('chapter-count');
  const shade = document.getElementById('transition-shade');
  const envelopeButton = document.getElementById('open-envelope');
  const letterPages = [...document.querySelectorAll('.letter-page')];
  const previousPage = document.getElementById('letter-prev');
  const nextPage = document.getElementById('letter-next');
  const paperNumber = document.getElementById('paper-number');
  const secretToggle = document.getElementById('secret-toggle');
  const secretPaper = document.getElementById('secret-paper');
  let currentScene = 0;
  let currentLetterPage = 0;
  let transitioning = false;

  window.LOVE_STORY_CONFIG = CONFIG;
  document.querySelectorAll('.song-link').forEach(link => { link.href = CONFIG.youtubeSong; });

  function updateProgress(index) {
    const title = scenes[index].dataset.title || 'A story for you';
    progressLabel.textContent = title;
    chapterCount.textContent = `${String(index + 1).padStart(2, '0')} / ${String(scenes.length).padStart(2, '0')}`;
    progressFill.style.width = `${((index + 1) / scenes.length) * 100}%`;
    chrome.classList.toggle('visible', index > 0);
  }

  function showScene(index, direction = 1) {
    if (transitioning || index < 0 || index >= scenes.length || index === currentScene) return;
    transitioning = true;
    const oldScene = scenes[currentScene];
    const newScene = scenes[index];
    shade.classList.add('on');
    oldScene.classList.add('leaving');
    oldScene.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => {
      oldScene.classList.remove('active', 'leaving');
      newScene.classList.add('active');
      newScene.setAttribute('aria-hidden', 'false');
      currentScene = index;
      updateProgress(index);
      if (direction < 0) newScene.style.transform = 'scale(.99) rotateY(-2deg)';
      requestAnimationFrame(() => { newScene.style.transform = ''; });
      window.setTimeout(() => {
        shade.classList.remove('on');
        transitioning = false;
        const heading = newScene.querySelector('h1,h2');
        if (heading) heading.focus?.({ preventScroll: true });
      }, 360);
    }, 300);
  }

  function showLetterPage(index) {
    if (index < 0 || index >= letterPages.length) return;
    const oldPage = letterPages[currentLetterPage];
    oldPage.classList.remove('current');
    oldPage.setAttribute('aria-hidden', 'true');
    currentLetterPage = index;
    const page = letterPages[index];
    page.classList.add('current');
    page.setAttribute('aria-hidden', 'false');
    paperNumber.textContent = `${String(index + 1).padStart(2, '0')} / ${String(letterPages.length).padStart(2, '0')}`;
    previousPage.disabled = index === 0;
    nextPage.innerHTML = index === letterPages.length - 1 ? 'Continue the story <span>→</span>' : 'Turn the page <span>→</span>';
  }
  previousPage.addEventListener('click', () => showLetterPage(currentLetterPage - 1));
  nextPage.addEventListener('click', () => {
    if (currentLetterPage < letterPages.length - 1) showLetterPage(currentLetterPage + 1);
    else showScene(2);
  });

  envelopeButton.addEventListener('click', () => {
    if (envelopeButton.classList.contains('opening')) return;
    envelopeButton.classList.add('opening');
    envelopeButton.disabled = true;
    window.setTimeout(() => showScene(1), 1750);
  });

  document.querySelectorAll('[data-next]').forEach(button => button.addEventListener('click', () => showScene(currentScene + 1)));
  secretToggle.addEventListener('click', () => {
    const expanded = secretToggle.getAttribute('aria-expanded') === 'true';
    secretToggle.setAttribute('aria-expanded', String(!expanded));
    secretPaper.hidden = expanded;
    secretToggle.querySelector('span').textContent = expanded ? '✉' : '×';
  });
  document.getElementById('replay').addEventListener('click', () => {
    currentLetterPage = 0;
    showLetterPage(0);
    secretPaper.hidden = true;
    secretToggle.setAttribute('aria-expanded', 'false');
    secretToggle.querySelector('span').textContent = '✉';
    envelopeButton.classList.remove('opening');
    envelopeButton.disabled = false;
    showScene(0, -1);
  });

  // Keyboard controls support page turns without requiring a swipe.
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !secretPaper.hidden) {
      secretPaper.hidden = true;
      secretToggle.setAttribute('aria-expanded', 'false');
    }
    if (currentScene === 1 && event.key === 'ArrowRight' && currentLetterPage < letterPages.length - 1) showLetterPage(currentLetterPage + 1);
    if (currentScene === 1 && event.key === 'ArrowLeft' && currentLetterPage > 0) showLetterPage(currentLetterPage - 1);
    if (event.key === 'Enter' && event.target === envelopeButton) envelopeButton.click();
  });
})();
