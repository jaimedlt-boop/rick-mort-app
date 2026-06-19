import React, { useState } from "react";
import Welcome from "./components/Welcome";
import CharactersPage from "./pages/CharactersPage";

function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  return (
    <div>
      {showWelcome ? (
        <Welcome onEnter={() => setShowWelcome(false)} />
      ) : (
        <CharactersPage />
      )}
    </div>
  );
}

export default App;






