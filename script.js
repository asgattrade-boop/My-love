(() => {
  'use strict';

  // Replace this candidate with the YouTube video ID for your exact recording if needed.
  const YOUTUBE_VIDEO_ID = '3r1KUgXCSyA';
  const scenes = [
    {
      title: 'My love,', subtitle: 'A few things I wanted you to know', theme: 'main', pages: [
        `<p>I still think it is a little funny how unexpectedly important you became to me. Somewhere between our conversations and all the little things you share, you became someone I genuinely look forward to hearing from.</p><p>When your name appears on my phone, an ordinary day suddenly feels different. You make me smile like an idiot at the screen, and I never really want to hide that from you.</p>`,
        `<p>You make me feel special in a way I appreciate more than I probably say. I love the way you love me, and how easy it feels to be myself with you. I do not have to perform or pretend to be someone else. With you, I can just be Asgat.</p><p>I love your personality and your heart: the way you think, the way you care, and all the small details that make a conversation with you feel like <em>our</em> conversation.</p>`,
        `<p>I do not expect you to be perfect. I do not want some impossible version of you; I want to keep getting to know the real you. I want to understand you better, support you when things feel heavy, and keep learning how to love each other well.</p><p>Thank you for becoming such a lovely part of my days. I am really glad it is you.</p><p class="signature">Your Asgat ❤️</p>`
      ]
    },
    {
      title: 'Those eyes of yours', subtitle: 'A little note about my favourite view', theme: 'eyes', pages: [
        `<p>I catch myself looking at my phone just because your eyes are there. It is such a small thing, but somehow I can be having a completely normal day and then find myself opening your picture just to look at them again.</p><p>We are in different countries, and we have not met in person yet. I know that. Still, your eyes have become one of my favourite things to see.</p>`,
        `<p>Distance is strange like that. An entire country sits between us, and yet your eyes are right there on my screen, making me feel a little closer to you.</p><p>So if you ever wonder why I am looking at my phone and smiling for no obvious reason… well, now you know.</p><p class="signature">Still looking, with love ❤️</p>`
      ]
    },
    {
      title: 'All the little things', subtitle: 'The very you-shaped things', theme: 'personality', pages: [
        `<p>You can be ridiculously cute, and then two seconds later remind me just how strong you are. You have such a kind soul, but you are also determined in a way I really admire. Once something matters to you, you do not just give up on it.</p><p>And your moods have their own little weather system. I love that too. I like getting to know every version of you, not just the easy, cheerful moments.</p>`,
        `<p>Also, I notice when you miss me if I do not text. I am not saying I take advantage of that… I am just saying it is very sweet, and it makes me feel wanted.</p><p>All these little things—your softness, your strength, your funny moods, your caring heart—are not separate reasons on a checklist. They are just <em>you</em>, and that is why I love them.</p><p class="signature">Your biggest fan (and occasional tease)</p>`
      ]
    },
    {
      title: 'For your exam days', subtitle: 'A reminder to keep close', theme: 'exams', pages: [
        `<p class="letter-kicker">A note for the hard days</p><p><strong>YOU ARE THE GOAT.</strong> I know these exams are difficult, and I know how hard you work. But please remember: you are stronger than you think, and you have already put so much into getting ready.</p><p>Trust yourself. Take one question at a time, breathe, and do the best you can with the question in front of you. You do not have to solve the whole future in one sitting.</p>`,
        `<p>I believe in you—not because everything has to go perfectly, but because I know the effort and determination you bring. And whatever the results say, I will still be proud of you. Your worth is not a score.</p><p>Tap the tiny star in the corner when you need one more reminder.</p><p class="signature">I'm in your corner, always ❤️</p>`
      ], note: 'You do not have to be fearless. Just take the next question, then the next breath. I believe in you. ✨'
    },
    {
      title: 'Our song', subtitle: 'One song, so many ways to say it', theme: 'song', pages: [
        `<p>“Я тебя люблю” — three little words that somehow travel so well. I love that this song says “I love you” in different languages, as if one way of saying it could never quite be enough.</p><p>When it plays, I think of us: two people in different places, sharing a song and finding our own meaning in it. Press play whenever you want a little reminder that I am thinking of you.</p><p class="signature">This one's ours ♫</p>`
      ], music: true
    },
    {
      title: 'The life I hope for', subtitle: 'Not just the big adventures', theme: 'future', pages: [
        `<p>In sha Allah, I hope I get to marry you one day. I imagine us going to Umrah together, travelling around the world, discovering places neither of us has seen, and collecting new emotions and adventures as we go.</p><p>I can picture us getting lost somewhere, trying to work out where we are, and turning it into a story we will laugh about later. I hope we get to see a lot of the world side by side.</p>`,
        `<p>But I do not only dream about the big things. I dream about an ordinary morning, having breakfast together, talking about nothing urgent, and making a home that feels like ours.</p><p>The adventures sound amazing. So does simply building a life with you, one everyday moment at a time. In sha Allah, we will keep moving toward it together.</p><p class="signature">One day at a time, with you ❤️</p>`
      ]
    },
    {
      title: 'One last little letter', subtitle: 'And the promise I want to keep', theme: 'final', pages: [
        `<p>I cannot promise that every day will be easy, or that I will always know exactly what to say. I can promise that I want to keep showing up: to listen properly, be patient, and try to understand you instead of assuming I already do.</p><p>I want to treat what we have with care. To make room for your feelings, to be honest with mine, and to keep learning what makes you feel supported and loved.</p>`,
        `<p>When something is difficult, I do not want us to turn against each other. I want us to remember that it is <em>us</em> facing the hard moment together—talking it through, giving each other grace, and finding our way forward as a team.</p><p>Thank you for letting me care about you this much. I am choosing to keep being here, with an open heart and a lot of love for the person you are.</p><p class="signature">Your Asgat ❤️</p>`
      ]
    }
  ];

  const stage = document.getElementById('stage');
  const room = document.getElementById('room');
  const backButton = document.getElementById('backButton');
  const progress = document.getElementById('progress');
  const progressLabel = document.getElementById('progressLabel');
  const progressFill = document.getElementById('progressFill');
  const musicDock = document.getElementById('musicDock');
  const musicToggle = document.getElementById('musicToggle');
  const playerWell = document.getElementById('playerWell');
  let sceneIndex = 0;
  let pageIndex = 0;
  let phase = 'closed';
  let isPlaying = false;
  let playerCreated = false;
  let noteOpen = false;
  let transitionTimer;

  function makeStars() {
    const holder = document.getElementById('stars');
    for (let i = 0; i < 38; i += 1) {
      const star = document.createElement('i');
      star.className = 'star';
      star.style.left = `${(i * 47 + 13) % 100}%`;
      star.style.top = `${(i * 71 + 9) % 100}%`;
      star.style.setProperty('--delay', `${(i % 9) * -0.7}s`);
      star.style.setProperty('--duration', `${3 + (i % 5)}s`);
      holder.appendChild(star);
    }
  }

  function haptic() {
    if ('vibrate' in navigator) navigator.vibrate(12);
  }

  function updateHeader() {
    const current = Math.min(sceneIndex + 1, scenes.length);
    progressLabel.innerHTML = `${String(current).padStart(2, '0')} <i>/</i> ${String(scenes.length).padStart(2, '0')}`;
    progress.setAttribute('aria-label', `Letter ${current} of ${scenes.length}`);
    progressFill.style.width = `${(current / scenes.length) * 100}%`;
    backButton.hidden = sceneIndex === 0 || phase === 'final';
  }

  function updateMusicDock() {
    musicDock.hidden = !playerCreated;
    musicToggle.classList.toggle('paused', !isPlaying);
    musicToggle.innerHTML = isPlaying ? '♫ <span>Our song is playing</span>' : '♫ <span>Play our song</span>';
    musicToggle.setAttribute('aria-label', isPlaying ? 'Pause our song' : 'Resume our song');
    musicToggle.title = isPlaying ? 'Pause our song' : 'Resume our song';
  }

  function enterScene(index) {
    window.clearTimeout(transitionTimer);
    sceneIndex = Math.max(0, Math.min(index, scenes.length - 1));
    pageIndex = 0;
    phase = 'closed';
    noteOpen = false;
    room.dataset.scene = String(sceneIndex);
    updateHeader();
    renderEnvelope();
  }

  function renderEnvelope() {
    const item = scenes[sceneIndex];
    const songClass = item.theme === 'song' ? ' scene-song' : '';
    stage.innerHTML = `
      <article class="scene scene-${item.theme}${songClass}" aria-label="${item.title} letter">
        <p class="intro">${item.subtitle}</p>
        <div class="object-wrap" id="objectWrap">
          <div class="envelope" aria-hidden="true"><div class="flap"></div><div class="letter-slip"></div></div>
          <button class="seal" id="sealButton" type="button" aria-label="Break the seal to open this letter">${item.theme === 'song' ? '' : '♥'}</button>
          <span class="seal-label">${item.theme === 'song' ? 'A melody for you' : 'Open with love'}</span>
          <div class="envelope-heading">${item.title}</div>
          <p class="envelope-hint" id="envelopeHint">Tap the seal to open</p>
          <button class="action-button open-action" id="openAction" type="button" hidden>Take out your letter <span aria-hidden="true">→</span></button>
        </div>
      </article>`;
    document.getElementById('sealButton').addEventListener('click', openSeal);
    updateHeader();
  }

  function openSeal() {
    if (phase !== 'closed') return;
    phase = 'opening';
    haptic();
    const object = document.getElementById('objectWrap');
    object.classList.add('opened');
    document.getElementById('envelopeHint').textContent = 'A little something, just for you…';
    transitionTimer = window.setTimeout(() => {
      object.classList.add('extracted');
      transitionTimer = window.setTimeout(() => {
        phase = 'ready';
        const hint = document.getElementById('envelopeHint');
        if (hint) hint.hidden = true;
        const action = document.getElementById('openAction');
        if (action) {
          action.hidden = false;
          action.addEventListener('click', () => {
            haptic();
            phase = 'reading';
            pageIndex = 0;
            renderLetter();
          }, { once: true });
        }
      }, 640);
    }, 730);
  }

  function renderLetter() {
    const item = scenes[sceneIndex];
    const lastPage = pageIndex === item.pages.length - 1;
    const isLastScene = sceneIndex === scenes.length - 1;
    const finishText = isLastScene ? 'Close the letters ♥' : 'Finish & continue →';
    const noteMarkup = item.note ? `<button class="note-toggle" id="noteToggle" type="button" aria-expanded="${noteOpen}">✧ a tiny star</button><aside class="hidden-note" id="hiddenNote" ${noteOpen ? '' : 'hidden'}><button class="note-close" id="noteClose" type="button" aria-label="Close the hidden note">×</button><p><span class="note-spark">✦</span> ${item.note}</p></aside>` : '';
    const songMarkup = item.music ? `<div class="song-controls"><button class="action-button" id="songPlay" type="button">${isPlaying ? 'Pause our song ♫' : 'Play our song ♫'}</button></div>` : '';
    stage.innerHTML = `
      <article class="scene scene-${item.theme}" aria-label="${item.title}, page ${pageIndex + 1} of ${item.pages.length}">
        <div class="letter-layout${lastPage ? ' has-finish' : ''}">
          <section class="paper" id="paper" aria-live="polite">
            <span class="page-ornament" aria-hidden="true">${item.theme === 'song' ? '♫' : '✦'}</span>
            <div class="paper-inner" id="paperInner">
              <p class="letter-kicker">${item.subtitle}</p>
              <h1>${pageIndex === 0 ? item.title : '…'}</h1>
              <div class="paper-copy">${item.pages[pageIndex]}</div>
            </div>
            <span class="page-number">${String(pageIndex + 1).padStart(2, '0')}</span>
            ${noteMarkup}
          </section>
          <nav class="letter-controls" aria-label="Letter pages">
            <button class="page-button" id="previousPage" type="button" aria-label="Previous page" ${pageIndex === 0 ? 'disabled' : ''}>‹</button>
            <span class="page-count">${pageIndex + 1} / ${item.pages.length}</span>
            <button class="page-button" id="nextPage" type="button" aria-label="Next page" ${lastPage ? 'disabled' : ''}>›</button>
          </nav>
          <button class="action-button letter-finish" id="finishLetter" type="button" ${lastPage ? '' : 'hidden'}>${finishText}</button>
        </div>
        ${songMarkup}
      </article>`;
    document.getElementById('previousPage').addEventListener('click', () => turnPage(-1));
    document.getElementById('nextPage').addEventListener('click', () => turnPage(1));
    document.getElementById('finishLetter').addEventListener('click', finishLetter);
    const playButton = document.getElementById('songPlay');
    if (playButton) playButton.addEventListener('click', toggleMusic);
    const noteButton = document.getElementById('noteToggle');
    if (noteButton) noteButton.addEventListener('click', () => { noteOpen = true; renderLetter(); document.getElementById('noteClose').focus(); });
    const noteClose = document.getElementById('noteClose');
    if (noteClose) noteClose.addEventListener('click', () => { noteOpen = false; renderLetter(); document.getElementById('noteToggle').focus(); });
    updateHeader();
  }

  function turnPage(direction) {
    const item = scenes[sceneIndex];
    const target = pageIndex + direction;
    if (target < 0 || target >= item.pages.length) return;
    if (noteOpen) { noteOpen = false; }
    const paper = document.getElementById('paper');
    if (!paper) return;
    haptic();
    paper.classList.add(direction > 0 ? 'turn-forward' : 'turn-back');
    window.setTimeout(() => {
      pageIndex = target;
      renderLetter();
    }, 260);
  }

  function finishLetter() {
    haptic();
    if (sceneIndex < scenes.length - 1) {
      enterScene(sceneIndex + 1);
    } else {
      phase = 'final';
      renderFinal();
    }
  }

  function renderFinal() {
    updateHeader();
    stage.innerHTML = `<section class="scene scene-final"><div class="final-card"><div class="final-stack" aria-hidden="true"><div class="stack-paper"></div><div class="stack-paper"></div><div class="stack-top">♥</div></div><p class="letter-kicker">A little collection, all yours</p><h1>Until the next letter</h1><p>Thank you for opening every little piece of my heart. Keep this close for a day when you need a reminder that someone, somewhere, is thinking of you with so much love.</p><button class="action-button" id="restartButton" type="button">Read them again ↺</button></div></section>`;
    document.getElementById('restartButton').addEventListener('click', () => enterScene(0));
  }

  function createPlayer() {
    if (playerCreated) return;
    playerCreated = true;
    const frame = document.createElement('iframe');
    frame.title = 'Our song on YouTube';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(YOUTUBE_VIDEO_ID)}?autoplay=1&controls=1&enablejsapi=1&playsinline=1&rel=0`;
    playerWell.appendChild(frame);
    isPlaying = true;
    updateMusicDock();
  }

  function sendPlayerCommand(command) {
    const frame = playerWell.querySelector('iframe');
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: command, args: [] }), '*');
  }

  function toggleMusic() {
    if (!playerCreated) {
      createPlayer();
    } else {
      isPlaying = !isPlaying;
      sendPlayerCommand(isPlaying ? 'playVideo' : 'pauseVideo');
      updateMusicDock();
    }
    const songButton = document.getElementById('songPlay');
    if (songButton) songButton.textContent = isPlaying ? 'Pause our song ♫' : 'Play our song ♫';
  }

  backButton.addEventListener('click', () => {
    if (sceneIndex > 0) enterScene(sceneIndex - 1);
  });
  musicToggle.addEventListener('click', toggleMusic);
  makeStars();
  enterScene(0);
})();
