import { useState } from "react";
import StartGame from "./components/StartGame";
import GamePlay from "./components/GamePlay";


const App = () => {
  const [gameStarted, setGameStarted] = useState(false);
  
  const togglePlayNow = () => {
    setGameStarted(prev => !prev)
  }
  return (
    <>
      {gameStarted? <GamePlay /> : <StartGame toggle={togglePlayNow} />}
    </>
  );
};

export default App;
