



import { useState } from "react"

const initialGameBoard = [
    [null,null,null],
    [null,null,null],
    [null,null,null]
]
export default function GameBoard(){

      const [gameBoard, setGameboard] = useState(initialGameBoard);

      function gameBoardClickHandle(rowIndex, colIndex){
        setGameboard((prevGameBoard)=> {
            let updatedGameBoard = [...prevGameBoard.map((innerItems)=> [...innerItems])];
            updatedGameBoard[rowIndex][colIndex] = "X";
            return updatedGameBoard;
        });
      }
      return <>
       <ol id="game-board">

       {gameBoard.map((row,rowIndex)=> <li key={rowIndex}>
        <ol>
            {row.map((col,colIndex)=> <li key={colIndex}><button onClick={()=> gameBoardClickHandle(rowIndex,colIndex)}>{col}</button></li>)}
        </ol>
       </li>)}

      </ol>

      </>
}