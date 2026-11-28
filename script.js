// Personal details live here, so the gift is easy to customise.
const CONFIG = {
  herName: '', // Optional: set this to her name if you'd like it included.
  signature: 'Your Asgat ♥',
  songFile: 'assets/ya-tebya-lyublyu.mp3',
  photos: [] // Optional image paths; no personal photos are assumed or generated.
};

(() => {
  const chapters = [...document.querySelectorAll('.chapter')];
  const progress = document.getElementById('progress');
  const envelopeButton = document.getElementById('open-letter');
  const song = document.getElementById('song');
  const playButton = document.getElementById('play-song');
  const soundToggle = document.getElementById('sound-toggle');
  const soundLabel = document.getElementById('sound-label');
  const audioStatus = document.getElementById('audio-status');
  const assetNote = document.getElementById('asset-note');
  const secretNote = document.getElementById('secret-note');
  let opening = false;

  // Keep the configuration available in the browser console for easy editing/testing.
  window.LOVE_STORY_CONFIG = CONFIG;
  if (CONFIG.signature) document.getElementById('signature').textContent = CONFIG.signature;
  song.src = CONFIG.songFile;
  song.volume = 0.7;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      const index = chapters.indexOf(entry.target);
      if (index >= 0) progress.style.width = `${((index + 1) / chapters.length) * 100}%`;
    });
  }, { threshold: 0.25 });
  chapters.forEach(chapter => observer.observe(chapter));

  envelopeButton.addEventListener('click', () => {
    if (opening) return;
    opening = true;
    envelopeButton.classList.add('opening');
    envelopeButton.setAttribute('aria-label', 'Letter opened; continue to the story');
    window.setTimeout(() => document.getElementById('our-song').scrollIntoView({ behavior: 'smooth' }), 1000);
  });

  async function toggleAudio() {
    if (song.paused) {
      try {
        await song.play();
      } catch {
        audioStatus.textContent = 'Add the song file in assets/ to listen';
        assetNote.textContent = 'The player is ready. Add your audio file at assets/ya-tebya-lyublyu.mp3.';
      }
    } else {
      song.pause();
    }
  }
  function updateAudioControls() {
    const playing = !song.paused;
    playButton.textContent = playing ? 'Ⅱ' : '▶';
    playButton.setAttribute('aria-label', playing ? 'Pause song' : 'Play song');
    soundToggle.setAttribute('aria-pressed', String(playing));
    soundToggle.setAttribute('aria-label', playing ? 'Pause our song' : 'Play our song');
    soundLabel.textContent = playing ? 'Playing' : 'Our song';
    if (playing) audioStatus.textContent = 'Playing · our song';
  }
  playButton.addEventListener('click', toggleAudio);
  soundToggle.addEventListener('click', toggleAudio);
  song.addEventListener('play', updateAudioControls);
  song.addEventListener('pause', updateAudioControls);
  song.addEventListener('error', () => {
    audioStatus.textContent = 'Add the song file in assets/ to listen';
    assetNote.textContent = 'The player is ready. Add your audio file at assets/ya-tebya-lyublyu.mp3.';
  });
  document.getElementById('volume').addEventListener('input', event => { song.volume = Number(event.target.value); });

  secretNote.addEventListener('click', () => {
    const expanded = secretNote.getAttribute('aria-expanded') === 'true';
    secretNote.setAttribute('aria-expanded', String(!expanded));
    secretNote.setAttribute('aria-label', expanded ? 'Open the hidden note' : 'Close the hidden note');
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && secretNote.getAttribute('aria-expanded') === 'true') {
      secretNote.setAttribute('aria-expanded', 'false');
    }
  });
  document.getElementById('replay').addEventListener('click', () => {
    secretNote.setAttribute('aria-expanded', 'false');
    envelopeButton.classList.remove('opening');
    opening = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
