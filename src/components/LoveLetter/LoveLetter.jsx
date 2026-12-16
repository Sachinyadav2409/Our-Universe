
import "./LoveLetter.css";

function LoveLetter({ onContinue }) {
  return (
    <section className="letter-screen">
      <div className="letter-content">
        <span className="eyebrow">A LETTER FROM YOUR BABE</span>

        <div className="letter-envelope">💌</div>

        <h1>To my Muuu,</h1>

        <p>
          I don't think words will ever be enough to explain
          how special you are to me.
        </p>

        <p>
          You make ordinary days feel beautiful, little moments
          feel unforgettable, and my world feel a little more complete.
        </p>

        <p>
          This little website is my way of keeping our memories
          close and reminding you how much you mean to me.
        </p>

        <h2>With all my love,</h2>
        <p className="signature">Your babe ♡</p>

        <button className="letter-button" onClick={onContinue}>
          Open our memories <span>♡</span>
        </button>
      </div>
    </section>
  );
}

export default LoveLetter;
