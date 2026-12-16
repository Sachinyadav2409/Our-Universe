
import { useState } from "react";
import { Gift, Heart, Sparkles, ArrowRight, X } from "lucide-react";
import "./Suprises.css";

const surprises = [
  {
    id: 1,
    emoji: "💌",
    title: "A little love note",
    message:
      "Muuu, if I could give you one thing in life, it would be the ability to see yourself through my eyes. Then you'd understand just how special you are to me. You are my favourite person, my happiness, and my little world. ❤️",
  },
  {
    id: 2,
    emoji: "🌍",
    title: "A promise",
    message:
      "I promise to keep making memories with you. More drives, more laughter, more silly arguments, more adventures, and more reasons to smile. I want to experience all the little things life has waiting for us.",
  },
  {
    id: 3,
    emoji: "🥹",
    title: "One little truth",
    message:
      "Even on ordinary days, even when we're doing absolutely nothing, being with you is something I'll never take for granted. You make my world feel warmer.",
  },
  {
    id: 4,
    emoji: "💗",
    title: "A forever wish",
    message:
      "I hope we grow together, learn together, travel together, laugh together, and keep choosing each other through every chapter. This is only the beginning of us.",
  },
];

function Surprise({ onContinue }) {
  const [opened, setOpened] = useState(null);

  return (
    <section className="surprise-screen">
      <div className="surprise-container">
        <span className="surprise-eyebrow">
          JUST ONE MORE LITTLE THING
        </span>

        <div className="surprise-main-icon">
          <Gift size={42} />
        </div>

        <h1>
          I have a few little
          <br />
          <em>surprises for you.</em>
        </h1>

        <p className="surprise-intro">
          Each little gift has something I want you to know.
          Open them one by one, Muuu. ♡
        </p>

        <div className="surprise-grid">
          {surprises.map((surprise) => (
            <button
              className={`surprise-card ${
                opened?.id === surprise.id ? "surprise-opened" : ""
              }`}
              key={surprise.id}
              onClick={() => setOpened(surprise)}
            >
              <span className="surprise-card-emoji">
                {surprise.emoji}
              </span>

              <span className="surprise-card-title">
                {surprise.title}
              </span>

              <span className="surprise-card-action">
                {opened?.id === surprise.id
                  ? "Opened ♡"
                  : "Tap to open"}
              </span>
            </button>
          ))}
        </div>

        
{opened && (
  <div
    className="surprise-popup-overlay"
    onClick={() => setOpened(null)}
  >
    <div
      className="surprise-popup"
      key={opened.id}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="surprise-close"
        onClick={() => setOpened(null)}
        aria-label="Close surprise"
      >
        <X size={22} />
      </button>

      <span className="surprise-message-emoji">
        {opened.emoji}
      </span>

      <h2>{opened.title}</h2>

      <p>{opened.message}</p>

      <div className="surprise-message-heart">♡</div>

      <span>With all my love, your babe.</span>
    </div>
  </div>
)}


        <div className="surprise-bottom">
          <Sparkles size={22} />

          <p>
            Four little surprises. One very special girl.
          </p>

          <button
            className="surprise-continue"
            onClick={onContinue}
          >
            One last thing... <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Surprise;
