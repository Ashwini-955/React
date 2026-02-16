import "./App.css";
import Player from "./components/Player.jsx";
import BoardGame from "./components/BoardGame.jsx";
import { useState } from "react";
import Log from "./components/Log.jsx";
import Winning from "./components/Winning.jsx";

// Function to check for winner
function checkWinner(gameBoard) {
  const winningCombos = [
    // Rows
    [[0, 0], [0, 1], [0, 2]],
    [[1, 0], [1, 1], [1, 2]],
    [[2, 0], [2, 1], [2, 2]],
    // Columns
    [[0, 0], [1, 0], [2, 0]],
    [[0, 1], [1, 1], [2, 1]],
    [[0, 2], [1, 2], [2, 2]],
    // Diagonals
    [[0, 0], [1, 1], [2, 2]],
    [[0, 2], [1, 1], [2, 0]]
  ];

  for (let combo of winningCombos) {
    const [a, b, c] = combo;
    if (gameBoard[a[0]][a[1]] && 
        gameBoard[a[0]][a[1]] === gameBoard[b[0]][b[1]] && 
        gameBoard[a[0]][a[1]] === gameBoard[c[0]][c[1]]) {
      return gameBoard[a[0]][a[1]];
    }
  }
  return null;
}

// Function to build game board from turns
function buildGameBoard(turns) {
  const initialBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
  ];
  
  let gameBoard = initialBoard.map(row => [...row]);
  
  for (let turn of turns) {
    const { square, player } = turn;
    const { row, cell } = square;
    gameBoard[row][cell] = player;
  }
  
  return gameBoard;
}

function App() {
  const [gameTurns, setGameTurns] = useState([]);
  const gameBoard = buildGameBoard(gameTurns);
  const winner = checkWinner(gameBoard);
  const isDraw = !winner && gameBoard.every(row => row.every(cell => cell !== null));
  
  let currPlayer = "X";
  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    currPlayer = "O";
  }

  function handleSelectSquare(rowIndex, cellIndex) {
    if (winner) return;
    if (gameBoard[rowIndex][cellIndex] !== null) return;
    
    setGameTurns((prevTurns) => {
      let player = "X";
      if (prevTurns.length > 0 && prevTurns[0].player === "X") {
        player = "O";
      }
      return [
        {
          square: { row: rowIndex, cell: cellIndex },
          player: player
        },
        ...prevTurns
      ];
    });
  }

  function handleRematch() {
    setGameTurns([]);
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="player-highlight">
          <Player name="Player 1 " symbol=" X " isActive={currPlayer === "X" && !winner}/>
          <Player name="Player 2 " symbol=" O " isActive={currPlayer === "O" && !winner}/>
        </ol>
        <BoardGame onselectSquare={handleSelectSquare} turns={gameTurns}/>
      </div>
      <Log turns={gameTurns}/>
      <Winning winner={winner} isDraw={isDraw} onRematch={handleRematch} />
    </main>
  );
}

export default App;
