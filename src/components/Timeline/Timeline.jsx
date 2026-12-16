
import { Heart, ArrowRight, Sparkles } from "lucide-react";
import "./Timeline.css";

const chapters = [
  {
    number: "01",
    title: "The beginning of us",
    date: "WHERE OUR STORY BEGAN",
    description:
      "Somehow, two different lives crossed paths, and something beautiful started. I didn't know then how important you would become to me.",
    emoji: "🌷",
  },
  {
    number: "02",
    title: "Little adventures",
    date: "OUR FIRST LONG DRIVE",
    description:
      "Our first long drive together to my sister's room. A simple journey that became a special memory. And definitely not our last adventure!",
    emoji: "🚗",
  },
  {
    number: "03",
    title: "The graduation outfit drama",
    date: "A FUNNY LITTLE CHAPTER",
    description:
      "Me showing up in a T-shirt under my jacket, you getting annoyed, and me having to change into a proper shirt. 😂 Some memories are just too funny to forget.",
    emoji: "😂",
  },
  {
    number: "04",
    title: "More memories to make",
    date: "OUR STORY CONTINUES",
    description:
      "More places to visit, more silly arguments, more laughter, more photographs, and a thousand little moments waiting for us.",
    emoji: "💗",
  },
];

function Timeline({ onContinue }) {
  return (
    <section className="timeline-screen">
      <div className="timeline-container">
        <span className="timeline-eyebrow">
          EVERY LOVE STORY HAS ITS CHAPTERS
        </span>

        <h1 className="timeline-heading">
          A little journey through
          <br />
          <em>our story.</em>
        </h1>

        <p className="timeline-intro">
          Not every moment needs to be extraordinary.
          The ordinary ones become magical when they're with you.
        </p>

        <div className="timeline-list">
          {chapters.map((chapter, index) => (
            <article className="timeline-item" key={chapter.number}>
              <div className="timeline-marker">
                <span>{chapter.number}</span>
              </div>

              <div className="timeline-card">
                <span className="timeline-date">
                  {chapter.date}
                </span>

                <div className="timeline-emoji">
                  {chapter.emoji}
                </div>

                <h2>{chapter.title}</h2>

                <p>{chapter.description}</p>

                <span className="timeline-small-heart">♡</span>
              </div>
            </article>
          ))}
        </div>

        <div className="timeline-ending">
          <Sparkles size={25} />

          <h2>And the best chapter?</h2>

          <p>
            It's the one we're going to write together.
          </p>

          <div className="timeline-big-heart">♡</div>

          <button
            className="timeline-continue"
            onClick={onContinue}
          >
            There's more for you <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
