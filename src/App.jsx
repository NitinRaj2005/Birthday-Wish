import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';

const CakeScene = lazy(() => import('./CakeScene.jsx'));

const photoFiles = Object.entries(
  import.meta.glob('../photos/*.jpeg', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
).sort(([first], [second]) => first.localeCompare(second));

const photoCaptions = [
  'My favourite kind of together',
  'A little magic, a lot of us',
  'This is what happy looks like',
  'The whole world in one smile',
  'A moment I want to keep',
  'Always better side by side',
  'Your light, everywhere',
  'One for the memory book',
];

const memories = photoFiles.map(([path, src], index) => ({
  src,
  alt: `A favourite personal memory, photograph ${index + 1}`,
  caption: photoCaptions[index] || 'A little moment, forever ours',
}));

const reasons = [
  { number: '01', title: 'Your beautiful smile', note: 'It makes even the most ordinary day feel golden.', icon: '✳' },
  { number: '02', title: 'The way you care', note: 'You make people feel seen, safe, and loved.', icon: '♡' },
  { number: '03', title: 'Your kind of magic', note: 'Somehow, everything feels a little brighter with you.', icon: '✧' },
  { number: '04', title: 'Our little moments', note: 'The small things with you become my favourites.', icon: '☾' },
  { number: '05', title: 'That lovely laugh', note: 'A sound I could keep close forever.', icon: '♫' },
  { number: '06', title: 'Simply being you', note: 'No grand reason needed. You are enough, always.', icon: '∞' },
];

const letterText = `Dear Akanksha,

Happy Birthday, my favourite person! ❤️

I don't know how to put everything into words, but I want you to know how special you are to me.

Your smile makes ordinary days beautiful, your presence makes everything better, and every little moment with you becomes something worth remembering.

I hope this birthday brings you endless happiness, beautiful surprises, and everything your heart wishes for.

Keep smiling, keep shining, and never stop being the amazing person you are.

No matter how many birthdays come and go, I hope I get to make every one of them a little more special for you.

Happy Birthday once again, Akanksha! ❤️

With all my love.`;

const finalMessage = `To the most special girl, AKANKSHA ❤️

You deserve all the happiness in this universe.

Keep smiling, keep shining, and always remember how precious you are.

HAPPY BIRTHDAY, MY LOVE! ❤️`;

function Sparkles({ count = 22, className = '' }) {
  const sparkles = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        left: `${(index * 47 + 13) % 100}%`,
        top: `${(index * 67 + 7) % 100}%`,
        delay: `${(index % 9) * -0.7}s`,
        size: `${index % 4 === 0 ? 4 : 2}px`,
      })),
    [count],
  );

  return (
    <div className={`sparkles ${className}`} aria-hidden="true">
      {sparkles.map((sparkle, index) => (
        <i
          key={index}
          style={{
            left: sparkle.left,
            top: sparkle.top,
            animationDelay: sparkle.delay,
            width: sparkle.size,
            height: sparkle.size,
          }}
        />
      ))}
    </div>
  );
}

function ConfettiBurst({ active }) {
  if (!active) return null;
  return (
    <div className="confetti-burst" aria-hidden="true">
      {Array.from({ length: 42 }, (_, index) => (
        <i key={index} style={{ '--angle': `${index * 8.57}deg`, '--distance': `${70 + (index % 7) * 24}px`, '--delay': `${(index % 6) * 25}ms` }} />
      ))}
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

function Welcome({ onEnter }) {
  return (
    <section className="welcome" aria-label="Birthday surprise welcome">
      <div className="welcome-grain" aria-hidden="true" />
      <Sparkles count={34} className="welcome-sparkles" />
      <div className="welcome-orbit welcome-orbit--one" aria-hidden="true" />
      <div className="welcome-orbit welcome-orbit--two" aria-hidden="true" />
      <div className="welcome-content">
        <p className="welcome-kicker"><span /> A little universe, just for you <span /></p>
        <p className="welcome-line">Something special is waiting for you...</p>
        <div className="welcome-heart" aria-hidden="true">
          <span>♥</span>
          <i className="heart-glow" />
        </div>
        <p className="welcome-script">Made with love, just for <strong>AKANKSHA</strong> <span>♥</span></p>
        <button className="button button--primary welcome-button" onClick={onEnter}>
          Open your surprise <span>✦</span>
        </button>
        <p className="welcome-footnote">best experienced with the sound on</p>
      </div>
      <span className="welcome-corner welcome-corner--left" aria-hidden="true">A</span>
      <span className="welcome-corner welcome-corner--right" aria-hidden="true">♥</span>
    </section>
  );
}

function PhotoLightbox({ memories: photos, selectedIndex, onClose, onSelect }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onSelect((selectedIndex + 1) % photos.length);
      if (event.key === 'ArrowLeft') onSelect((selectedIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.classList.add('lightbox-open');
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('lightbox-open');
    };
  }, [onClose, onSelect, photos.length, selectedIndex]);

  const photo = photos[selectedIndex];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo memory" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close photo">×</button>
      <button className="lightbox-arrow lightbox-arrow--prev" onClick={(event) => { event.stopPropagation(); onSelect((selectedIndex - 1 + photos.length) % photos.length); }} aria-label="Previous photo">←</button>
      <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
        <img src={photo.src} alt={photo.alt} />
        <figcaption>{photo.caption} <span>·</span> {String(selectedIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</figcaption>
      </figure>
      <button className="lightbox-arrow lightbox-arrow--next" onClick={(event) => { event.stopPropagation(); onSelect((selectedIndex + 1) % photos.length); }} aria-label="Next photo">→</button>
    </div>
  );
}

function MusicPlayer({ entered, onNotify }) {
  const audioRef = useRef(null);
  const checkedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const musicPath = import.meta.env.VITE_BIRTHDAY_MUSIC || '/music/birthday-song.mp3';

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = 0.28;
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  const togglePlayback = async () => {
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
      return;
    }

    if (!checkedRef.current) {
      try {
        const response = await fetch(musicPath, { method: 'HEAD' });
        const contentType = response.headers.get('content-type')?.toLowerCase() || '';
        if (!response.ok || (!contentType.startsWith('audio/') && contentType !== 'application/octet-stream')) {
          onNotify('Add your song at public/music/birthday-song.mp3 to hear it here.');
          return;
        }
        if (audioRef.current) audioRef.current.src = musicPath;
        checkedRef.current = true;
      } catch {
        onNotify('Your song will be ready when a local music file is added.');
        return;
      }
    }

    try {
      await audioRef.current?.play();
      setPlaying(true);
    } catch {
      onNotify('The music could not be played. Check your local audio file.');
    }
  };

  return (
    <div className={`music-player${entered ? ' music-player--visible' : ''}`} aria-label="Music controls">
      <audio ref={audioRef} loop preload="none" onEnded={() => setPlaying(false)} />
      <button className={`music-main${playing ? ' is-playing' : ''}`} onClick={togglePlayback} aria-label={playing ? 'Pause birthday music' : 'Play birthday music'} title={playing ? 'Pause music' : 'Play music'}>
        {playing ? <span className="equalizer" aria-hidden="true"><i /><i /><i /><i /></span> : <span aria-hidden="true">♫</span>}
      </button>
      <div className="music-label"><span>{playing ? 'NOW PLAYING' : 'A LITTLE MUSIC'}</span><small>{playing ? 'for your day' : 'tap to play'}</small></div>
      <button className="music-mute" onClick={() => setMuted((value) => !value)} aria-label={muted ? 'Unmute music' : 'Mute music'} title={muted ? 'Unmute' : 'Mute'}>
        {muted ? '◌' : '♪'}
      </button>
    </div>
  );
}

function App() {
  const [entered, setEntered] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const [letterTextShown, setLetterTextShown] = useState('');
  const [letterComplete, setLetterComplete] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  useEffect(() => {
    if (!letterOpen) {
      setLetterTextShown('');
      setLetterComplete(false);
      return undefined;
    }
    if (letterComplete) {
      setLetterTextShown(letterText);
      return undefined;
    }
    let position = 0;
    const interval = window.setInterval(() => {
      position += 2;
      setLetterTextShown(letterText.slice(0, position));
      if (position >= letterText.length) {
        window.clearInterval(interval);
        setLetterComplete(true);
      }
    }, 13);
    return () => window.clearInterval(interval);
  }, [letterOpen, letterComplete]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 3500);
  };

  const enterExperience = () => {
    setEntered(true);
    document.body.classList.add('experience-entered');
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {!entered && <Welcome onEnter={enterExperience} />}

      <header className={`site-header${entered ? ' site-header--visible' : ''}`}>
        <a className="brand-mark" href="#home" aria-label="A day for Akanksha">
          <span className="brand-monogram">A<span>♥</span></span>
          <span className="brand-name">a day for <i>you</i></span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#memories">Our moments</a>
          <a href="#letter">A little letter</a>
          <a href="#surprise">The surprise</a>
        </nav>
        <button className="header-note" onClick={() => scrollToSection('letter')}>for Akanksha <span>♡</span></button>
      </header>

      <section className={`hero${entered ? ' hero--visible' : ''}`} id="home">
        <div className="hero-ambient hero-ambient--one" />
        <div className="hero-ambient hero-ambient--two" />
        <Sparkles count={25} className="hero-sparkles" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> A whole day, just for you</p>
            <p className="hero-intro">For the girl who makes my world</p>
            <h1>HAPPY<br /><em>BIRTHDAY</em></h1>
            <p className="hero-name">AKANKSHA <span>♥</span></p>
            <div className="hero-message">
              <span className="quote-mark">“</span>
              <p>Today is not just another day. Today is the day someone incredibly special came into this world. And I feel lucky to have you in my life.</p>
            </div>
            <div className="hero-actions">
              <button className="button button--primary" onClick={() => scrollToSection('memories')}>Step into our story <span>↘</span></button>
              <span className="hero-date"><i>made with love</i> · for your birthday</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-art-ring hero-art-ring--outer" />
            <div className="hero-art-ring hero-art-ring--inner" />
            <div className="hero-art-caption"><span>01</span> MAKE A WISH <span className="caption-line" /></div>
            <Suspense fallback={<div className="cake-loading" aria-hidden="true">🎂</div>}>
              {entered && <CakeScene candlesLit={!wishMade} />}
            </Suspense>
            {memories[2] && (
              <button
                className="hero-memory"
                onClick={() => setSelectedPhoto(2)}
                aria-label="Open a favourite photo memory"
              >
                <img src={memories[2].src} alt="" />
                <span>my favourite view</span>
              </button>
            )}
            <span className="hero-art-spark hero-art-spark--one">✧</span>
            <span className="hero-art-spark hero-art-spark--two">✦</span>
            <button className={`wish-button${wishMade ? ' wish-button--made' : ''}`} onClick={() => setWishMade((value) => !value)}>
              <span>{wishMade ? 'Your wish is in the stars' : 'Tap to make a wish'}</span>
              <i>{wishMade ? '✦' : '♡'}</i>
            </button>
          </div>
        </div>
        <div className="hero-bottom">
          <span>SCROLL TO FEEL THE LOVE</span><i aria-hidden="true">↓</i><span>MADE FOR AKANKSHA, WITH ALL MY HEART</span>
        </div>
      </section>

      <section className="memories section-shell" id="memories">
        <div className="memory-topline"><span>02 / THE LITTLE THINGS</span><span className="memory-topline-heart">♡</span><span>A collection of us</span></div>
        <SectionHeading eyebrow="A few of my favourite things" title={<>Every picture<br /><em>has a story.</em> <span className="heading-heart">♥</span></>} subtitle="Some moments become memories, and some memories become forever." />
        <div className="gallery-grid">
          {memories.map((photo, index) => (
            <button
              className={`photo-card photo-card--${index + 1}`}
              key={photo.src}
              onClick={() => setSelectedPhoto(index)}
              aria-label={`Open photo: ${photo.caption}`}
            >
              <span className="photo-card-image"><img src={photo.src} alt={photo.alt} loading="lazy" /></span>
              <span className="photo-card-caption"><span>{photo.caption}</span><i>↗</i></span>
              <span className="photo-card-number">{String(index + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
        <p className="gallery-footnote"><span>♥</span> our little collection of always <span>♥</span></p>
      </section>

      <section className="letter-section" id="letter">
        <div className="letter-backdrop" aria-hidden="true" />
        <div className="letter-section-inner">
          <SectionHeading eyebrow="03 / SOMETHING JUST FOR YOU" title={<>A little something<br /><em>from my heart.</em> <span className="heading-heart">♡</span></>} subtitle="Some feelings are too big for a birthday card." light />
          <div className={`letter-experience${letterOpen ? ' letter-experience--open' : ''}`}>
            <div className="envelope-side">
              <button className="envelope-button" onClick={() => setLetterOpen((value) => !value)} aria-label={letterOpen ? 'Close the birthday letter' : 'Open the birthday letter'}>
                <span className="envelope-shadow" />
                <span className="envelope-paper-peek"><span>For my favourite person</span></span>
                <span className="envelope-body">
                  <span className="envelope-fold envelope-fold--left" />
                  <span className="envelope-fold envelope-fold--right" />
                  <span className="envelope-fold envelope-fold--bottom" />
                  <span className="envelope-flap" />
                  <span className="envelope-seal">A<span>♥</span></span>
                </span>
                <span className="envelope-caption">{letterOpen ? 'A letter, from me to you' : 'A little note is waiting'}</span>
              </button>
              <p className="envelope-hint">{letterOpen ? 'take all the time you need' : 'tap the envelope to open'}</p>
            </div>
            <article className="letter-paper" aria-live="polite">
              <div className="letter-paper-top"><span>TO MY DEAR AKANKSHA</span><span>♥</span></div>
              <div className="letter-copy">
                {letterOpen ? (
                  <>
                    <p>{letterTextShown}</p>
                    {letterTextShown.length < letterText.length && <span className="typing-cursor" aria-hidden="true" />}
                    {letterTextShown.length < letterText.length && (
                      <button className="skip-typing" onClick={() => { setLetterComplete(true); setLetterTextShown(letterText); }}>Read the whole letter →</button>
                    )}
                  </>
                ) : <p className="letter-placeholder">There are a few things<br />I want you to know...</p>}
              </div>
              <span className="letter-paper-signoff">with all my love <i>♥</i></span>
            </article>
          </div>
        </div>
        <span className="letter-stamp" aria-hidden="true">A<br /><i>♥</i></span>
      </section>

      <section className="reasons section-shell">
        <div className="reasons-heading">
          <div>
            <p className="eyebrow">04 / A SHORT, INCOMPLETE LIST</p>
            <h2>Why you are<br /><em>so special.</em> <span className="heading-heart">♥</span></h2>
          </div>
          <p>In case you ever forget<br />how wonderful you are.</p>
        </div>
        <div className="reasons-grid">
          {reasons.map((reason) => (
            <article className="reason-card" key={reason.number}>
              <div className="reason-card-top"><span>{reason.number} / 06</span><span className="reason-icon">{reason.icon}</span></div>
              <h3>{reason.title}</h3>
              <p>{reason.note}</p>
              <span className="reason-line" />
            </article>
          ))}
        </div>
        <div className="reasons-note"><span>AND A MILLION MORE THINGS</span><i>✧</i><span>THAT MAKE YOU, YOU</span></div>
      </section>

      <section className="surprise-section" id="surprise">
        <div className="surprise-halo" />
        <Sparkles count={28} className="surprise-sparkles" />
        <div className="surprise-inner">
          <p className="eyebrow"><span className="eyebrow-line" /> 05 / THE GRAND FINALE</p>
          <h2>One last<br /><em>surprise...</em></h2>
          <p className="surprise-subtitle">A little something, wrapped up with all my love.</p>
          <div className={`gift-stage${giftOpen ? ' gift-stage--open' : ''}`}>
            <ConfettiBurst active={giftOpen} />
            <button className="gift-button" onClick={() => setGiftOpen((value) => !value)} aria-label={giftOpen ? 'Close your birthday gift' : 'Open your birthday gift'}>
              <span className="gift-glow" />
              <span className="gift-bow"><i /><b /></span>
              <span className="gift-lid"><i /></span>
              <span className="gift-box"><i /></span>
              {!giftOpen && <span className="gift-tap">TAP TO OPEN <i>↗</i></span>}
            </button>
          </div>
          <div className={`final-message${giftOpen ? ' final-message--visible' : ''}`} aria-live="polite">
            {giftOpen && (
              <>
                <span className="final-heart">♥</span>
                <p>{finalMessage}</p>
                <span className="final-signoff">always, yours <i>♡</i></span>
              </>
            )}
          </div>
          <p className="surprise-footnote">{giftOpen ? 'I hope this made you smile.' : 'go on, your present is waiting'}</p>
        </div>
        <footer className="site-footer">
          <span>MADE WITH <i>♥</i> FOR AKANKSHA</span>
          <span className="footer-script">your day, your universe</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO THE BEGINNING ↑</button>
        </footer>
      </section>

      {selectedPhoto !== null && (
        <PhotoLightbox
          memories={memories}
          selectedIndex={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
          onSelect={setSelectedPhoto}
        />
      )}
      <MusicPlayer entered={entered} onNotify={notify} />
      {toast && <div className="toast-message" role="status">{toast}</div>}
    </main>
  );
}

export default App;
