(() => {
  'use strict';

  // Replace this candidate video ID if it is not the correct recording; no other code needs changing.
  const YOUTUBE_VIDEO_ID = '3r1KUgXCSyA';
  const letters = [
    { title: 'My love,', subtitle: 'The letter I most wanted you to read', theme: 'main', pages: [
      `<p>I honestly don't even know where to start. Sometimes I think about how someone who is so far away can become such an important part of my everyday life. Somehow, you did.</p><p>You have become one of the first things I think about when I wake up and one of the last things on my mind before I sleep. I find myself checking my phone, hoping to see your name, and smiling like an idiot when I do.</p><p>I love talking to you. I love hearing about your day, the little things that happen to you, your thoughts, your stories, even the random conversations that have absolutely no purpose. Somehow, they become my favourite part of the day.</p><p>You make ordinary moments feel special without even trying.</p>`,
      `<p>One of the things I love most is the way you make me feel.</p><p>With you, I don't feel like I have to pretend to be someone else. I can be myself, joke around, be serious, talk about nonsense, or tell you what's on my mind.</p><p>I love the way you care, the way you show your love and the way you make me feel that I matter to you.</p><p>I love your personality, your kindness, your strength and even those little moments when your mood changes. I wouldn't want you to be someone else. I like you exactly as you are.</p><p>I know neither of us is perfect. We will have difficult days, misunderstandings and moments when things aren't easy. But I want to keep understanding you, learning about you and growing together.</p>`,
      `<p>Sometimes the distance feels strange. I wish I could simply be there, share an ordinary day with you and experience all those little things that we can only imagine right now.</p><p>But even with all those kilometres between us, you have become someone incredibly close to my heart.</p><p>I don't know exactly what every day of our future will look like, but I know I want to discover it with you.</p><p>Thank you for being in my life, for making me smile, for caring about me and for being the person you are.</p><p>I hope this little gift makes you smile, because you deserve to feel special too.</p><p>I love you, my girl.</p><p class="signature">Your Asgat ❤️</p>`
    ]},
    { title: 'Her eyes', subtitle: 'My favourite view, from here', theme: 'eyes', pages: [
      `<p>I often find myself looking at my phone because your eyes are there. I open a picture, pause for a second, and somehow end up smiling at a screen again.</p><p>We live in different countries, and we have not met in person yet. I won't pretend we have shared memories we haven't had. But even from here, your eyes have become one of my favourite things to look at.</p>`,
      `<p class="quote">An entire country between us, and still somehow my favourite view fits in my hand.</p><p>Distance is such a strange thing. You can be far away and still feel close in one small moment on my phone. I hope one day I can tell you just how lovely your eyes are without a screen between us.</p><p class="signature">A little love from far away ❤️</p>`
    ]},
    { title: 'All the little things', subtitle: 'The very you-shaped things', theme: 'personality', pages: [
      `<p>You can be so cute that I have to stop myself from teasing you about it, and then you show that strong, determined side of yours that reminds me not to underestimate you.</p><p>Your kind soul is one of my favourite things. You care deeply, and when you decide something matters, you keep going. I admire that more than I probably tell you.</p>`,
      `<p>And your moods have their own little weather system. I love getting to know every version of you, not just the cheerful moments. I even notice when you miss me if I don't text. It is very sweet, and yes, I notice.</p><p>These things aren't a checklist of compliments. They're all the little details that make you <em>you</em>—and I wouldn't trade them for anything.</p><p class="signature">Your biggest fan (and occasional tease)</p>`
    ]},
    { title: 'For your exam days', subtitle: 'Open when the work feels heavy', theme: 'exams', note: 'You do not have to be fearless. Take the next question, then the next breath. I believe in you, and I am proud of you already. ✨', pages: [
      `<p class="shout">YOU ARE THE GOAT.</p><p>I know these exams are difficult, and I know how hard you work. You are stronger than you think, even on the days when you feel tired or unsure.</p><p>I believe in you. Trust what you have learned, take things one question at a time, and give yourself permission to breathe between them. You don't have to solve everything at once.</p>`,
      `<p>Do your best, not somebody else's idea of perfect. Whatever the results are, I will be proud of you—not just for a score, but for the effort and courage you bring to this.</p><p>Tap the little star if you need a quiet reminder from me.</p><p class="signature">I'm in your corner ❤️</p>`
    ]},
    { title: 'Our song', subtitle: 'One song, so many ways to say it', theme: 'song', music: true, pages: [
      `<p class="quote">Я тебя люблю</p><p>“I love you”—said in different languages, carried by one song. That is what makes this feel like ours: the same feeling finding so many ways to reach across the distance.</p><p>Press play when you want a little reminder of me. The music will stay with us while you explore the rest of these letters.</p><p class="signature">This one's ours ♫</p>`
    ]},
    { title: 'The life I hope for', subtitle: 'The big adventures and the ordinary days', theme: 'future', pages: [
      `<p>In sha Allah, I hope I get to marry you one day. I imagine us going to Umrah together, travelling around the world, discovering places we have never seen, and finding ourselves in new adventures—and maybe getting a little lost somewhere along the way.</p><p>I want to share new places and new emotions with you, and make stories that belong to both of us.</p>`,
      `<p>But I don't only dream about the big adventures. I dream about ordinary days with you, too: having breakfast together, talking about the little things, making plans and building a life that feels like ours.</p><p>The world can wait sometimes. A quiet morning with you sounds like its own kind of dream. In sha Allah, we'll keep moving toward all of it together.</p><p class="signature">One day at a time, with you ❤️</p>`
    ]},
    { title: 'One last little letter', subtitle: 'The promise I want to keep', theme: 'final', pages: [
      `<p>I want to keep showing up for you—not only when everything is easy, but in the ordinary moments that make a relationship real. I want to listen properly, be patient, and understand before I try to answer.</p><p>I want to keep learning what makes you feel cared for, and to treat what we have with tenderness. Not because either of us will always get it right, but because you and this relationship matter to me.</p>`,
      `<p>When hard moments come, I want us to face them as a team. Not you against me, or me against you—both of us beside each other, talking honestly and finding a way through with care.</p><p>Thank you for letting me be part of your life. I will keep choosing kindness, listening and the chance to understand you a little better.</p><p class="signature">Your Asgat ❤️</p>`
    ]}
  ];

  const stage = document.getElementById('stage');
  const backButton = document.getElementById('backButton');
  const progress = document.getElementById('progress');
  const progressLabel = document.getElementById('progressLabel');
  const progressFill = document.getElementById('progressFill');
  const musicDock = document.getElementById('musicDock');
  const musicToggle = document.getElementById('musicToggle');
  const playerWell = document.getElementById('playerWell');
  let letterIndex = 0, pageIndex = 0, state = 'envelope', noteOpen = false;
  let transitioning = false, playerCreated = false, playing = false, transitionTimer = 0, pageTimer = 0;

  function haptic() { try { if (navigator.vibrate) navigator.vibrate(12); } catch (_) {} }
  function updateHeader() {
    const n = Math.min(letterIndex + 1, letters.length);
    progressLabel.innerHTML = `${String(n).padStart(2, '0')} <i>/</i> ${String(letters.length).padStart(2, '0')}`;
    progress.setAttribute('aria-label', `Letter ${n} of ${letters.length}`);
    progressFill.style.width = `${100 * n / letters.length}%`;
    backButton.hidden = letterIndex === 0 || state === 'final';
  }
  function makeStars() {
    const box = document.getElementById('stars');
    for (let i = 0; i < 36; i++) { const star = document.createElement('i'); star.className = 'star'; star.style.left = `${(i * 47 + 13) % 100}%`; star.style.top = `${(i * 71 + 9) % 100}%`; star.style.setProperty('--delay', `${(i % 9) * -0.7}s`); star.style.setProperty('--duration', `${3 + i % 5}s`); box.appendChild(star); }
  }
  function scene(theme) { stage.replaceChildren(); const node = document.createElement('article'); node.className = `scene scene-${theme}`; stage.appendChild(node); return node; }
  function renderEnvelope() {
    state = 'envelope'; noteOpen = false; updateHeader(); const item = letters[letterIndex]; const article = scene(item.theme);
    article.innerHTML = `<p class="scene-kicker">${item.subtitle}</p><h1 class="scene-title">${item.title}</h1><div class="envelope-wrap" id="envelopeWrap"><div class="envelope"><div class="letter-in-envelope">For you</div><div class="flap"></div></div><span class="tactile-note" aria-hidden="true">with love</span><button class="seal" id="seal" type="button" aria-label="Break the wax seal and open your letter"></button><p class="envelope-hint" id="envelopeHint">Tap the seal to open your letter</p></div>`;
    document.getElementById('seal').addEventListener('click', openEnvelope);
  }
  function openEnvelope() {
    if (transitioning || state !== 'envelope') return;
    transitioning = true; state = 'opening'; haptic(); const wrap = document.getElementById('envelopeWrap');
    if (!wrap) { transitioning = false; state = 'reading'; renderLetter(); return; }
    wrap.classList.add('opened');
    transitionTimer = window.setTimeout(() => {
      if (!wrap.isConnected) { transitioning = false; return; }
      wrap.classList.add('extracted');
      transitionTimer = window.setTimeout(() => { transitioning = false; pageIndex = 0; state = 'reading'; renderLetter(); }, 900);
    }, 650);
  }
  function fitPaper() {
    const paper = document.getElementById('paper'); const inner = paper?.querySelector('.paper-inner'); const copy = paper?.querySelector('.paper-copy');
    if (!paper || !inner || !copy) return;
    const small = matchMedia('(max-width: 600px)').matches;
    let size = parseFloat(getComputedStyle(copy).fontSize); let line = parseFloat(getComputedStyle(copy).lineHeight);
    const minimum = small ? 11.5 : 12;
    for (let n = 0; n < 24 && inner.scrollHeight > inner.clientHeight + 1 && size > minimum; n++) {
      size = Math.max(minimum, size - .35); line = Math.max(size * 1.32, line - .45);
      copy.style.fontSize = `${size}px`; copy.style.lineHeight = `${line}px`;
    }
  }
  function renderLetter() {
    const item = letters[letterIndex];
    if (!item || !item.pages || !item.pages[pageIndex]) { renderEnvelope(); return; }
    state = 'reading'; updateHeader(); const article = scene(item.theme); const last = pageIndex === item.pages.length - 1;
    const note = item.note ? `<button class="note-toggle" id="noteToggle" type="button" aria-expanded="${noteOpen}">✧ a tiny star</button><aside class="hidden-note" id="hiddenNote" ${noteOpen ? '' : 'hidden'}><button class="note-close" id="noteClose" type="button" aria-label="Close hidden note">×</button><p>✦ ${item.note}</p></aside>` : '';
    article.innerHTML = `<div class="letter-layout"><section class="paper" id="paper" aria-label="${item.title}, page ${pageIndex + 1}"><span class="paper-decoration" aria-hidden="true">${item.music ? '♫' : '✦'}</span>${item.music ? `<div class="song-button-row"><button class="action song-button" id="songButton" type="button">${playing ? 'Pause song ♫' : 'Play our song ♫'}</button></div>` : ''}<div class="paper-inner"><p class="paper-kicker">${item.subtitle}</p>${pageIndex === 0 ? `<h1>${item.title}</h1>` : ''}<div class="paper-copy">${item.pages[pageIndex]}</div></div><span class="page-number">${String(pageIndex + 1).padStart(2, '0')}</span>${note}</section><nav class="letter-controls" aria-label="Pages of this letter"><button class="page-button" id="prevPage" type="button" aria-label="Previous page" ${pageIndex === 0 ? 'disabled' : ''}>‹</button><span class="page-count">${pageIndex + 1} / ${item.pages.length}</span><button class="page-button" id="nextPage" type="button" aria-label="Next page" ${last ? 'disabled' : ''}>›</button></nav>${last ? `<button class="action finish-button" id="finishLetter" type="button">${letterIndex === letters.length - 1 ? 'Close the letters ♥' : 'Continue to the next letter →'}</button>` : ''}</div>`;
    fitPaper();
    document.getElementById('prevPage').addEventListener('click', () => turnPage(-1));
    document.getElementById('nextPage').addEventListener('click', () => turnPage(1));
    document.getElementById('finishLetter')?.addEventListener('click', finishLetter);
    document.getElementById('songButton')?.addEventListener('click', toggleMusic);
    document.getElementById('noteToggle')?.addEventListener('click', () => { noteOpen = true; renderLetter(); document.getElementById('noteClose')?.focus(); });
    document.getElementById('noteClose')?.addEventListener('click', () => { noteOpen = false; renderLetter(); document.getElementById('noteToggle')?.focus(); });
  }
  function turnPage(direction) {
    const item = letters[letterIndex], target = pageIndex + direction;
    if (transitioning || !item || target < 0 || target >= item.pages.length) return;
    transitioning = true; noteOpen = false; haptic(); const paper = document.getElementById('paper');
    if (!paper) { pageIndex = target; transitioning = false; renderLetter(); return; }
    paper.classList.add(direction > 0 ? 'turn-forward' : 'turn-back');
    pageTimer = window.setTimeout(() => { pageIndex = target; transitioning = false; renderLetter(); }, 320);
  }
  function finishLetter() {
    if (transitioning) return; haptic();
    if (letterIndex < letters.length - 1) { letterIndex++; pageIndex = 0; renderEnvelope(); }
    else { state = 'final'; renderFinal(); }
  }
  function renderFinal() {
    state = 'final'; updateHeader(); const article = scene('final');
    article.innerHTML = `<div class="final-card"><div class="letter-stack" aria-hidden="true"><div class="stack-sheet"></div><div class="stack-cover">♥</div></div><p class="paper-kicker">A little collection, all yours</p><h1>Until the next letter</h1><p>Thank you for opening every little piece of my heart. Keep this close for a day when you need a reminder that someone, somewhere, is thinking of you with so much love.</p><button class="action" id="restart" type="button">Read them again ↺</button></div>`;
    document.getElementById('restart').addEventListener('click', () => { letterIndex = 0; pageIndex = 0; renderEnvelope(); });
  }
  function updateMusic() {
    musicDock.hidden = !playerCreated; musicToggle.classList.toggle('paused', !playing);
    musicToggle.innerHTML = `♫ <span>${playing ? 'Our song is playing' : 'Play our song'}</span>`;
    musicToggle.setAttribute('aria-label', playing ? 'Pause our song' : 'Resume our song');
    const button = document.getElementById('songButton'); if (button) button.textContent = playing ? 'Pause song ♫' : 'Play our song ♫';
  }
  function createPlayer() {
    if (playerCreated) return; playerCreated = true; playing = true;
    const frame = document.createElement('iframe'); frame.title = 'Our song on YouTube'; frame.allow = 'autoplay; encrypted-media; picture-in-picture'; frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(YOUTUBE_VIDEO_ID)}?autoplay=1&controls=1&enablejsapi=1&playsinline=1&rel=0`;
    playerWell.appendChild(frame); updateMusic();
  }
  function toggleMusic() {
    if (!playerCreated) createPlayer();
    else { playing = !playing; const frame = playerWell.querySelector('iframe'); if (frame?.contentWindow) frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: playing ? 'playVideo' : 'pauseVideo', args: [] }), '*'); updateMusic(); }
  }
  backButton.addEventListener('click', () => { if (letterIndex > 0 && !transitioning) { letterIndex--; pageIndex = 0; renderEnvelope(); } });
  musicToggle.addEventListener('click', toggleMusic);
  document.addEventListener('keydown', event => { if (event.key === 'ArrowRight' && state === 'reading') turnPage(1); if (event.key === 'ArrowLeft' && state === 'reading') turnPage(-1); if (event.key === 'Escape' && noteOpen) { noteOpen = false; renderLetter(); } });
  window.addEventListener('resize', () => { if (state === 'reading') fitPaper(); });
  makeStars(); renderEnvelope();
})();
