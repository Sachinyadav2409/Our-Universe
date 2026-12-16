
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CassetteTape,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Mail,
  Music2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
  Sparkles,
  Disc3
} from "lucide-react";
import "./App.css";

const CONFIG = {
  boyfriend: "Your Name",
  girlfriend: "My Love",
  year: "2026",
  startMessage: "These memories make me smile",
  memoriesTitle: "Our most precious moments",
  songTitle: "Our little melody",
  songArtist: "Our favourite song",
  letterTitle: "Words I meant to say",
  finalMessage: "Here's to us, always."
};

const MEMORIES = [
  {
    id: 1,
    image: "/images/memory-01.webp",
    caption: "Our first date",
    date: "The beginning of something beautiful",
    rotation: "-5deg"
  },
  {
    id: 2,
    image: "/images/memory-02.webp",
    caption: "Our favourite moments",
    date: "Just you and me",
    rotation: "4deg"
  },
  {
    id: 3,
    image: "/images/memory-03.webp",
    caption: "Little adventures",
    date: "Memories I will keep forever",
    rotation: "-3deg"
  }
];

const SURPRISES = [
  {
    id: "memories",
    title: "The memories",
    description: "A little walk down memory lane",
    icon: Camera,
    number: "01"
  },
  {
    id: "song",
    title: "Our song",
    description: "A melody that reminds me of you",
    icon: CassetteTape,
    number: "02"
  },
  {
    id: "letter",
    title: "A message for you",
    description: "Something straight from my heart",
    icon: Mail,
    number: "03"
  }
];

function App() {
  const [page, setPage] = useState("home");
  const [completed, setCompleted] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [finalShown, setFinalShown] = useState(false);
  const audioRef = useRef(null);

  const markComplete = (id) => {
    setCompleted((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    );
  };

  const openSurprise = (id) => {
    setPage(id);
    markComplete(id);
  };

  const goBack = () => {
    setPage("surprises");
    setLetterOpen(false);
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  const finishJourney = () => {
    setFinalShown(true);
    setPage("final");
  };

  return (
    <main className="app">
      <audio
        ref={audioRef}
        src="/photos/song.mp3"
        loop
        onEnded={() => setPlaying(false)}
      />

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <button
          className="brand"
          onClick={() => setPage("home")}
          aria-label="Go home"
        >
          <Heart size={15} fill="currentColor" />
          <span>just us</span>
        </button>

        <div className="top-controls">
          <button
            className={`icon-button ${playing ? "active" : ""}`}
            onClick={toggleMusic}
            title="Play or pause music"
          >
            {playing ? <Pause size={17} /> : <Music2 size={17} />}
          </button>

          <button
            className="icon-button"
            onClick={() => setMuted(!muted)}
            title="Toggle sound"
          >
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        </div>
      </header>

      {page === "home" && (
        <section className="screen home-screen">
          <div className="home-content">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              A LITTLE SOMETHING FOR YOU
              <span className="eyebrow-line" />
            </div>

            <h1 className="home-title">
              our <span>{CONFIG.year}</span>
              <br />
              <em>recap.</em>
            </h1>

            <div className="vinyl-wrap">
              <div className="vinyl-glow" />
              <div className={`vinyl ${playing ? "vinyl-playing" : ""}`}>
                <div className="vinyl-groove groove-one" />
                <div className="vinyl-groove groove-two" />
                <div className="vinyl-groove groove-three" />
                <div className="vinyl-groove groove-four" />
                <div className="vinyl-label">
                  <Heart size={23} fill="currentColor" />
                  <span>{CONFIG.boyfriend}</span>
                  <small>♥</small>
                  <span>{CONFIG.girlfriend}</span>
                </div>
              </div>
              <div className="vinyl-shine" />
            </div>

            <p className="home-subtitle">{CONFIG.startMessage}</p>

            <button
              className="primary-button"
              onClick={() => setPage("surprises")}
            >
              Start our recap <ArrowRight size={17} />
            </button>

            <p className="home-footnote">
              MADE WITH <Heart size={10} fill="currentColor" /> JUST FOR YOU
            </p>
          </div>
        </section>
      )}

      {page === "surprises" && (
        <section className="screen surprises-screen">
          <button className="back-link" onClick={() => setPage("home")}>
            <ArrowLeft size={16} /> Back
          </button>

          <div className="section-heading">
            <div className="eyebrow">A LITTLE WORLD OF OUR OWN</div>
            <h2>Pick a <em>surprise.</em></h2>
            <p>Three little things, all made with love.</p>
          </div>

          <div className="progress-area">
            <div className="progress-label">
              <span>YOUR LITTLE JOURNEY</span>
              <span>{completed.length} / 3 opened</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${(completed.length / 3) * 100}%` }}
              />
            </div>
          </div>

          <div className="surprise-list">
            {SURPRISES.map((item) => {
              const Icon = item.icon;
              const isDone = completed.includes(item.id);

              return (
                <button
                  key={item.id}
                  className={`surprise-card ${isDone ? "is-done" : ""}`}
                  onClick={() => openSurprise(item.id)}
                >
                  <div className="surprise-number">{item.number}</div>
                  <div className="surprise-icon">
                    <Icon size={25} strokeWidth={1.4} />
                  </div>
                  <div className="surprise-info">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className="surprise-action">
                    {isDone ? <Check size={19} /> : <ArrowRight size={19} />}
                  </div>
                </button>
              );
            })}
          </div>

          {completed.length === 3 && (
            <button className="final-link" onClick={finishJourney}>
              You've opened everything. One last thing <Heart size={15} />
            </button>
          )}
        </section>
      )}

      {page === "memories" && (
        <section className="screen memories-screen">
          <button className="back-link" onClick={goBack}>
            <ArrowLeft size={16} /> All surprises
          </button>

          <div className="section-heading">
            <div className="eyebrow">LITTLE MOMENTS, BIG FEELINGS</div>
            <h2>{CONFIG.memoriesTitle}</h2>
            <p>Some moments deserve to stay forever.</p>
          </div>

          <div className="polaroid-gallery">
            {MEMORIES.map((memory, index) => (
              <button
                key={memory.id}
                className={`polaroid polaroid-${index + 1}`}
                style={{ "--rotation": memory.rotation }}
                onClick={() => setSelectedPhoto(memory)}
              >
                <div className="polaroid-image">
                  <img src={memory.image} alt={memory.caption} />
                  <span className="photo-heart">
                    <Heart size={15} fill="currentColor" />
                  </span>
                </div>
                <div className="polaroid-caption">
                  <h3>{memory.caption}</h3>
                  <p>{memory.date}</p>
                </div>
              </button>
            ))}
          </div>

          <p className="gallery-note">
            <Heart size={13} fill="currentColor" />
            Every picture has a story. Every story has you.
          </p>

          <button className="outline-button" onClick={goBack}>
            <ArrowLeft size={16} /> Back to surprises
          </button>
        </section>
      )}

      {page === "song" && (
        <section className="screen song-screen">
          <button className="back-link" onClick={goBack}>
            <ArrowLeft size={16} /> All surprises
          </button>

          <div className="section-heading">
            <div className="eyebrow">PRESS PLAY, THINK OF US</div>
            <h2>Our <em>little melody.</em></h2>
            <p>Some songs sound a little more special because of you.</p>
          </div>

          <div className="cassette-card">
            <div className={`cassette ${playing ? "cassette-playing" : ""}`}>
              <div className="cassette-top">
                <span>OUR FAVOURITE</span>
                <Heart size={17} fill="currentColor" />
              </div>
              <div className="cassette-window">
                <div className="cassette-reel">
                  <div className="reel-hole" />
                </div>
                <div className="cassette-tape" />
                <div className="cassette-reel">
                  <div className="reel-hole" />
                </div>
              </div>
              <div className="cassette-bottom">
                <span>A SIDE</span>
                <span>LOVE, ALWAYS</span>
              </div>
            </div>

            <div className="song-details">
              <p className="song-overline">A SONG FOR TWO</p>
              <h3>{CONFIG.songTitle}</h3>
              <p>{CONFIG.songArtist}</p>
            </div>

            <button className="play-button" onClick={toggleMusic}>
              {playing ? <Pause size={22} /> : <Play size={22} fill="currentColor" />}
            </button>

            <p className="song-hint">
              {playing
                ? "Playing our song ♥"
                : "Press play and let the memories come back."}
            </p>
            <p className="song-file-note">
              Add your MP3 as public/photos/song.mp3
            </p>
          </div>

          <button className="outline-button" onClick={goBack}>
            <ArrowLeft size={16} /> Back to surprises
          </button>
        </section>
      )}

      {page === "letter" && (
        <section className="screen letter-screen">
          <button className="back-link" onClick={goBack}>
            <ArrowLeft size={16} /> All surprises
          </button>

          <div className="section-heading">
            <div className="eyebrow">FROM MY HEART TO YOURS</div>
            <h2>{CONFIG.letterTitle}</h2>
            <p>Some things are better written down.</p>
          </div>

          {!letterOpen ? (
            <div className="envelope-area">
              <button
                className="envelope"
                onClick={() => setLetterOpen(true)}
                aria-label="Open love letter"
              >
                <div className="envelope-flap" />
                <div className="envelope-body">
                  <Heart size={35} fill="currentColor" />
                </div>
                <div className="envelope-front">
                  <span>For my favourite person</span>
                </div>
              </button>
              <p className="envelope-hint">
                <Heart size={13} /> Tap the envelope to open
              </p>
            </div>
          ) : (
            <article className="love-letter">
              <div className="letter-decoration">
                <Heart size={23} fill="currentColor" />
              </div>
              <p className="letter-date">A LITTLE NOTE, JUST FOR YOU</p>
              <h3>My dearest {CONFIG.girlfriend},</h3>
              <p>
                I don't think words will ever be enough to explain how much
                you mean to me. But I want to try.
              </p>
              <p>
                Every little moment with you becomes a memory I want to keep.
                Your smile, your laugh, the silly conversations, and even the
                quiet moments when we do absolutely nothing.
              </p>
              <p>
                Thank you for being part of my world. I hope we make a million
                more memories together, one beautiful day at a time.
              </p>
              <p className="letter-signoff">Forever yours,</p>
              <p className="signature">{CONFIG.boyfriend} ♥</p>
              <button
                className="primary-button letter-next"
                onClick={finishJourney}
              >
                One last surprise <Heart size={16} />
              </button>
            </article>
          )}

          <button className="outline-button" onClick={goBack}>
            <ArrowLeft size={16} /> Back to surprises
          </button>
        </section>
      )}

      {page === "final" && (
        <section className="screen final-screen">
          <div className="final-heart">
            <Heart size={55} fill="currentColor" />
            <div className="heart-ring ring-one" />
            <div className="heart-ring ring-two" />
          </div>

          <div className="eyebrow">AND THAT'S OUR LITTLE STORY</div>
          <h2>
            My favourite
            <br />
            <em>place is with you.</em>
          </h2>
          <p className="final-message">{CONFIG.finalMessage}</p>
          <div className="final-divider"><Heart size={15} fill="currentColor" /></div>
          <p className="final-names">
            {CONFIG.boyfriend} <span>♥</span> {CONFIG.girlfriend}
          </p>
          <button className="primary-button" onClick={() => setPage("home")}>
            Relive our memories <ArrowRight size={16} />
          </button>
        </section>
      )}

      {selectedPhoto && (
        <div
          className="photo-modal"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="modal-close"
            onClick={() => setSelectedPhoto(null)}
          >
            <X size={23} />
          </button>
          <div
            className="modal-photo-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedPhoto.image} alt={selectedPhoto.caption} />
            <h3>{selectedPhoto.caption}</h3>
            <p>{selectedPhoto.date}</p>
          </div>
        </div>
      )}

      <footer className="footer">
        <span>MADE WITH LOVE</span>
        <Heart size={11} fill="currentColor" />
        <span>{CONFIG.year}</span>
      </footer>
    </main>
  );
}

export default App;
