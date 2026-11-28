// Personal details are configured here.
const CONFIG = {
  herName: '',
  signature: 'Your Asgat ❤️',
  youtubeSong: 'https://www.youtube.com/watch?v=3r1KUgXCSyA'
};

// One envelope = one unique message. The main letter is the only detailed love letter.
const LETTERS = [
  { title: 'The letter I wanted you to have', envelopeText: 'For my love', pages: [
    '<p class="hand">My love,</p><p>I honestly don’t know where to start. There’s so much I wish I could say by simply opening my heart and letting you see what’s inside.</p><p>You have become such an important part of my life. I catch myself thinking about how lucky I am that we found each other, and how much richer my days feel with you in them.</p><p>What I feel for you is different from anything I know how to explain neatly. It’s in the way I look forward to hearing from you, the way your words stay with me, and how naturally you’ve become part of the things I hope for.</p>',
    '<p>I love how you love me. You make me feel appreciated, and I treasure knowing we can be ourselves with each other. I want you to feel safe enough to show me every side of you, even on the days when things are difficult. You never need to pretend to be perfect or hide what you feel from me.</p><p>There are times I probably joke around instead of saying things properly. So let me say this plainly: I love you very, very much. You are one of the best things that has happened to me, and I’m grateful you’re in my life.</p>',
    '<p>I don’t expect either of us to have everything figured out. I just want us to keep learning how to understand each other, be honest with each other, and make room for all the ordinary and difficult parts of life.</p><p>Thank you for letting me be close to you, and for being someone I can care about this much.</p><p class="signoff">With all my love,<br>Your Asgat ❤️</p>'
  ]},
  { title: 'A little note about your eyes', envelopeText: 'A little night note', pages: ['<p class="note-heading">Your eyes.</p><p>I look at my phone so many times during the day, haha. It isn’t always because I’m waiting for a message. Sometimes I just open it because your eyes are right there on my screen.</p><p>They’re honestly incredible. I could look at them for hours. Even through a photo on a phone, there’s something about them that makes me pause for a second.</p><p class="smallprint">A whole country between us, and still somehow my favourite view fits in my hand.</p>']},
  { title: 'A few things that are so you', envelopeText: 'A few things I notice', pages: ['<p class="note-heading">Your character is something special, haha.</p><p>I love how your mind works, and how you can be completely cute one minute and impressively strong the next.</p><p>Your little mood changes make me laugh sometimes — not because I’m making fun of you, but because they’re so unmistakably you. And yes, I notice when you miss me if I haven’t texted. I notice, haha.</p><p>I admire your kind heart and the small, particular things you do. They’re what make you impossible to confuse with anyone else.</p>']},
  { title: 'For the exam days', envelopeText: 'Open when you need courage', pages: ['<p class="note-heading">Okay, my love. One deep breath.</p><p>You’ve put real effort into getting ready for these exams. When you sit down, take each question one at a time. Read it carefully, trust what you’ve learned, and don’t let one difficult moment convince you that you can’t do it.</p><p><strong>YOU ARE THE GOAT. HAHA.</strong></p><p>You don’t need to feel completely confident every second. Just keep going, use the preparation you’ve done, and give yourself a fair chance.</p><p>I’m proud of the work you’ve put in, whatever the result. I’ll be cheering for you from here. Now go show those exams what you’re made of.</p>'], tucked: '<p class="hand">A quiet P.S.</p><p>If you start doubting yourself, remember: a hard paper is not a measure of your worth, and one stressful day cannot erase all the effort you put in.</p><p class="hand">I’m in your corner. Your Asgat ❤️</p>'},
  { title: 'The song that says it for us', envelopeText: 'A song for you', pages: ['<p class="note-heading" lang="ru">Я тебя люблю.</p><p>“I love you.” Three words, carried through different languages and voices — that’s what I like about this song. It feels like one simple feeling finding its way across every distance.</p><p>When you hear it, I hope it feels like a little hello from me. Not a speech or a big promise. Just our song, and the thought of you behind it.</p><p class="smallprint">I saved the song for the end. Come back to this envelope when you’re ready to listen.</p>']},
  { title: 'A few dreams for the two of us', envelopeText: 'For the life ahead', pages: [
    '<p>Sometimes I picture the day we get married, In sha Allah. I think about how good it will feel to begin that part of life side by side.</p><p>I want us to go to Umrah together — to share a journey that means so much, and to have that experience as something we carry with us.</p><p>Then there’s the travelling: new places, unfamiliar streets, beautiful views, trying things neither of us has tried before. I want us to get a little lost, laugh about it, and come home with stories that are ours.</p>',
    '<p>My favourite dreams aren’t all big trips. I think about breakfast together, asking how the day went, making each other laugh, and having a quiet evening at home.</p><p>I want the adventurous days and the completely ordinary ones. The plans we make, the things we learn, and the small routines that slowly become our life.</p><p>That’s the picture I keep coming back to: discovering the world together, and enjoying the everyday bits along the way.</p>'
  ]},
  { title: 'One last thing, my love', envelopeText: 'One last letter', pages: ['<p>I can’t promise that every day will be easy, or that I’ll always find the perfect words. I can promise to keep showing up, keep listening, and keep making an honest effort to understand you.</p><p>When life gets busy or the distance feels long, I want to remember that what we’re building deserves patience and care. I want to meet the hard moments as a team, not take the good ones for granted, and keep choosing us in the small ways that count.</p><p>That is the promise I want to leave with you.</p><p class="signoff">With all my love,<br>Your Asgat ❤️</p>']}
];

(() => {
  const stage = document.getElementById('object-stage');
  const transition = document.getElementById('transition');
  const progress = document.getElementById('progress-mark');
  if (!stage || !transition || !progress) return;

  let letterIndex = 0;
  let pageIndex = 0;
  let locked = false;
  window.LOVE_STORY_CONFIG = CONFIG;

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
  const activeLetter = () => LETTERS[letterIndex];

  function updateProgress() {
    progress.style.width = `${Math.max(8, ((letterIndex + 1) / LETTERS.length) * 100)}%`;
  }

  function renderEnvelope(isOpeningEnvelope = false) {
    const letter = activeLetter();
    if (!letter) return renderError('I couldn’t find the next letter. Please try the first envelope again.');
    stage.innerHTML = `<article class="object" id="current-object"><p class="object-kicker">${isOpeningEnvelope ? 'A little something, just for you' : `A little letter · ${String(letterIndex + 1).padStart(2, '0')} of ${LETTERS.length}`}</p><h1 class="title">${isOpeningEnvelope ? 'My little letter<br>for you, <em>my love</em> <span class="heart">♥</span>' : `<em>${escapeHTML(letter.title)}</em>`}</h1>${isOpeningEnvelope ? '<p class="subline">A little something from my heart to yours.</p>' : ''}<div class="envelope-wrap"><button class="envelope-button" id="open-object" type="button" aria-label="Tap the wax seal to open your letter"><span class="envelope" aria-hidden="true"><span class="env-back"></span><span class="env-letter">${escapeHTML(letter.envelopeText)}</span><span class="env-front"></span><span class="env-flap"></span><span class="env-address">${CONFIG.herName ? `For ${escapeHTML(CONFIG.herName)}` : 'For my favourite person'}</span><span class="wax">♥</span></span><span class="envelope-prompt"><b>Tap the seal to open your letter</b></span></button></div></article>`;
    document.getElementById('open-object').addEventListener('click', openCurrentLetter);
  }

  function renderPage() {
    const letter = activeLetter();
    if (!letter || !Array.isArray(letter.pages) || typeof letter.pages[pageIndex] !== 'string' || !letter.pages[pageIndex].trim()) {
      return renderError('This page is missing its letter text. Use the button below to return to the envelope.');
    }
    const isLastPage = pageIndex === letter.pages.length - 1;
    const isFinalLetter = letterIndex === LETTERS.length - 1;
    const pageContent = letter.pages[pageIndex];
    const tuckedNote = letter.tucked && isLastPage
      ? `<button class="continue-object tucked-trigger" id="open-tucked" type="button">Unfold the tiny note <span>✉</span></button><div class="tucked-note hidden" id="tucked-note">${letter.tucked}</div>` : '';
    const finalControls = isFinalLetter && isLastPage
      ? `<div class="final-actions"><a class="music-link" href="${escapeHTML(CONFIG.youtubeSong)}" target="_blank" rel="noopener noreferrer"><span class="play">▶</span><span><b>Our song, for you</b><small>Ya Tebya Lyublyu · listen on YouTube</small></span><span class="out">↗</span></a><button class="replay" id="replay" type="button">Open the first envelope again <span>↺</span></button></div>` : '';

    stage.innerHTML = `<article class="object" id="current-object"><p class="object-kicker">${escapeHTML(letter.title)}</p><div class="paper" id="paper"><div class="paper-face" id="paper-face">${pageContent}</div><span class="paper-count">${String(pageIndex + 1).padStart(2, '0')} / ${String(letter.pages.length).padStart(2, '0')}</span></div><nav class="paper-nav" aria-label="Letter pages"><button id="back-page" type="button" ${pageIndex === 0 ? 'disabled' : ''}>← Back</button><button class="next" id="turn-page" type="button">${isLastPage ? (isFinalLetter ? 'Put the letter away' : 'Tuck the letter away') : 'Turn the page'} <span>→</span></button></nav>${tuckedNote}${finalControls}</article>`;

    document.getElementById('back-page').addEventListener('click', () => turnPage(-1));
    document.getElementById('turn-page').addEventListener('click', () => {
      if (!isLastPage) return turnPage(1);
      if (isFinalLetter) {
        letterIndex = 0;
        pageIndex = 0;
        updateProgress();
        return transitionTo(() => renderEnvelope(true));
      }
      letterIndex += 1;
      pageIndex = 0;
      updateProgress();
      transitionTo(() => renderEnvelope(false));
    });
    document.getElementById('open-tucked')?.addEventListener('click', () => document.getElementById('tucked-note')?.classList.toggle('hidden'));
    document.getElementById('replay')?.addEventListener('click', () => {
      letterIndex = 0;
      pageIndex = 0;
      updateProgress();
      transitionTo(() => renderEnvelope(true));
    });
  }

  function renderError(message) {
    stage.innerHTML = `<article class="object"><p class="object-kicker">A little pause</p><div class="note-paper"><p>${escapeHTML(message)}</p></div><button class="continue-object" id="return-to-envelope" type="button">Return to the envelope <span>↺</span></button></article>`;
    document.getElementById('return-to-envelope').addEventListener('click', () => {
      letterIndex = 0;
      pageIndex = 0;
      renderEnvelope(true);
    });
  }

  function turnPage(direction) {
    const nextPage = pageIndex + direction;
    const letter = activeLetter();
    if (locked || !letter || nextPage < 0 || nextPage >= letter.pages.length) return;
    locked = true;
    const face = document.getElementById('paper-face');
    if (!face) { locked = false; return renderPage(); }
    face.classList.add('turn-out');
    window.setTimeout(() => {
      pageIndex = nextPage;
      renderPage();
      locked = false;
    }, 280);
  }

  function openCurrentLetter() {
    const button = document.getElementById('open-object');
    if (!button || locked) return;
    locked = true;
    button.disabled = true;
    button.classList.add('opening');
    document.getElementById('current-object')?.classList.add('opening-object');
    window.setTimeout(() => {
      // Guard against unexpected state or markup errors instead of leaving an empty stage.
      if (!activeLetter()?.pages?.length) {
        locked = false;
        return renderError('This envelope has no pages yet. Please return to the first envelope.');
      }
      pageIndex = 0;
      renderPage();
      locked = false;
    }, 1450);
  }

  function transitionTo(callback) {
    if (locked) return;
    locked = true;
    transition.classList.add('on');
    window.setTimeout(() => {
      try { callback(); }
      catch (error) { console.error('Letter transition failed:', error); renderError('This letter could not be opened. Please return to the envelope.'); }
      transition.classList.remove('on');
      locked = false;
    }, 280);
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' && document.getElementById('paper') && pageIndex < activeLetter().pages.length - 1) turnPage(1);
    if (event.key === 'ArrowLeft' && document.getElementById('paper')) turnPage(-1);
    if (event.key === 'Escape') document.getElementById('tucked-note')?.classList.add('hidden');
  });

  updateProgress();
  renderEnvelope(true);
})();
