// Edit the personal details in this configuration.
const CONFIG = {
  herName: '',
  signature: 'Your Asgat ♥',
  youtubeSong: 'https://www.youtube.com/watch?v=3r1KUgXCSyA'
};

const LETTERS = [
  {
    title: 'The letter I wanted you to have', kind: 'letter', envelopeText: 'For my love',
    pages: [
      '<p class="hand">My love,</p><p>I honestly don\'t even know where to start. There are so many things I want to tell you, and sometimes I wish I could just open my heart and let you see everything that\'s inside it.</p><p>First of all, I want you to know how incredibly special you are to me. And I don\'t mean that in a simple way. You make me feel something different, something I honestly don\'t know how to explain properly. You have become such an important part of my life, and sometimes I catch myself thinking about how lucky I am to have you.</p><p>I love so many things about you. I love your personality, your character, the way your mind works, how cute you are and how strong you can be. Your character is honestly something special. Even your little mood changes, which sometimes make me laugh, are things I love about you. And I especially love how you miss me when I don\'t text you. Don\'t think I don\'t notice that, haha.</p>',
      '<p>I love how you love me. I love the way you make me feel appreciated and special. I love knowing that you can feel safe with me, that you can be yourself and that you don\'t have to pretend to be anyone else. I want you to always feel that way with me. You can show me every side of yourself, even the difficult ones. You don\'t have to be perfect, and you never have to hide your feelings from me.</p><p>And your eyes... I don\'t even know what to say about them. They are honestly incredible. Sometimes I look at my phone so many times during the day because your eyes are right there on my screen. I know it sounds silly, but sometimes I just want to look at you for a moment. It\'s funny how someone can live in another country and still feel so close.</p><p>You also have no idea what you do to me. You make me smile like an idiot sometimes. You make me go crazy, and I swear sometimes my mood depends on your mood. One message from you can change my entire day. You can make me happy without even trying. I don\'t think you realise how much happiness you bring into my life.</p>',
      '<p>There is also something I really admire about you. The way you study, how hard you work and how much effort you put into things. I see a girl who is much stronger than she thinks. I know you probably don\'t always see it yourself, but I do. I see how much you try, how much you care and how determined you can be. Your soul is so kind, and I genuinely admire the person you are.</p><p>And since your exams are starting tomorrow, I want you to remember something: <strong>YOU ARE THE GOAT.</strong> Seriously, my love, I believe in you so much. I know these exams might be difficult, and maybe sometimes you\'ll feel tired or stressed, but please don\'t underestimate yourself. You\'re an incredibly hard-working girl, and I know you\'ll do amazing. I\'m already proud of you, no matter what. Trust yourself as much as I trust you. You\'ve got this, and I\'ll always be cheering for you.</p>',
      '<p>Sometimes I think about our future, and honestly, I can\'t wait. I can\'t wait to marry you, In sha Allah. I can\'t wait for the day when we won\'t have to look at each other through a phone screen anymore. I want to hold your hand, wake up next to you and share all those ordinary little moments that will probably become our favourite memories.</p><p>I can\'t wait for us to go to Umrah together, to share such a beautiful and meaningful journey side by side. I want us to travel around the world, discover new places, experience new emotions, try new things and enjoy life together. I want to see beautiful places with you, get lost somewhere, laugh about silly things and create stories that we\'ll remember for years.</p><p>I don\'t just dream about the big adventures. I dream about the simple things too. Having breakfast together, talking about our day, making each other laugh, supporting each other when life gets difficult and simply enjoying being together. I want all of it with you.</p>',
      '<p>And I want you to know that you don\'t have to be happy all the time, you don\'t have to be strong every second and you don\'t have to have everything figured out. I want to be there for the good days and the difficult ones. I want us to grow together, understand each other better and always choose each other.</p><p>I wish you could see yourself through my eyes, even just for a minute. Maybe then you\'d understand why I admire you so much, why I find you so special and why I feel so lucky to call you mine.</p><p>I know I joke around a lot, and sometimes I probably don\'t know how to express everything properly. But behind all those jokes, there is someone who loves you very, very much.</p><p>You are one of the best things that has ever happened to me. And I don\'t want you to ever forget that.</p>',
      '<p>In sha Allah, one day I\'ll be able to tell you all of this while holding your hands instead of writing it on a screen. We\'ll look back at the distance, all the messages, the calls and everything we went through, and we\'ll be happy that we never gave up on our little dream.</p><p>I can\'t wait to discover the world with you, but more than anything, I can\'t wait to discover life with you.</p><p>Thank you for being you, my love.<br>Thank you for making me feel so special.<br>Thank you for being the person you are.</p><p>I love you more than I can explain, and I hope I get to spend a very, very happy lifetime with you.</p><p>In sha Allah, forever and always.</p><p class="signoff">With all my love,<br>Your Asgat ♥</p><p class="postscript"><b>P.S.</b> You\'re probably going to say I\'m exaggerating, but I\'m not. You\'re genuinely incredible. Never forget that, my love.</p>'
    ]
  },
  { title: 'A song that feels like us', kind: 'note', envelopeText: 'A song for you', pages: ['<p class="note-heading">Я тебя люблю.</p><p>Different languages, different ways of saying it... but somehow, they all lead to the same feeling.</p><p>This is our song. It says “I love you” in a way that feels like us, no matter how many kilometres are between us.</p><p class="smallprint">I saved the song for the very end. Keep this little tune in your heart until then.</p>'] },
  { title: 'There is something about you', kind: 'note', envelopeText: 'A few things I adore', pages: ['<p class="note-heading">Your character is something special, haha.</p><p>I genuinely love the way your mind works. Your personality is one of my favourite things about you.</p><p>I love how you can be so cute and so strong at the same time. Your mood changes sometimes make me laugh, haha. I wouldn\'t change that about you.</p><p>I love how you miss me when I don\'t text you. Don\'t think I don\'t notice that, haha.</p><p>Even the little things you do have a special place in my heart. I don\'t think you realise how different and special you are to me.</p><p class="note-heading">There is nobody quite like you. And that\'s my favourite thing.</p>'] },
  { title: 'Your eyes, even from here', kind: 'note', envelopeText: 'A little night note', pages: ['<p class="note-heading">Can I tell you something?</p><p>I look at my phone so many times during the day, haha. And it\'s not always because I\'m waiting for a message.</p><p>Sometimes I just open it because your eyes are right there on my screen. Your eyes are honestly something incredible. I could look at them for hours.</p><p>Even through a screen, they have a way of making me feel something I can\'t really explain.</p><p class="smallprint">Different countries, far too many kilometres — and somehow, you still feel close.</p>'] },
  { title: 'What you do to me', kind: 'note', envelopeText: 'A confession, haha', pages: ['<p>You make me smile like an idiot sometimes, haha. You genuinely make me go crazy.</p><p>Sometimes my mood depends on your mood. I think you have too much power over me, haha.</p><p>I love the way you can change my entire day without even trying. One message from you can make everything better.</p><p>And sometimes I just sit there looking at my phone, smiling for absolutely no reason.</p>'] },
  { title: 'Things you might not realise', kind: 'note', envelopeText: 'A little reminder', pages: ['<p>You make me feel special in a way I never really knew how to describe. I love how you love me.</p><p>I love knowing that you can be yourself with me. I love that you feel safe enough to show me different sides of you. I don\'t want you to ever feel like you have to hide anything from me.</p><p>I admire your kindness, your heart and the way you treat the people you care about.</p><p>Sometimes I wish you could see yourself through my eyes, just for a moment. You would understand why I think you\'re so incredible.</p><p class="note-heading">You are much more special than you realise.</p>'] },
  { title: 'For your exams, my love', kind: 'note', envelopeText: 'Open when you need courage', pages: ['<p class="note-heading">Okay, my love. Now I need you to listen to me.</p><p>Your difficult exams begin tomorrow. I know you\'ve been studying hard, and I know how much effort you put into everything.</p><p><strong>YOU ARE THE GOAT. HAHA.</strong></p><p>I genuinely believe in you. You\'re an incredibly hard-working girl, and I admire how dedicated you are. You are much stronger than you think.</p><p>Don\'t let fear make you forget how capable you are. Take a deep breath, trust yourself and give it your best.</p><p>I am already so proud of you, regardless of the results. I know you\'re going to do amazing. You\'re the best, my love. Go show those exams what you\'re made of.</p><p class="note-heading">I believe in you. Always. ♥</p>'], tucked: '<p class="hand">A tiny P.S. for you</p><p>I know you\'re probably going to say I\'m exaggerating, but I\'m not.</p><p>You\'re genuinely one of the most incredible people I\'ve ever known. I hope you never underestimate yourself.</p><p class="hand">Your Asgat believes in you. Always. ♥</p>' },
  { title: 'A little dream called us', kind: 'letter', envelopeText: 'For the life ahead', pages: ['<p>Sometimes I think about how crazy it is that two people living in different countries can become so important to each other. Right now, we have screens, messages, calls and kilometres between us. But I believe there is something beautiful waiting for us.</p><p>I can\'t wait to marry you, In sha Allah. I can\'t wait for us to go to Umrah together, to share such a beautiful and meaningful journey side by side.</p><p>I imagine us travelling around the world, discovering new places, experiencing new emotions and seeing things we\'ve never seen before.</p>', '<p>I want us to try new things, get lost in beautiful places, laugh at silly things and enjoy every little moment together. I want to discover the world with you, but more than anything, I want to enjoy life with you.</p><p>From the biggest adventures to the simplest days at home, I want it all with you.</p><p>One day, I won\'t have to look at your eyes through my phone. One day, I\'ll be able to hold your hand, wake up next to you and experience all those ordinary little moments together.</p>', '<p>I want us to grow together, support each other and build a beautiful life.</p><p>And one day, when we look back at everything we\'ve experienced together, I hope we smile knowing that we built the life we once dreamed about.</p><p>In sha Allah, a beautiful marriage, a lifetime of adventures and endless happiness together.</p><p class="note-heading">My favourite adventure will always be you. ♥</p>'] },
  { title: 'If you ever forget', kind: 'note', envelopeText: 'Keep this close', pages: ['<p>If one day you doubt yourself, I hope you remember how much I believe in you.</p><p>If you ever feel tired, I hope you remember that you don\'t have to be strong every second.</p><p>If you ever feel insecure, I hope you remember how incredible I think you are.</p><p>And if you ever wonder whether you are special to me...</p><p class="note-heading">Trust me, you are.</p><p>I don\'t love some imaginary perfect version of you. I love you as you are. With your personality, your moods, your little habits, your strengths and everything that makes you who you are.</p><p class="note-heading">That\'s the person I want.</p>'] },
  { title: 'With all my love', kind: 'final', envelopeText: 'One last letter', pages: ['<p>I don\'t think I could ever fit everything I feel into one website, one letter or even a thousand messages.</p><p>But I wanted to make this little world for you, so you could see just a little of what you mean to me.</p><p>Thank you for being you. Thank you for making me feel so special. Thank you for being part of my life.</p><p>And thank you for giving me someone so wonderful to look forward to.</p><p>I love you more than I know how to explain.</p><p>In sha Allah, this is only the beginning of our story.</p><p class="signoff">With all my love,<br>Your Asgat ♥</p>'] }
];

(() => {
  const stage = document.getElementById('object-stage');
  const transition = document.getElementById('transition');
  const progress = document.getElementById('progress-mark');
  let letterIndex = -1;
  let pageIndex = 0;
  let locked = false;

  window.LOVE_STORY_CONFIG = CONFIG;
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function updateProgress() { progress.style.width = `${Math.max(8, ((letterIndex + 1) / LETTERS.length) * 100)}%`; }

  function renderEnvelope(first = false) {
    const letter = LETTERS[letterIndex];
    stage.innerHTML = `<article class="object" id="current-object"><p class="object-kicker">${first ? 'A little something, just for you' : `A little letter · ${String(letterIndex + 1).padStart(2,'0')} of ${LETTERS.length}`}</p><h1 class="title">${first ? 'My little letter<br>for you, <em>my love</em> <span class="heart">♥</span>' : `<em>${escapeHTML(letter.title)}</em>`}</h1>${first ? '<p class="subline">A little something from my heart to yours.</p>' : ''}<div class="envelope-wrap"><button class="envelope-button" id="open-object" type="button" aria-label="Tap the wax seal to open your letter"><span class="envelope" aria-hidden="true"><span class="env-back"></span><span class="env-letter">${escapeHTML(letter ? letter.envelopeText : 'With all my love')}</span><span class="env-front"></span><span class="env-flap"></span><span class="env-address">${CONFIG.herName ? `For ${escapeHTML(CONFIG.herName)}` : 'For my favourite person'}</span><span class="wax">♥</span></span><span class="envelope-prompt"><b>Tap the seal to open your letter</b></span></button></div></article>`;
    document.getElementById('open-object').addEventListener('click', openCurrentLetter);
  }

  function renderPage() {
    const letter = LETTERS[letterIndex];
    const isFinalPage = pageIndex === letter.pages.length - 1;
    const isFinalLetter = letterIndex === LETTERS.length - 1;
    const title = pageIndex === 0 && letterIndex === 0 ? '<p class="hand">My love,</p>' : '';
    const content = letter.pages[pageIndex].replace(/^<p class="hand">My love,<\/p>/, '');
    stage.innerHTML = `<article class="object" id="current-object"><p class="object-kicker">${escapeHTML(letter.title)}</p><div class="paper" id="paper"><div class="paper-face" id="paper-face">${title}${content}</div><span class="paper-count">${String(pageIndex + 1).padStart(2,'0')} / ${String(letter.pages.length).padStart(2,'0')}</span></div><nav class="paper-nav" aria-label="Letter pages"><button id="back-page" type="button" ${pageIndex === 0 ? 'disabled' : ''}>← Back</button><button class="next" id="turn-page" type="button">${isFinalPage ? (isFinalLetter ? 'Put the letter away' : 'Tuck the letter away') : 'Turn the page'} <span>→</span></button></nav>${letter.tucked && pageIndex === letter.pages.length - 1 ? `<button class="continue-object tucked-trigger" id="open-tucked" type="button">Unfold the tiny note <span>✉</span></button><div class="tucked-note hidden" id="tucked-note">${letter.tucked}</div>` : ''}${isFinalLetter && isFinalPage ? `<div class="final-actions"><a class="music-link" href="${escapeHTML(CONFIG.youtubeSong)}" target="_blank" rel="noopener noreferrer"><span class="play">▶</span><span><b>Our song, for you</b><small>Ya Tebya Lyublyu · listen on YouTube</small></span><span class="out">↗</span></a><button class="replay" id="replay" type="button">Open the first envelope again <span>↺</span></button></div>` : ''}</article>`;
    document.getElementById('back-page').addEventListener('click', () => turnPage(-1));
    document.getElementById('turn-page').addEventListener('click', () => {
      if (!isFinalPage) turnPage(1);
      else if (isFinalLetter) { letterIndex = -1; pageIndex = 0; updateProgress(); transitionTo(() => renderEnvelope(true)); }
      else { letterIndex += 1; pageIndex = 0; updateProgress(); transitionTo(() => renderEnvelope(false)); }
    });
    const tuckedButton = document.getElementById('open-tucked');
    if (tuckedButton) tuckedButton.addEventListener('click', () => document.getElementById('tucked-note').classList.toggle('hidden'));
    const replayButton = document.getElementById('replay');
    if (replayButton) replayButton.addEventListener('click', () => { letterIndex = -1; pageIndex = 0; updateProgress(); transitionTo(() => renderEnvelope(true)); });
  }

  function turnPage(direction) {
    const next = pageIndex + direction;
    if (next < 0 || next >= LETTERS[letterIndex].pages.length || locked) return;
    locked = true;
    const face = document.getElementById('paper-face');
    face.classList.add('turn-out');
    window.setTimeout(() => { pageIndex = next; renderPage(); locked = false; }, 250);
  }

  function openCurrentLetter() {
    const button = document.getElementById('open-object');
    if (!button || locked) return;
    locked = true;
    button.disabled = true;
    button.classList.add('opening');
    document.getElementById('current-object').classList.add('opening-object');
    window.setTimeout(() => { renderPage(); locked = false; }, 1450);
  }

  function transitionTo(callback) {
    if (locked) return;
    locked = true;
    transition.classList.add('on');
    window.setTimeout(() => { callback(); transition.classList.remove('on'); locked = false; }, 280);
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' && letterIndex >= 0 && document.getElementById('paper')) {
      if (pageIndex < LETTERS[letterIndex].pages.length - 1) turnPage(1);
    }
    if (event.key === 'ArrowLeft' && letterIndex >= 0 && document.getElementById('paper')) turnPage(-1);
    if (event.key === 'Escape') document.getElementById('tucked-note')?.classList.add('hidden');
    if ((event.key === 'Enter' || event.key === ' ') && document.activeElement?.id === 'open-object') {
      event.preventDefault(); openCurrentLetter();
    }
  });

  renderEnvelope(true);
})();
