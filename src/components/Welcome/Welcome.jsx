
import { Heart, Sparkles, ArrowRight } from "lucide-react";
import "./Welcome.css";

export default function Welcome({ onStart }) {
  return (
    <section className="welcome">
      <div className="ambient-glow"></div>

      <div className="floating-particles">
        {Array.from({ length: 22 }).map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 8) * 0.8}s`,
              animationDuration: `${9 + (i % 6)}s`,
            }}
          />
        ))}
      </div>

      <div className="welcome-content">
        <div className="welcome-symbol">
          <Heart size={31} strokeWidth={1.2} />
          <Sparkles className="symbol-sparkle" size={17} />
        </div>

        <p className="welcome-overline">
          A WORLD MADE JUST FOR YOU
        </p>

        <h1>
          Our Little
          <br />
          <span>Universe</span>
        </h1>

        <div className="welcome-divider">
          <span></span>
          <Heart size={13} fill="currentColor" />
          <span></span>
        </div>

        <p className="welcome-description">
          A thousand little moments,
          <br />
          one beautiful story.
        </p>

        <button className="enter-button" onClick={onStart}>
          <span>Open our universe</span>
          <ArrowRight size={17} />
        </button>

        <p className="welcome-footer">
          MADE WITH LOVE, JUST FOR YOU
        </p>
      </div>

      <div className="welcome-bottom">
        <span>EST. WITH LOVE</span>
        <span>♡</span>
        <span>FOREVER & ALWAYS</span>
      </div>
    </section>
  );
}
