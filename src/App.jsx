

import Player from "./Components/Player";
import GameBoard from "./Components/GameBoard";
function App() {
  


  return <>
        <ol id="game-container">
          <li id="players">
              <Player initialName={"Player 1"} symbol={"X"}/>
              <Player initialName={"Player 2"} symbol={"O"}/>
          </li>
        </ol>

           <GameBoard />
  </>
}

export default App
