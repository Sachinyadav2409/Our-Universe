

import { useState } from "react";
import Welcome from "./components/Welcome/Welcome.jsx";
import LoveLetter from "./components/LoveLetter/LoveLetter.jsx";
import Memories from "./components/Memories/Memories.jsx";
import Timeline from "./components/Timeline/Timeline.jsx";
import Suprises from "./components/Suprises/Suprises.jsx";
import Finale from "./components/Finale/Finale.jsx";
import "./App.css";


function App() {
  const [screen, setScreen] = useState("welcome");

  return (
    <main className="app">

      {screen === "welcome" && (
        <Welcome onStart={() => setScreen("letter")} />
      )}

      {screen === "letter" && (
        <LoveLetter
          onContinue={() => setScreen("memories")}
        />
      )}

      {screen === "memories" && (
        <Memories
          onContinue={() => setScreen("timeline")}
        />
      )}

     
{screen === "timeline" && (
  <Timeline onContinue={() => setScreen("suprises")} />
)}
{screen === "suprises" && (
  <Suprises onContinue={() => setScreen("finale")} />
)}
{screen === "finale" && <Finale />}
       

    </main>
  );
}

export default App;
