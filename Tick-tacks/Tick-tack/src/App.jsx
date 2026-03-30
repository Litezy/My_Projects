import { useState } from "react"
import Player from "./assets/components/Player"
import GameBoard from "./assets/components/GameBoard"
import Log from "./assets/components/Log"
import { WINNING_COMBINATIONS } from "./assets/components/WinnerLogic"
import GameOver from "./assets/components/GameOver"

const deriveActivePlayer = (gameTurns) => {
  let currentPlayer = 'X'
  if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O'
  }
  return currentPlayer
}
const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
]

function App() {

  const [gameTurns, setGameTurns] = useState([])
  const ActivePlayer = deriveActivePlayer(gameTurns)

  let gameboard = [...initialGameBoard.map(array => [...array])]
  for (const turn of gameTurns) {
    gameboard[turn.Square.row][turn.Square.col] = turn.player
  }
  let winner;

  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareCombo = gameboard[combination[0].row][combination[0].column]
    const secondtSquareCombo = gameboard[combination[1].row][combination[1].column]
    const thirdSquareCombo = gameboard[combination[2].row][combination[2].column]

    if (firstSquareCombo && firstSquareCombo === secondtSquareCombo && firstSquareCombo === thirdSquareCombo) {
      winner = firstSquareCombo
    }
  }

  const Draw = (gameTurns.length === 9) && !winner

  const handleSelectSquare = (rowIndex, colIndex) => {
    setGameTurns((prevTurn) => {
      const currentplayer = deriveActivePlayer(prevTurn)
      const UpdatedTurn = [
        {
          Square: {
            row: rowIndex,
            col: colIndex
          },
          player: currentplayer
        }, ...prevTurn]
      return UpdatedTurn
    })
  }
  const resetGame = () => {
    setGameTurns([])
  }


  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player initialName={'Player 1'} symbol={'X'} isActive={ActivePlayer === 'X'} />
          <Player initialName={'Player 2'} symbol={'0'} isActive={ActivePlayer === 'O'} />
        </ol>
        {(winner || Draw) && <GameOver winner={winner} resetGame={resetGame} />}
        {/* {!winner  &&  <GameOver winner={winner} resetGame={resetGame} />} */}
        <GameBoard
          onSelect={handleSelectSquare}
          board={gameboard} />
      </div>
      <div className="logs">
        <Log turns={gameTurns} />
      </div>
    </main>
  )
}

export default App
