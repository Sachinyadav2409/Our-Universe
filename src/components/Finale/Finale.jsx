
import { Heart, Sparkles } from "lucide-react";
import "./Finale.css";

function Finale() {
  return (
    <section className="finale-page">
      <div className="finale-glow"></div>

      <div className="finale-content">
        <Sparkles className="finale-sparkle" size={30} />

        <p className="finale-eyebrow">
          AND THIS ISN'T THE END...
        </p>

        <h1>
          My favourite
          <br />
          <span>person,</span>
        </h1>

        <div className="finale-heart">
          <Heart size={42} fill="currentColor" />
        </div>

        <p className="finale-message">
          If I could choose again, in every lifetime,
          in every universe, through every version of life...

          <br /><br />

          I would still find my way to you.

          <br /><br />

          Thank you for being my favourite chapter,
          my happiest place, and my Muuu.
        </p>

        <p className="finale-signature">
          Forever yours,
          <br />
          <strong>Your babe ♡</strong>
        </p>

        <div className="finale-bottom">
          <span>OUR LITTLE UNIVERSE</span>
          <Heart size={15} fill="currentColor" />
          <span>MADE WITH LOVE</span>
        </div>
      </div>
    </section>
  );
}

export default Finale;
