
import { useState } from "react";
import { Heart, X, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import "./Memories.css";

const memories = [
  {
    id: 1,
    image: "/images/memory-01.webp",
    title: "The graduation outfit incident 😂",
    caption: "A SPECIAL DAY",
    note: "A little outfit drama, a little anger, and a memory that still makes me smile. 😂"
  },
  {
    id: 2,
    image: "/images/memory-02.webp",
    title: "Our first little adventure",
    caption: "OUR FIRST LONG DRIVE",
    note: "Our first long drive together to my sister's room. A simple journey that became a special memory."
  },
  {
    id: 3,
    image: "/images/memory-03.webp",
    title: "One for the memory book",
    caption: "A MEMORY WITH YOU",
    note: "One more beautiful page in our little story."
  },
  {
    id: 4,
    image: "/images/memory-04.webp",
    title: "A day worth remembering",
    caption: "A BEAUTIFUL MOMENT",
    note: "Some moments become special simply because I got to share them with you."
  },
  {
    id: 5,
    image: "/images/memory-05.webp",
    title: "My favourite kind of happiness",
    caption: "JUST US",
    note: "My favourite place is wherever I get to be with you."
  },
  {
    id: 6,
    image: "/images/memory-06.webp",
    title: "Another page of us",
    caption: "A LITTLE CHAPTER",
    note: "Another little chapter I would happily live all over again."
  },
  {
    id: 7,
    image: "/images/memory-07.webp",
    title: "A moment I would relive",
    caption: "FOREVER FAVOURITE",
    note: "If I could pause time, I would keep moments like this forever."
  },
  {
    id: 8,
    image: "/images/memory-08.webp",
    title: "Happiness looks like this",
    caption: "OUR LITTLE WORLD",
    note: "A little happiness, a little madness, and a whole lot of us."
  },
  {
    id: 9,
    image: "/images/memory-09.webp",
    title: "This is only the beginning",
    caption: "TO MANY MORE",
    note: "Nine photographs down, countless memories still waiting for us."
  }
];

function Memories({ onContinue }) {
  const [selectedMemory, setSelectedMemory] = useState(null);

  const changeMemory = (direction) => {
    const currentIndex = memories.findIndex(
      (memory) => memory.id === selectedMemory.id
    );
    const nextIndex =
      (currentIndex + direction + memories.length) % memories.length;
    setSelectedMemory(memories[nextIndex]);
  };

  return (
    <section className="memories-page">
      <div className="memories-decoration memories-decoration-one">♡</div>
      <div className="memories-decoration memories-decoration-two">✧</div>

      <header className="memories-heading">
        <span className="memories-kicker">A LITTLE ALBUM OF US</span>

        <h1>
          Our little moments,
          <br />
          <em>our forever memories.</em>
        </h1>

        <p>
          Nine little photographs, countless feelings,
          <br />
          and a story that means everything to me.
        </p>
      </header>

      <div className="memories-album">
        <div className="album-label">
          <span>THE MEMORY COLLECTION</span>
          <span>01 — 09</span>
        </div>

        <div className="memory-deck">
          {memories.map((memory, index) => (
            <button
              className={`memory-card memory-card-${index + 1}`}
              key={memory.id}
              onClick={() => setSelectedMemory(memory)}
              aria-label={`Open ${memory.title}`}
            >
              <div className="memory-card-photo">
                <img src={memory.image} alt={memory.title} />
                <span className="memory-card-number">
                  {String(memory.id).padStart(2, "0")}
                </span>
              </div>

              <div className="memory-card-info">
                <span>{memory.caption}</span>
                <h2>{memory.title}</h2>
                <Heart size={16} />
              </div>
            </button>
          ))}
        </div>

        <div className="memories-scroll-hint">
          <ChevronLeft size={15} />
          <span>SCROLL TO EXPLORE OUR MEMORIES</span>
          <ChevronRight size={15} />
        </div>
      </div>

      <div className="memories-footer">
        <span>♡</span>
        Swipe through our memories and tap one to open it
        <span>♡</span>
      </div>

      <button className="memories-continue" onClick={onContinue}>
        Continue our story <ArrowRight size={17} />
      </button>

      {selectedMemory && (
        <div
          className="memory-lightbox"
          onClick={() => setSelectedMemory(null)}
        >
          <div
            className="memory-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="memory-lightbox-close"
              onClick={() => setSelectedMemory(null)}
              aria-label="Close memory"
            >
              <X size={22} />
            </button>

            <span className="lightbox-number">
              MEMORY {String(selectedMemory.id).padStart(2, "0")} / 09
            </span>

            <div className="lightbox-photo">
              <img src={selectedMemory.image} alt={selectedMemory.title} />
            </div>

            <span className="lightbox-caption">
              {selectedMemory.caption}
            </span>

            <h2>{selectedMemory.title}</h2>
            <p>{selectedMemory.note}</p>

            <div className="lightbox-navigation">
              <button onClick={() => changeMemory(-1)} aria-label="Previous memory">
                <ChevronLeft size={20} />
              </button>
              <Heart size={17} fill="currentColor" />
              <button onClick={() => changeMemory(1)} aria-label="Next memory">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Memories;
